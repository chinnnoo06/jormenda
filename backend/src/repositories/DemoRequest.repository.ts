import { Op, WhereOptions } from "sequelize"
import DemoRequest from "../models/DemoRequest"
import Industry from "../models/catalog/Industry"
import { unaccentILike } from "../utils/search"

type TDemoRequestsFilter = {
    search?: string
}

type TSaveDemoRequest = Pick<DemoRequest, 'fullName' | 'email' | 'phone' | 'companyName' | 'workersCount' | 'industryId' | 'privacyAcceptedAt' | 'tokenHash'>

export class DemoRequestRepository {

    static async create(data: TSaveDemoRequest) {
        return DemoRequest.create(data)
    }

    static async findByEmail(email: DemoRequest['email']) {
        return DemoRequest.findOne({ where: { email } })
    }

    static async findByHash(tokenHash: DemoRequest['tokenHash']) {
        return DemoRequest.findOne({ where: { tokenHash } })
    }

    // Pedirla otra vez con el mismo correo: sus datos nuevos y otro token
    static async update(id: DemoRequest['id'], data: Omit<TSaveDemoRequest, 'email'>) {
        await DemoRequest.update(data, { where: { id } })
    }

    // Suma una vista; `viewedAt` solo la primera vez
    static async registerView(demoRequest: DemoRequest) {
        await DemoRequest.update({
            viewCount: demoRequest.viewCount + 1,
            ...(demoRequest.viewedAt ? {} : { viewedAt: new Date() })
        }, { where: { id: demoRequest.id } })
    }

    static async getDemoRequestsQuery(limit: number, filter: TDemoRequestsFilter, cursor?: number) {
        const demoRequests = await DemoRequest.findAll({
            where: {
                [Op.and]: [
                    demoRequestsWhere(filter),
                    ...(cursor ? [{ id: { [Op.lt]: cursor } }] : [])
                ]
            },
            attributes: ['id', 'fullName', 'email', 'phone', 'companyName', 'workersCount', 'viewedAt', 'viewCount', 'createdAt', 'updatedAt'],
            include: [{
                model: Industry,
                as: 'industry',
                attributes: ['id', 'name']
            }],
            order: [['id', 'DESC']],
            limit
        })

        return demoRequests.map(demoRequest => demoRequest.get({ plain: true }))
    }

    static async countDemoRequests(filter: TDemoRequestsFilter) {
        return DemoRequest.count({ where: demoRequestsWhere(filter) })
    }
}

const demoRequestsWhere = ({ search }: TDemoRequestsFilter): WhereOptions<DemoRequest> => (
    search ? {
        [Op.or]: [
            unaccentILike('DemoRequest.fullName', search),
            unaccentILike('DemoRequest.email', search),
            unaccentILike('DemoRequest.companyName', search)
        ]
    } : {}
)
