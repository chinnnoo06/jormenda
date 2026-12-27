import { CreationAttributes, Op, QueryTypes, Transaction, literal } from "sequelize"
import db from "../../config/db"
import TimeRecord from "../../models/workday/TimeRecord"
import { TimeRecordStatus, TimeRecordType } from "../../types/enums/workday/timeRecord.enums"
import { TLastTimeRecordRow, TOpenWorkdayToClose, TTimeRecordInRangeQuery, TTimeRecordQuery } from "../../types/workday/timeRecord/timeRecord.types"

// Hora efectiva = la corregida si la hay. Las marcas se ordenan por ella (no por serverTime): una marca agregada
// por una corrección se guarda después, pero va en su hora. La última marca de un trabajador sale ordenando por
// fecha de la jornada y luego por hora efectiva (las jornadas no se enciman)
const EFFECTIVE_TIME = literal('COALESCE("correctedTime", "serverTime")')

export class TimeRecordRepository {

    static async create(data: CreationAttributes<TimeRecord>, transaction?: Transaction) {
        return TimeRecord.create(data, { transaction })
    }

    static async findById(id: TimeRecord['id'], transaction?: Transaction) {
        return TimeRecord.findByPk(id, {
            attributes: ['id', 'workerId', 'type', 'serverTime'],
            transaction
        })
    }

    static async findLastByWorkerId(workerId: TimeRecord['workerId'], transaction?: Transaction) {
        return TimeRecord.findOne({
            where: { workerId, voidedAt: null },
            attributes: ['type', 'serverTime', 'correctedTime', 'timeZone', 'localDate'],
            order: [['localDate', 'DESC'], [EFFECTIVE_TIME, 'DESC'], ['createdAt', 'DESC']],
            transaction
        })
    }

    static async findLastClockIn(workerId: TimeRecord['workerId'], transaction?: Transaction) {
        return TimeRecord.findOne({
            where: { workerId, type: TimeRecordType.CLOCK_IN, voidedAt: null },
            attributes: ['serverTime', 'correctedTime', 'timeZone', 'localDate'],
            order: [['localDate', 'DESC'], [EFFECTIVE_TIME, 'DESC'], ['createdAt', 'DESC']],
            transaction
        })
    }

    static async getRecordsByLocalDateQuery(workerId: TimeRecord['workerId'], localDate: TimeRecord['localDate']): Promise<TTimeRecordQuery[]> {
        const records = await TimeRecord.findAll({
            where: { workerId, localDate, voidedAt: null },
            attributes: ['id', 'type', 'serverTime', 'correctedTime', 'timeZone', 'origin', 'status'],
            order: [[EFFECTIVE_TIME, 'ASC'], ['createdAt', 'ASC']]
        })

        return records.map(record => record.get({ plain: true })) as unknown as TTimeRecordQuery[]
    }

    static async getRecordsByDateRangeQuery(workerId: TimeRecord['workerId'], from: string, to: string): Promise<TTimeRecordInRangeQuery[]> {
        const records = await TimeRecord.findAll({
            where: { workerId, localDate: { [Op.between]: [from, to] } },
            attributes: ['id', 'type', 'serverTime', 'correctedTime', 'timeZone', 'localDate', 'origin', 'status', 'voidedAt'],
            order: [[EFFECTIVE_TIME, 'ASC'], ['createdAt', 'ASC']]
        })

        return records.map(record => record.get({ plain: true })) as unknown as TTimeRecordInRangeQuery[]
    }

    static async findByWorkerAndDateRange(workerId: TimeRecord['workerId'], from: string, to: string, transaction?: Transaction) {
        return TimeRecord.findAll({
            where: { workerId, localDate: { [Op.between]: [from, to] }, voidedAt: null },
            attributes: ['id', 'type', 'serverTime', 'correctedTime', 'timeZone', 'localDate', 'status'],
            order: [[EFFECTIVE_TIME, 'ASC'], ['createdAt', 'ASC']],
            transaction
        })
    }

    // Trabajadores cuya última marca no es una salida y cuya entrada (hora efectiva) es anterior a `cutoff`.
    // Por trabajador busca solo su última marca y su última entrada con el índice (workerId, localDate): las jornadas
    // no se enciman, así que ordenar por fecha local y luego por hora da la última marca
    static async findOpenWorkdaysToClose(cutoff: Date): Promise<TOpenWorkdayToClose[]> {
        return db.query<TOpenWorkdayToClose>(`
            SELECT w."id" AS "workerId"
            FROM "Worker" w
            CROSS JOIN LATERAL (
                SELECT t."type" FROM "TimeRecord" t
                WHERE t."workerId" = w."id" AND t."voidedAt" IS NULL
                ORDER BY t."localDate" DESC, COALESCE(t."correctedTime", t."serverTime") DESC, t."createdAt" DESC
                LIMIT 1
            ) last
            CROSS JOIN LATERAL (
                SELECT COALESCE(t."correctedTime", t."serverTime") AS "time" FROM "TimeRecord" t
                WHERE t."workerId" = w."id" AND t."type" = :clockIn AND t."voidedAt" IS NULL
                ORDER BY t."localDate" DESC, COALESCE(t."correctedTime", t."serverTime") DESC, t."createdAt" DESC
                LIMIT 1
            ) clock_in
            WHERE last."type" <> :clockOut AND clock_in."time" < :cutoff
        `, {
            replacements: { clockIn: TimeRecordType.CLOCK_IN, clockOut: TimeRecordType.CLOCK_OUT, cutoff },
            type: QueryTypes.SELECT
        })
    }

