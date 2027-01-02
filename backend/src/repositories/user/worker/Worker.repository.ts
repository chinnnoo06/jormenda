import { CreationAttributes, Op, QueryTypes, Transaction, WhereOptions, literal } from "sequelize"
import db from "../../../config/db"
import Worker from "../../../models/user/worker/Worker"
import { TWorkerSessionQuery } from "../../../types/user/user.types"
import { TWorkerQuery, TWorkerInListQuery, TWorkerProfileQuery, TWorkerMeQuery, TWorkerInTodayPanelQuery, TWorkerInWeeklyCloseQuery, TWorkerNameQuery, TWorkerLegalAcceptancesQuery } from "../../../types/user/worker/worker.types"
import Company from "../../../models/company/Company"
import PrivacyNotice from "../../../models/legal/PrivacyNotice"
import { WorkerAccountStatus, WorkerStatus } from "../../../types/enums/user/worker.enums"
import { unaccentILike } from "../../../utils/search"
import { TimeRecordType, WorkdayState } from "../../../types/enums/workday/timeRecord.enums"
import { WeeklySalaryFilter } from "../../../types/enums/workday/weeklySalary.enums"

// Filtros de la lista: estado, cuenta (activada = ya definió su contraseña) y búsqueda por nombre, usuario o número de empleado
const getWorkersWhere = (companyId: Worker['companyId'], status?: WorkerStatus, account?: WorkerAccountStatus, search?: string): WhereOptions<Worker> => ({
    companyId,
    ...(status ? { isActive: status === WorkerStatus.ACTIVE } : {}),
    // La cuenta solo se filtra entre los activos: uno dado de baja ya no marca, haya activado o no su cuenta
    ...(account ? { isActive: true, password: account === WorkerAccountStatus.ACTIVATED ? { [Op.ne]: null } : null } : {}),
    ...(search ? {
        [Op.or]: [
            unaccentILike('Worker.fullName', search),
            unaccentILike('Worker.username', search),
            unaccentILike('Worker.employeeNumber', search)
        ]
    } : {})
})

// Tipo de la última marca (sin anuladas) del trabajador de la fila: de ella sale su estado de ahora, igual que
// STATE_AFTER de TimeRecordService (entrada o fin de descanso = trabajando; inicio de descanso = en descanso; salida
// o ninguna = fuera de turno). Mismo orden que TimeRecordRepository.findLastByWorkerIds
const LAST_RECORD_TYPE = `(
    SELECT t."type" FROM "TimeRecord" t
    WHERE t."workerId" = "Worker"."id" AND t."voidedAt" IS NULL
    ORDER BY t."localDate" DESC, COALESCE(t."correctedTime", t."serverTime") DESC, t."createdAt" DESC
    LIMIT 1
)`

const STATE_CONDITION: Record<WorkdayState, string> = {
    [WorkdayState.WORKING]: `${LAST_RECORD_TYPE} IN ('${TimeRecordType.CLOCK_IN}', '${TimeRecordType.BREAK_END}')`,
    [WorkdayState.ON_BREAK]: `${LAST_RECORD_TYPE} = '${TimeRecordType.BREAK_START}'`,
    [WorkdayState.NONE]: `COALESCE(${LAST_RECORD_TYPE}, '${TimeRecordType.CLOCK_OUT}') = '${TimeRecordType.CLOCK_OUT}'`,
}

// Panel «ahora»: solo activos, con búsqueda por nombre, usuario o número de empleado y el estado de ahora
const getActiveWorkersForTodayWhere = (companyId: Worker['companyId'], state?: WorkdayState, search?: string): WhereOptions<Worker> => ({
    companyId,
    isActive: true,
    ...(search ? {
        [Op.or]: [
            unaccentILike('Worker.fullName', search),
            unaccentILike('Worker.username', search),
            unaccentILike('Worker.employeeNumber', search)
        ]
    } : {}),
    ...(state ? { [Op.and]: [literal(STATE_CONDITION[state])] } : {})
})

