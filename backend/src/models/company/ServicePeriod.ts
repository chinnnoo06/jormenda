import { Table, Column, Model, DataType, AllowNull, Default, ForeignKey, BelongsTo } from 'sequelize-typescript'
import type { InferAttributes, InferCreationAttributes, CreationOptional, NonAttribute } from "sequelize"
import Company from './Company'
import Admin from '../user/admin/Admin'
import { BillingCycle, PaymentSource, ServicePeriodType } from '../../types/enums/company/company.enums'

@Table({
    tableName: 'ServicePeriod',
    indexes: [
        { fields: ['companyId', 'endDate'] }
    ]
})

class ServicePeriod extends Model<InferAttributes<ServicePeriod>, InferCreationAttributes<ServicePeriod, {
    omit: 'company' | 'registeredBy' | 'voidedBy'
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

    @AllowNull(false)
    @Column({
        type: DataType.ENUM(...Object.values(ServicePeriodType))
    })
    declare type: ServicePeriodType

    // Lugares contratados = trabajadores activos permitidos (más el bono de fundadora, que se calcula al momento)
    @AllowNull(false)
    @Column({
        type: DataType.INTEGER
    })
    declare seats: number

    @AllowNull(false)
    @Column({
        type: DataType.ENUM(...Object.values(BillingCycle))
    })
    declare billingCycle: BillingCycle

    // Foto del precio mensual de lista de esos lugares al registrarlo (sin descuento): una ampliación cobra
    // la diferencia contra este valor
    @AllowNull(false)
    @Column({
        type: DataType.INTEGER
    })
    declare monthlyPriceCents: number

    @AllowNull(false)
    @Default(0)
    @Column({
        type: DataType.INTEGER
    })
    declare discountPercent: CreationOptional<number>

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

    // Si se cortó antes por una ampliación: el periodo nuevo empieza al día siguiente.
    // No se modifica endDate (queda lo que se pagó); la fecha de fin efectiva es esta.
    @AllowNull(true)
    @Column({
        type: DataType.DATEONLY
    })
    declare endedEarlyOn: CreationOptional<string | null>

    // Subtotal sin IVA (con el descuento de fundadora o el factor del anual); 0 en una cortesía
    @AllowNull(false)
    @Column({
        type: DataType.INTEGER
    })
    declare amountCents: number

    // Foto de la tasa de IVA al registrarlo
    @AllowNull(false)
    @Default(0)
    @Column({
        type: DataType.INTEGER
    })
    declare vatPercent: CreationOptional<number>

    @AllowNull(false)
    @Default(0)
    @Column({
        type: DataType.INTEGER
    })
    declare vatCents: CreationOptional<number>

    // Lo que se cobra: subtotal + IVA
    @AllowNull(false)
    @Default(0)
    @Column({
        type: DataType.INTEGER
    })
    declare totalCents: CreationOptional<number>

    // Sin costo: lo registra el admin siempre a mano (también cuando haya pagos en línea); no cuenta para fundadoras
    @AllowNull(false)
    @Default(false)
    @Column({
        type: DataType.BOOLEAN
    })
    declare isComplimentary: CreationOptional<boolean>

    @AllowNull(false)
    @Default(PaymentSource.MANUAL)
    @Column({
        type: DataType.ENUM(...Object.values(PaymentSource))
    })
    declare source: CreationOptional<PaymentSource>

    @AllowNull(true)
    @Column({
        type: DataType.STRING(120)
    })
    declare paymentReference: CreationOptional<string | null>

    @AllowNull(true)
    @Column({
        type: DataType.TEXT
    })
    declare note: CreationOptional<string | null>

    // null en los pagos en línea (después del MVP)
    @ForeignKey(() => Admin)
    @AllowNull(true)
    @Column({
        type: DataType.INTEGER
    })
    declare registeredById: CreationOptional<number | null>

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
