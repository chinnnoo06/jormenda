import { Table, Column, Model, DataType, AllowNull, Default, Index, ForeignKey, BelongsTo, HasMany, HasOne, IsIn } from 'sequelize-typescript'
import type { InferAttributes, InferCreationAttributes, CreationOptional, NonAttribute } from "sequelize"
import Industry from '../catalog/Industry'
import State from '../catalog/State'
import Admin from '../user/admin/Admin'
import Owner from '../user/owner/Owner'
import Worker from '../user/worker/Worker'
import ServicePeriod from './ServicePeriod'
import { MexicoTimeZone, PersonType, ValidationStatus } from '../../types/enums/company/company.enums'

@Table({
    tableName: 'Company'
})

class Company extends Model<InferAttributes<Company>, InferCreationAttributes<Company, {
    omit: 'industry' | 'validatedBy' | 'state' | 'owner' | 'workers' | 'servicePeriods'
}>> {
    @Column({
        primaryKey: true,
        autoIncrement: true,
        type: DataType.INTEGER
    })
    declare id: CreationOptional<number>

    @AllowNull(false)
    @Column({
        type: DataType.ENUM(...Object.values(PersonType))
    })
    declare personType: PersonType

    @AllowNull(false)
    @Column({
        type: DataType.STRING(200)
    })
    declare legalName: string

    @AllowNull(true)
    @Column({
        type: DataType.STRING(120)
    })
    declare tradeName: CreationOptional<string | null>

    // No es único: una cuenta es un centro de trabajo, y un patrón con varias sucursales tiene una cuenta por cada una.
    @AllowNull(false)
    @Index
    @Column({
        type: DataType.STRING(13)
    })
    declare rfc: string

    @ForeignKey(() => Industry)
    @AllowNull(false)
    @Column({
        type: DataType.INTEGER
    })
    declare industryId: number

    @BelongsTo(() => Industry, {
        foreignKey: 'industryId',
        onDelete: 'RESTRICT',
        onUpdate: 'CASCADE'
    })
    declare industry?: NonAttribute<Industry>

    @AllowNull(false)
    @Column({
        type: DataType.STRING(250)
    })
    declare address: string

    @ForeignKey(() => State)
    @AllowNull(false)
    @Column({
        type: DataType.INTEGER
    })
    declare stateId: number

    @BelongsTo(() => State, {
        foreignKey: 'stateId',
        onDelete: 'RESTRICT',
        onUpdate: 'CASCADE'
    })
    declare state?: NonAttribute<State>

    @AllowNull(false)
    @IsIn([Object.values(MexicoTimeZone)])
    @Column({
        type: DataType.STRING(40)
    })
    declare timeZone: MexicoTimeZone

    @AllowNull(true)
    @Column({
        type: DataType.STRING(255)
    })
    declare logo: CreationOptional<string | null>

    @AllowNull(false)
    @Index
    @Default(ValidationStatus.PENDING)
    @Column({
        type: DataType.ENUM(...Object.values(ValidationStatus))
    })
    declare validationStatus: CreationOptional<ValidationStatus>

    @AllowNull(true)
    @Column({
        type: DataType.TEXT
    })
    declare rejectionReason: CreationOptional<string | null>

    @ForeignKey(() => Admin)
    @AllowNull(true)
    @Column({
        type: DataType.INTEGER
    })
    declare validatedById: CreationOptional<number | null>

    @BelongsTo(() => Admin, {
        foreignKey: 'validatedById',
        onDelete: 'RESTRICT',
        onUpdate: 'CASCADE'
    })
    declare validatedBy?: NonAttribute<Admin>

    @AllowNull(true)
    @Column({
        type: DataType.DATE
    })
    declare validatedAt: CreationOptional<Date | null>

    @AllowNull(false)
    @Default(false)
    @Column({
        type: DataType.BOOLEAN
    })
    declare isSuspended: CreationOptional<boolean>

    @AllowNull(true)
    @Column({
        type: DataType.TEXT
    })
    declare suspensionReason: CreationOptional<string | null>

    @HasOne(() => Owner, { foreignKey: 'companyId' })
    declare owner?: NonAttribute<Owner>

    @HasMany(() => Worker, { foreignKey: 'companyId' })
    declare workers?: NonAttribute<Worker[]>

    @HasMany(() => ServicePeriod, { foreignKey: 'companyId' })
    declare servicePeriods?: NonAttribute<ServicePeriod[]>
}

export default Company;