// Corte semanal: quien tuvo horas en la semana (aunque ya esté dado de baja), con búsqueda y, con «falta salario», sin
// salario capturado esa semana. Los EXISTS usan los índices únicos (workerId, localDate) y (workerId, weekStartDate)
const getWeeklyCloseWorkersWhere = (companyId: Worker['companyId'], from: string, to: string, salary?: WeeklySalaryFilter, search?: string): WhereOptions<Worker> => ({
    companyId,
    ...(search ? {
        [Op.or]: [
            unaccentILike('Worker.fullName', search),
            unaccentILike('Worker.username', search),
            unaccentILike('Worker.employeeNumber', search)
        ]
    } : {}),
    [Op.and]: [
        literal(`EXISTS (
            SELECT 1 FROM "DailySummary" d
            WHERE d."workerId" = "Worker"."id" AND d."localDate" BETWEEN ${db.escape(from)} AND ${db.escape(to)} AND d."workedMinutes" > 0
        )`),
        ...(salary === WeeklySalaryFilter.MISSING ? [literal(`NOT EXISTS (
            SELECT 1 FROM "WeeklySalary" s
            WHERE s."workerId" = "Worker"."id" AND s."weekStartDate" = ${db.escape(from)}
        )`)] : [])
    ]
})

const TODAY_PANEL_ATTRIBUTES = ['id', 'publicId', 'employeeNumber', 'fullName', 'avatar', 'birthDate', 'restDay']

export class WorkerRepository {

    static async getWorkersQuery(companyId: Worker['companyId'], limit: number, cursor?: number, status?: WorkerStatus, account?: WorkerAccountStatus, search?: string): Promise<TWorkerInListQuery[]> {
        const workers = await Worker.findAll({
            where: {
                ...getWorkersWhere(companyId, status, account, search),
                ...(cursor ? { id: { [Op.lt]: cursor } } : {})
            },
            attributes: ['id', 'publicId', 'employeeNumber', 'fullName', 'username', 'avatar', 'position', 'isActive', 'activatedAt', 'hireDate', 'terminationDate', 'lastAccessAt', 'password'],
            order: [['id', 'DESC']],
            limit
        })

        return workers.map(worker => worker.get({ plain: true })) as unknown as TWorkerInListQuery[]
    }

    static async getActiveWorkersForTodayQuery(companyId: Worker['companyId'], limit: number, cursor?: number, state?: WorkdayState, search?: string): Promise<TWorkerInTodayPanelQuery[]> {
        const workers = await Worker.findAll({
            where: {
                ...getActiveWorkersForTodayWhere(companyId, state, search),
                ...(cursor ? { id: { [Op.lt]: cursor } } : {})
            },
            attributes: TODAY_PANEL_ATTRIBUTES,
            order: [['id', 'DESC']],
            limit
        })

        return workers.map(worker => worker.get({ plain: true })) as unknown as TWorkerInTodayPanelQuery[]
    }

    static async countActiveWorkersForToday(companyId: Worker['companyId'], state?: WorkdayState, search?: string) {
        return Worker.count({
            where: getActiveWorkersForTodayWhere(companyId, state, search)
        })
    }

    // Todos los activos (avisos de hoy): sin paginar, solo lo que necesita el cálculo del día
    static async getAllActiveWorkersForTodayQuery(companyId: Worker['companyId']): Promise<TWorkerInTodayPanelQuery[]> {
        const workers = await Worker.findAll({
            where: { companyId, isActive: true },
            attributes: TODAY_PANEL_ATTRIBUTES,
            order: [['fullName', 'ASC']]
        })

        return workers.map(worker => worker.get({ plain: true })) as unknown as TWorkerInTodayPanelQuery[]
    }