    // Última marca de cada trabajador de la lista, en una sola consulta (LATERAL con el índice (workerId, localDate))
    static async findLastByWorkerIds(workerIds: TimeRecord['workerId'][]): Promise<TLastTimeRecordRow[]> {
        if (workerIds.length === 0) return []

        return db.query<TLastTimeRecordRow>(`
            SELECT last.*
            FROM unnest(ARRAY[:workerIds]::integer[]) AS w("id")
            CROSS JOIN LATERAL (
                SELECT t."workerId", t."type", t."serverTime", t."correctedTime", t."timeZone", t."localDate"
                FROM "TimeRecord" t
                WHERE t."workerId" = w."id" AND t."voidedAt" IS NULL
                ORDER BY t."localDate" DESC, COALESCE(t."correctedTime", t."serverTime") DESC, t."createdAt" DESC
                LIMIT 1
            ) last
        `, {
            replacements: { workerIds },
            type: QueryTypes.SELECT
        })
    }

    static async findByWorkersAndDates(workerIds: TimeRecord['workerId'][], localDates: string[]) {
        if (workerIds.length === 0) return []

        return TimeRecord.findAll({
            where: { workerId: workerIds, localDate: localDates, voidedAt: null },
            attributes: ['workerId', 'type', 'serverTime', 'correctedTime', 'timeZone', 'localDate', 'status'],
            order: [[EFFECTIVE_TIME, 'ASC'], ['createdAt', 'ASC']]
        })
    }

    static async findEntityById(id: TimeRecord['id'], transaction?: Transaction) {
        return TimeRecord.findByPk(id, { transaction })
    }

    static async existsAfterDate(workerId: TimeRecord['workerId'], localDate: string, transaction?: Transaction) {
        const record = await TimeRecord.findOne({
            where: { workerId, localDate: { [Op.gt]: localDate }, voidedAt: null },
            attributes: ['id'],
            transaction
        })
        return record !== null
    }

    static async findFirstLocalDateBefore(workerId: TimeRecord['workerId'], localDate: string, transaction?: Transaction) {
        const record = await TimeRecord.findOne({
            where: { workerId, localDate: { [Op.lt]: localDate }, voidedAt: null },
            attributes: ['localDate'],
            order: [['localDate', 'ASC']],
            transaction
        })
        return record?.localDate ?? null
    }

    static async findLocalDatesWithRecords(workerId: TimeRecord['workerId'], from: string, to: string, transaction?: Transaction) {
        const records = await TimeRecord.findAll({
            where: { workerId, localDate: { [Op.between]: [from, to] }, voidedAt: null },
            attributes: ['localDate'],
            group: ['localDate'],
            order: [['localDate', 'ASC']],
            transaction
        })
        return records.map(record => record.localDate)
    }

    static async findByWorkerAndLocalDate(workerId: TimeRecord['workerId'], localDate: string, transaction?: Transaction) {
        return TimeRecord.findAll({
            where: { workerId, localDate, voidedAt: null },
            attributes: ['id', 'type', 'serverTime', 'correctedTime'],
            order: [[EFFECTIVE_TIME, 'ASC'], ['createdAt', 'ASC']],
            transaction
        })
    }

    static async findIdsVoidedAt(workerId: TimeRecord['workerId'], localDate: string, voidedAt: Date, transaction?: Transaction) {
        const records = await TimeRecord.findAll({
            where: { workerId, localDate, voidedAt },
            attributes: ['id'],
            transaction
        })
        return records.map(record => record.id)
    }

    static async voidRecords(ids: TimeRecord['id'][], transaction: Transaction) {
        const [affectedRows] = await TimeRecord.update({ voidedAt: new Date() }, { where: { id: { [Op.in]: ids }, voidedAt: null }, transaction })
        return affectedRows
    }

    static async markDisputed(ids: TimeRecord['id'][], transaction: Transaction) {
        const [affectedRows] = await TimeRecord.update({ status: TimeRecordStatus.DISPUTED }, { where: { id: { [Op.in]: ids } }, transaction })
        return affectedRows
    }

}
