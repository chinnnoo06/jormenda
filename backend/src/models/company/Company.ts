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

    // Tipo de persona, razón social, RFC y domicilio se capturan al activar la cuenta (no en el registro)
    @AllowNull(true)
    @Column({
        type: DataType.ENUM(...Object.values(PersonType))
    })
    declare personType: CreationOptional<PersonType | null>

    @AllowNull(true)
    @Column({
        type: DataType.STRING(200)
    })
    declare legalName: CreationOptional<string | null>

    // El nombre con el que se muestra la empresa: es lo único que se captura al registrarse
    @AllowNull(false)
    @Column({
        type: DataType.STRING(120)
    })
    declare tradeName: string

    // No es único: una cuenta es un centro de trabajo, y un patrón con varias sucursales tiene una cuenta por cada una.
    @AllowNull(true)
    @Index
    @Column({
        type: DataType.STRING(13)
    })
    declare rfc: CreationOptional<string | null>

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

    @AllowNull(true)
    @Column({
        type: DataType.STRING(250)
    })
    declare address: CreationOptional<string | null>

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
    @Default(ValidationStatus.NOT_SUBMITTED)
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

    // Último día de la prueba gratis; se fija al verificar el correo (antes no puede entrar)
    @AllowNull(true)
    @Column({
        type: DataType.DATEONLY
    })
    declare trialEndsAt: CreationOptional<string | null>

    // Fecha del primer pago si entró como fundadora (lugares disponibles y antes de la fecha límite)
    @AllowNull(true)
    @Index
    @Column({
        type: DataType.DATEONLY
    })
    declare founderSince: CreationOptional<string | null>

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