    // Cuántos activos hay en cada estado, en una sola consulta (las cifras del panel «ahora»)
    static async countActiveWorkersByState(companyId: Worker['companyId']) {
        return db.query<{ state: WorkdayState; count: number }>(`
            SELECT
                CASE
                    WHEN ${STATE_CONDITION[WorkdayState.WORKING]} THEN '${WorkdayState.WORKING}'
                    WHEN ${STATE_CONDITION[WorkdayState.ON_BREAK]} THEN '${WorkdayState.ON_BREAK}'
                    ELSE '${WorkdayState.NONE}'
                END AS "state",
                COUNT(*)::int AS "count"
            FROM "Worker"
            WHERE "Worker"."companyId" = :companyId AND "Worker"."isActive" = true
            GROUP BY 1
        `, {
            replacements: { companyId },
            type: QueryTypes.SELECT
        })
    }

    static async getWeeklyCloseWorkersQuery(companyId: Worker['companyId'], from: string, to: string, limit: number, cursor?: number, salary?: WeeklySalaryFilter, search?: string): Promise<TWorkerInWeeklyCloseQuery[]> {
        const workers = await Worker.findAll({
            where: {
                ...getWeeklyCloseWorkersWhere(companyId, from, to, salary, search),
                ...(cursor ? { id: { [Op.lt]: cursor } } : {})
            },
            attributes: ['id', 'publicId', 'employeeNumber', 'fullName', 'position', 'avatar', 'birthDate', 'isActive'],
            order: [['id', 'DESC']],
            limit
        })

        return workers.map(worker => worker.get({ plain: true })) as unknown as TWorkerInWeeklyCloseQuery[]
    }

    static async countWeeklyCloseWorkers(companyId: Worker['companyId'], from: string, to: string, salary?: WeeklySalaryFilter, search?: string) {
        return Worker.count({
            where: getWeeklyCloseWorkersWhere(companyId, from, to, salary, search)
        })
    }

    // Resumen del corte: solo la fecha de nacimiento (la edad de cada día cambia el pago de la extra)
    static async findBirthDatesByIds(companyId: Worker['companyId'], ids: Worker['id'][]) {
        if (ids.length === 0) return []

        return Worker.findAll({
            where: { companyId, id: ids },
            attributes: ['id', 'birthDate']
        })
    }

    static async getWorkerNamesByIdsQuery(companyId: Worker['companyId'], ids: Worker['id'][]): Promise<TWorkerNameQuery[]> {
        if (ids.length === 0) return []

        const workers = await Worker.findAll({
            where: { companyId, id: ids },
            attributes: ['id', 'publicId', 'fullName']
        })

        return workers.map(worker => worker.get({ plain: true })) as TWorkerNameQuery[]
    }

    static async getWorkerQuery(id: Worker['id']): Promise<TWorkerQuery | null> {
        const worker = await Worker.findByPk(id, {
            attributes: ['publicId', 'employeeNumber', 'username', 'fullName', 'phone', 'email', 'avatar', 'birthDate', 'curp', 'position', 'startTime', 'endTime', 'restDay', 'hireDate', 'terminationDate', 'isActive', 'activatedAt', 'lastAccessAt', 'createdAt', 'password']
        })

        return worker ? worker.get({ plain: true }) as unknown as TWorkerQuery : null
    }

    static async countWorkers(companyId: Worker['companyId'], status?: WorkerStatus, account?: WorkerAccountStatus, search?: string) {
        return Worker.count({
            where: getWorkersWhere(companyId, status, account, search)
        })
    }

    static async create(data: CreationAttributes<Worker>, transaction?: Transaction) {
        return Worker.create(data, { transaction })
    }

    static async acceptPrivacyNotice(id: Worker['id'], privacyNoticeId: number) {
        return Worker.update(
            { privacyNoticeId, privacyAcceptedAt: new Date() },
            { where: { id } }
        )
    }

    static async getSessionByIdQuery(id: Worker['id']): Promise<TWorkerSessionQuery | null> {
        const worker = await Worker.findByPk(id, {
            attributes: ['id', 'isActive', 'tokenVersion', 'companyId', 'privacyNoticeId']
        })

        if (!worker) return null

        return worker.get({ plain: true }) as unknown as TWorkerSessionQuery
    }

