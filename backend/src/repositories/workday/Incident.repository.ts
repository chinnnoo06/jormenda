import { CreationAttributes, Op, Transaction } from "sequelize"
import Incident from "../../models/workday/Incident"
import IncidentType from "../../models/catalog/IncidentType"
import Owner from "../../models/user/owner/Owner"
import { TIncidentForOwnerQuery, TActiveIncidentQuery } from "../../types/workday/incident/incident.types"

// Una incidencia toca el rango si empieza antes de que termine y termina después de que empieza
const overlapsWhere = (from: string, to: string) => ({
    startDate: { [Op.lte]: to },
    endDate: { [Op.gte]: from }
})

export class IncidentRepository {

    static async create(data: CreationAttributes<Incident>, transaction: Transaction) {
        return Incident.create(data, { transaction })
    }

    static async getIncidentsForOwnerQuery(workerId: Incident['workerId'], from: string, to: string): Promise<TIncidentForOwnerQuery[]> {
        const incidents = await Incident.findAll({
            where: { workerId, ...overlapsWhere(from, to) },
            attributes: ['publicId', 'startDate', 'endDate', 'note', 'createdAt', 'voidedAt', 'voidReason'],
            include: [
                { model: IncidentType, as: 'incidentType', attributes: ['name'] },
                { model: Owner, as: 'registeredBy', attributes: ['fullName'] },
                { model: Owner, as: 'voidedBy', attributes: ['fullName'] }
            ],
            order: [['startDate', 'DESC'], ['id', 'DESC']]
        })

        return incidents.map(incident => incident.get({ plain: true })) as unknown as TIncidentForOwnerQuery[]
    }

    // Sin las anuladas: lo que ve el trabajador y lo que sale en el resumen y los reportes
    static async getActiveIncidentsQuery(workerId: Incident['workerId'], from: string, to: string): Promise<TActiveIncidentQuery[]> {
        const incidents = await Incident.findAll({
            where: { workerId, voidedAt: null, ...overlapsWhere(from, to) },
            attributes: ['publicId', 'startDate', 'endDate', 'note', 'createdAt'],
            include: [{ model: IncidentType, as: 'incidentType', attributes: ['name'] }],
            order: [['startDate', 'ASC'], ['id', 'ASC']]
        })

        return incidents.map(incident => incident.get({ plain: true })) as unknown as TActiveIncidentQuery[]
    }

    static async findByPublicIdAndWorker(publicId: Incident['publicId'], workerId: Incident['workerId']) {
        return Incident.findOne({ where: { publicId, workerId } })
    }

    static async findOverlapping(workerId: Incident['workerId'], startDate: string, endDate: string, transaction?: Transaction) {
        return Incident.findOne({
            where: { workerId, voidedAt: null, ...overlapsWhere(startDate, endDate) },
            attributes: ['startDate', 'endDate'],
            include: [{ model: IncidentType, as: 'incidentType', attributes: ['name'] }],
            transaction
        })
    }

    static async findFirstStartingBefore(workerId: Incident['workerId'], date: string, transaction?: Transaction) {
        return Incident.findOne({
            where: { workerId, voidedAt: null, startDate: { [Op.lt]: date } },
            attributes: ['startDate', 'endDate'],
            include: [{ model: IncidentType, as: 'incidentType', attributes: ['name'] }],
            order: [['startDate', 'ASC']],
            transaction
        })
    }

    static async void(id: Incident['id'], voidedById: number, reason: string, transaction: Transaction) {
        const [affectedRows] = await Incident.update(
            { voidedAt: new Date(), voidedById, voidReason: reason },
            { where: { id, voidedAt: null }, transaction }
        )
        return affectedRows
    }

    static async findWorkerIdsByIds(ids: Incident['id'][]) {
        if (ids.length === 0) return []

        return Incident.findAll({
            where: { id: ids },
            attributes: ['id', 'workerId']
        })
    }

}
