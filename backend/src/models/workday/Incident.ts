import { Table, Column, Model, DataType, AllowNull, ForeignKey, BelongsTo, Default, Unique } from 'sequelize-typescript'
import type { InferAttributes, InferCreationAttributes, CreationOptional, NonAttribute } from "sequelize"
import Company from '../company/Company'
import Worker from '../user/worker/Worker'
import Owner from '../user/owner/Owner'
import IncidentType from '../catalog/IncidentType'

@Table({
    tableName: 'Incident',
    indexes: [
        { fields: ['workerId', 'startDate'] },
        { fields: ['companyId', 'startDate'] }
    ]
})

class Incident extends Model<InferAttributes<Incident>, InferCreationAttributes<Incident, {
    omit: 'company' | 'worker' | 'incidentType' | 'registeredBy' | 'voidedBy'
}>> {
    @Column({
        primaryKey: true,
        autoIncrement: true,
        type: DataType.INTEGER
    })
    declare id: CreationOptional<number>

    @AllowNull(false)
    @Unique
    @Default(DataType.UUIDV4)
    @Column({
        type: DataType.UUID
    })
    declare publicId: CreationOptional<string>

    @ForeignKey(() => Company)
    @AllowNull(false)
    @Column({
        type: DataType.INTEGER
    })
    declare companyId: number

    @BelongsTo(() => Company, { foreignKey: 'companyId', onDelete: 'RESTRICT', onUpdate: 'CASCADE' })
    declare company?: NonAttribute<Company>

    @ForeignKey(() => Worker)
    @AllowNull(false)
    @Column({
        type: DataType.INTEGER
    })
    declare workerId: number

    @BelongsTo(() => Worker, { foreignKey: 'workerId', onDelete: 'RESTRICT', onUpdate: 'CASCADE' })
    declare worker?: NonAttribute<Worker>

    @ForeignKey(() => IncidentType)
    @AllowNull(false)
    @Column({
        type: DataType.INTEGER
    })
    declare incidentTypeId: number

    @BelongsTo(() => IncidentType, { foreignKey: 'incidentTypeId', onDelete: 'RESTRICT', onUpdate: 'CASCADE' })
    declare incidentType?: NonAttribute<IncidentType>

    @AllowNull(false)
    @Column({
        type: DataType.DATEONLY
    })
    declare startDate: string

    @AllowNull(false)
    @Column({
        type: DataType.DATEONLY
    })
    declare endDate: string

    @AllowNull(true)
    @Column({
        type: DataType.STRING(500)
    })
    declare note: CreationOptional<string | null>

    @ForeignKey(() => Owner)
    @AllowNull(false)
    @Column({
        type: DataType.INTEGER
    })
    declare registeredById: number

    @BelongsTo(() => Owner, { foreignKey: 'registeredById', as: 'registeredBy', onDelete: 'RESTRICT', onUpdate: 'CASCADE' })
    declare registeredBy?: NonAttribute<Owner>

    @AllowNull(true)
    @Column({
        type: DataType.DATE
    })
    declare voidedAt: CreationOptional<Date | null>

    @ForeignKey(() => Owner)
    @AllowNull(true)
    @Column({
        type: DataType.INTEGER
    })
    declare voidedById: CreationOptional<number | null>

    @BelongsTo(() => Owner, { foreignKey: 'voidedById', as: 'voidedBy', onDelete: 'RESTRICT', onUpdate: 'CASCADE' })
    declare voidedBy?: NonAttribute<Owner>

    @AllowNull(true)
    @Column({
        type: DataType.TEXT
    })
    declare voidReason: CreationOptional<string | null>
}

export default Incident;
