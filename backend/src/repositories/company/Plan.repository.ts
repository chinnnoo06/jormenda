import { Transaction } from "sequelize"
import Plan from "../../models/company/Plan"

export class PlanRepository {

    static async findById(id: Plan['id'], transaction?: Transaction) {
        return Plan.findByPk(id, { transaction })
    }

    static async findActiveById(id: Plan['id'], transaction?: Transaction) {
        return Plan.findOne({
            where: { id, isActive: true },
            attributes: ['id', 'name', 'workerLimit', 'monthlyPriceCents'],
            transaction
        })
    }

}
