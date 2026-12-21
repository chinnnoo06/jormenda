import { CreationAttributes, Op, Transaction } from "sequelize"
import Worker from "../../../models/user/worker/Worker"
import { TWorkerSessionQuery } from "../../../types/user/user.types"
import { TWorkerQuery, TWorkerInListQuery, TWorkerProfileQuery, TWorkerMeQuery, TWorkerInTodayPanelQuery, TWorkerInWeeklyCloseQuery } from "../../../types/user/worker/worker.types"
import Company from "../../../models/company/Company"
import { WorkerStatus } from "../../../types/enums/user/worker.enums"

export class WorkerRepository {

    static async getWorkersQuery(companyId: Worker['companyId'], limit: number, cursor?: number, status?: WorkerStatus): Promise<TWorkerInListQuery[]> {
        const workers = await Worker.findAll({
            where: {
                companyId,
                ...(status ? { isActive: status === WorkerStatus.ACTIVE } : {}),
                ...(cursor ? { id: { [Op.lt]: cursor } } : {})
            },
            attributes: ['id', 'publicId', 'employeeNumber', 'fullName', 'username', 'avatar', 'position', 'isActive', 'activatedAt', 'hireDate', 'terminationDate', 'lastAccessAt', 'password'],
            order: [['id', 'DESC']],
            limit
        })

        return workers.map(worker => worker.get({ plain: true })) as unknown as TWorkerInListQuery[]
    }

    static async getActiveWorkersForTodayQuery(companyId: Worker['companyId']): Promise<TWorkerInTodayPanelQuery[]> {
        const workers = await Worker.findAll({
            where: { companyId, isActive: true },
            attributes: ['id', 'publicId', 'employeeNumber', 'fullName', 'avatar', 'birthDate', 'restDay'],
            order: [['fullName', 'ASC']]
        })

        return workers.map(worker => worker.get({ plain: true })) as unknown as TWorkerInTodayPanelQuery[]
    }

    static async getWorkersByIdsQuery(companyId: Worker['companyId'], ids: Worker['id'][]): Promise<TWorkerInWeeklyCloseQuery[]> {
        if (ids.length === 0) return []

        const workers = await Worker.findAll({
            where: { companyId, id: ids },
            attributes: ['id', 'publicId', 'employeeNumber', 'fullName', 'position', 'avatar', 'birthDate', 'isActive'],
            order: [['fullName', 'ASC']]
        })

        return workers.map(worker => worker.get({ plain: true })) as unknown as TWorkerInWeeklyCloseQuery[]
    }

    static async getWorkerQuery(id: Worker['id']): Promise<TWorkerQuery | null> {
        const worker = await Worker.findByPk(id, {
            attributes: ['publicId', 'employeeNumber', 'username', 'fullName', 'phone', 'email', 'avatar', 'birthDate', 'curp', 'position', 'startTime', 'endTime', 'restDay', 'hireDate', 'terminationDate', 'isActive', 'activatedAt', 'lastAccessAt', 'createdAt', 'password']
        })

        return worker ? worker.get({ plain: true }) as unknown as TWorkerQuery : null
    }

    static async countWorkers(companyId: Worker['companyId'], status?: WorkerStatus) {
        return Worker.count({
            where: {
                companyId,
                ...(status ? { isActive: status === WorkerStatus.ACTIVE } : {})
            }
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
            attributes: ['publicId', 'fullName', 'username', 'avatar', 'lastAccessAt'],
            include: [{
                model: Company,
                as: 'company',
                attributes: ['id', 'legalName', 'tradeName', 'logo', 'validationStatus', 'isSuspended', 'timeZone']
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