    static async getMeQuery(id: Worker['id']): Promise<TWorkerMeQuery | null> {
        const worker = await Worker.findByPk(id, {
            attributes: ['publicId', 'fullName', 'username', 'avatar'],
            include: [{
                model: Company,
                as: 'company',
                attributes: ['id', 'legalName', 'tradeName', 'logo', 'validationStatus', 'isSuspended', 'timeZone', 'trialEndsAt']
            }]
        })

        return worker ? worker.get({ plain: true }) as unknown as TWorkerMeQuery : null
    }

    static async getWorkerProfileQuery(id: Worker['id']): Promise<TWorkerProfileQuery | null> {
        const worker = await Worker.findByPk(id, {
            attributes: ['publicId', 'employeeNumber', 'username', 'fullName', 'phone', 'email', 'avatar', 'birthDate', 'curp', 'position', 'startTime', 'endTime', 'restDay', 'hireDate'],
            include: [{
                model: Company,
                as: 'company',
                attributes: ['legalName', 'tradeName', 'logo']
            }]
        })

        return worker ? worker.get({ plain: true }) as unknown as TWorkerProfileQuery : null
    }

    static async getLegalAcceptancesQuery(id: Worker['id']): Promise<TWorkerLegalAcceptancesQuery | null> {
        const worker = await Worker.findByPk(id, {
            attributes: ['privacyAcceptedAt'],
            include: [{ model: PrivacyNotice, as: 'privacyNotice', attributes: ['version'] }]
        })

        return worker ? worker.get({ plain: true }) as unknown as TWorkerLegalAcceptancesQuery : null
    }

    static async revokeSessionsByCompanyId(companyId: Worker['companyId'], transaction: Transaction) {
        return Worker.increment('tokenVersion', { where: { companyId }, transaction })
    }

    static async findById(id: Worker['id']) {
        return Worker.findByPk(id)
    }

    static async findCalculationDataById(id: Worker['id'], transaction?: Transaction) {
        return Worker.findByPk(id, {
            attributes: ['id', 'birthDate', 'restDay', 'hireDate', 'terminationDate'],
            transaction
        })
    }

    static async findByPublicId(publicId: Worker['publicId'], companyId: Worker['companyId']) {
        return Worker.findOne({
            where: { publicId, companyId }
        })
    }

    static async findByPublicIds(publicIds: Worker['publicId'][], companyId: Worker['companyId']) {
        if (publicIds.length === 0) return []

        return Worker.findAll({
            where: { publicId: publicIds, companyId },
            attributes: ['id', 'publicId', 'fullName', 'employeeNumber', 'curp', 'position', 'restDay', 'hireDate', 'terminationDate']
        })
    }

    static async findNamesByIds(ids: Worker['id'][]) {
        if (ids.length === 0) return []

        return Worker.findAll({
            where: { id: ids },
            attributes: ['id', 'publicId', 'fullName']
        })
    }

    static async countActiveByCompanyId(companyId: Worker['companyId'], transaction?: Transaction) {
        return Worker.count({
            where: { companyId, isActive: true },
            transaction
        })
    }

    static async findByUsername(username: Worker['username'], transaction?: Transaction) {
        return Worker.findOne({
            where: { username: username.toLowerCase() },
            transaction
        })
    }

    static async findByEmployeeNumber(companyId: Worker['companyId'], employeeNumber: string, transaction?: Transaction) {
        return Worker.findOne({
            where: { companyId, employeeNumber },
            attributes: ['id'],
            transaction
        })
    }

    static async findByCurp(companyId: Worker['companyId'], curp: Worker['curp'], transaction?: Transaction) {
        return Worker.findOne({
            where: { companyId, curp },
            attributes: ['id'],
            transaction
        })
    }

}
