import { CreationAttributes, Op, Transaction, WhereOptions } from "sequelize"
import Correction from "../../models/workday/Correction"
import CorrectionReason from "../../models/catalog/CorrectionReason"
import Worker from "../../models/user/worker/Worker"
import { CorrectionKind, CorrectionStatus } from "../../types/enums/workday/correction.enums"
import { TCorrectionInListQuery, TCorrectionInReportQuery, TCorrectionsFilter } from "../../types/workday/correction/correction.types"

// timeRecordId: el historial de una marca; en una jornada agregada (add_workday) la salida está en endTimeRecordId
const correctionsWhere = ({ companyId, workerId, status, timeRecordId }: TCorrectionsFilter): WhereOptions<Correction> => ({
    ...(companyId !== undefined ? { companyId } : {}),
    ...(workerId !== undefined ? { workerId } : {}),
    ...(status ? { status } : {}),
    ...(timeRecordId ? { [Op.or]: [{ timeRecordId }, { endTimeRecordId: timeRecordId }] } : {}),
})

export class CorrectionRepository {

    static async create(data: CreationAttributes<Correction>, transaction: Transaction) {
        return Correction.create(data, { transaction })
    }

    static async getCorrectionsQuery(filter: TCorrectionsFilter, limit: number, cursor?: number): Promise<TCorrectionInListQuery[]> {
        const corrections = await Correction.findAll({
            where: {
                ...correctionsWhere(filter),
                ...(cursor ? { id: { [Op.lt]: cursor } } : {})
            },
            attributes: [
                'id', 'publicId', 'kind', 'source', 'status', 'recordType', 'localDate', 'timeZone',
                'previousTime', 'requestedTime', 'appliedTime', 'requestedEndTime', 'appliedEndTime', 'note', 'rejectionReason', 'responseComment',
                'createdAt', 'resolvedAt', 'respondedAt'
            ],
            include: [
                { model: CorrectionReason, as: 'reason', attributes: ['name'] },
                { model: Worker, as: 'worker', attributes: ['publicId', 'fullName'] }
            ],
            order: [['id', 'DESC']],
            limit
        })

        return corrections.map(correction => correction.get({ plain: true })) as unknown as TCorrectionInListQuery[]
    }

    // Por la fecha de la jornada corregida (localDate), en orden de jornada
    static async getCorrectionsByDateRangeQuery(workerId: Correction['workerId'], from: string, to: string): Promise<TCorrectionInReportQuery[]> {
        const corrections = await Correction.findAll({
            where: { workerId, localDate: { [Op.between]: [from, to] } },
            attributes: [
                'kind', 'source', 'status', 'recordType', 'localDate', 'timeZone',
                'previousTime', 'requestedTime', 'appliedTime', 'requestedEndTime', 'appliedEndTime', 'note', 'rejectionReason', 'responseComment',
                'createdAt', 'resolvedAt', 'respondedAt'
            ],
            include: [{ model: CorrectionReason, as: 'reason', attributes: ['name'] }],
            order: [['localDate', 'ASC'], ['id', 'ASC']]
        })

        return corrections.map(correction => correction.get({ plain: true })) as unknown as TCorrectionInReportQuery[]
    }

    static async countCorrections(filter: TCorrectionsFilter) {
        return Correction.count({ where: correctionsWhere(filter) })
    }

    static async findByPublicIdAndCompany(publicId: Correction['publicId'], companyId: Correction['companyId']) {
        return Correction.findOne({ where: { publicId, companyId } })
    }

    static async findByPublicIdAndWorker(publicId: Correction['publicId'], workerId: Correction['workerId']) {
        return Correction.findOne({ where: { publicId, workerId } })
    }

    static async existsPendingForRecord(timeRecordId: string, transaction?: Transaction) {
        const correction = await Correction.findOne({
            where: { timeRecordId, status: CorrectionStatus.PENDING },
            attributes: ['id'],
            transaction
        })
        return correction !== null
    }

    static async findPendingRecordIds(timeRecordIds: string[]) {
        if (timeRecordIds.length === 0) return []
        const corrections = await Correction.findAll({
            where: { timeRecordId: timeRecordIds, status: CorrectionStatus.PENDING },
            attributes: ['timeRecordId']
        })
        return corrections.map(correction => correction.timeRecordId)
    }

    static async existsPendingVoidOnDate(workerId: Correction['workerId'], localDate: string, transaction?: Transaction) {
        const correction = await Correction.findOne({
            where: { workerId, localDate, kind: CorrectionKind.VOID_WORKDAY, status: CorrectionStatus.PENDING },
            attributes: ['id'],
            transaction
        })
        return correction !== null
    }

    static async existsPendingForRecords(timeRecordIds: string[], exceptId?: Correction['id'], transaction?: Transaction) {
        const correction = await Correction.findOne({
            where: {
                status: CorrectionStatus.PENDING,
                [Op.or]: [{ timeRecordId: timeRecordIds }, { endTimeRecordId: timeRecordIds }],
                ...(exceptId ? { id: { [Op.ne]: exceptId } } : {})
            },
            attributes: ['id'],
            transaction
        })
        return correction !== null
    }

    static async reject(id: Correction['id'], ownerId: number, rejectionReason: string, transaction: Transaction) {
        const [affectedRows] = await Correction.update(
            { status: CorrectionStatus.REJECTED, rejectionReason, resolvedByOwnerId: ownerId, resolvedAt: new Date() },
            { where: { id, status: CorrectionStatus.PENDING }, transaction }
        )
        return affectedRows
    }

    static async respond(id: Correction['id'], status: CorrectionStatus.ACCEPTED | CorrectionStatus.DISPUTED, responseComment: string | null, transaction: Transaction) {
        const [affectedRows] = await Correction.update(
            { status, responseComment, respondedAt: new Date() },
            { where: { id, status: CorrectionStatus.AWAITING_RESPONSE }, transaction }
        )
        return affectedRows
    }

    static async findWorkerIdsByIds(ids: Correction['id'][]) {
        if (ids.length === 0) return []

        return Correction.findAll({
            where: { id: ids },
            attributes: ['id', 'workerId']
        })
    }

}
