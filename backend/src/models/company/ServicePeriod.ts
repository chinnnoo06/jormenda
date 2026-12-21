import { Table, Column, Model, DataType, AllowNull, ForeignKey, BelongsTo } from 'sequelize-typescript'
import type { InferAttributes, InferCreationAttributes, CreationOptional, NonAttribute } from "sequelize"
import Company from './Company'
import Plan from './Plan'
import Admin from '../user/admin/Admin'

@Table({
    tableName: 'ServicePeriod',
    indexes: [
        { fields: ['companyId', 'endDate'] }
    ]
})

class ServicePeriod extends Model<InferAttributes<ServicePeriod>, InferCreationAttributes<ServicePeriod, {
    omit: 'company' | 'plan' | 'registeredBy' | 'voidedBy'
}>> {
    @Column({
        primaryKey: true,
        autoIncrement: true,
        type: DataType.INTEGER
    })
    declare id: CreationOptional<number>

    @ForeignKey(() => Company)
    @AllowNull(false)
    @Column({
        type: DataType.INTEGER
    })
    declare companyId: number

    @BelongsTo(() => Company, {
        foreignKey: 'companyId',
        onDelete: 'RESTRICT',
        onUpdate: 'CASCADE'
    })
    declare company?: NonAttribute<Company>

    @ForeignKey(() => Plan)
    @AllowNull(false)
    @Column({
        type: DataType.INTEGER
    })
    declare planId: number

    @BelongsTo(() => Plan, {
        foreignKey: 'planId',
        onDelete: 'RESTRICT',
        onUpdate: 'CASCADE'
    })
    declare plan?: NonAttribute<Plan>

    @AllowNull(false)
    @Column({
        type: DataType.INTEGER
    })
    declare months: number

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

    // Si se cortó antes por un cambio de plan: el periodo nuevo empieza al día siguiente.
    // No se modifica endDate (queda lo que se pagó); la fecha de fin efectiva es esta.
    @AllowNull(true)
    @Column({
        type: DataType.DATEONLY
    })
    declare endedEarlyOn: CreationOptional<string | null>

    @AllowNull(false)
    @Column({
        type: DataType.INTEGER
    })
    declare amountCents: number

    @AllowNull(true)
    @Column({
        type: DataType.TEXT
    })
    declare note: CreationOptional<string | null>

    @ForeignKey(() => Admin)
    @AllowNull(false)
    @Column({
        type: DataType.INTEGER
    })
    declare registeredById: number

    @BelongsTo(() => Admin, {
        foreignKey: 'registeredById',
        onDelete: 'RESTRICT',
        onUpdate: 'CASCADE'
    })
    declare registeredBy?: NonAttribute<Admin>

    @AllowNull(true)
    @Column({
        type: DataType.DATE
    })
    declare voidedAt: CreationOptional<Date | null>

    @ForeignKey(() => Admin)
    @AllowNull(true)
    @Column({
        type: DataType.INTEGER
    })
    declare voidedById: CreationOptional<number | null>

    @BelongsTo(() => Admin, {
        foreignKey: 'voidedById',
        onDelete: 'RESTRICT',
        onUpdate: 'CASCADE'
    })
    declare voidedBy?: NonAttribute<Admin>

    @AllowNull(true)
    @Column({
        type: DataType.TEXT
    })
    declare voidReason: CreationOptional<string | null>
}

export default ServicePeriod;
