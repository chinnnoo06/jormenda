import { Table, Column, Model, DataType, AllowNull, Default, Unique, ForeignKey, BelongsTo, HasMany } from 'sequelize-typescript'
import type { InferAttributes, InferCreationAttributes, CreationOptional, NonAttribute } from "sequelize"
import Company from '../../company/Company'
import WorkerCondition from './WorkerCondition'
import WeeklySalary from '../../workday/WeeklySalary'
import PrivacyNotice from '../../legal/PrivacyNotice'
import { WeekDay } from '../../../types/enums/common.enums'

@Table({
    tableName: 'Worker',
    indexes: [
        { fields: ['companyId', 'isActive'] },
        { unique: true, fields: ['companyId', 'employeeNumber'] },
        { unique: true, fields: ['companyId', 'curp'] }
    ]
})

class Worker extends Model<InferAttributes<Worker>, InferCreationAttributes<Worker, {
    omit: 'company' | 'conditions' | 'weeklySalaries' | 'privacyNotice'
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

    @BelongsTo(() => Company, {
        foreignKey: 'companyId',
        onDelete: 'RESTRICT',
        onUpdate: 'CASCADE'
    })
    declare company?: NonAttribute<Company>

    @AllowNull(true)
    @Column({
        type: DataType.STRING(20)
    })
    declare employeeNumber: CreationOptional<string | null>

    // --- Acceso ---
    @AllowNull(false)
    @Unique
    @Column({
        type: DataType.STRING(60)
    })
    declare username: string

    @AllowNull(true)
    @Column({
        type: DataType.STRING(255)
    })
    declare password: CreationOptional<string | null>

    @AllowNull(true)
    @Column({
        type: DataType.DATE
    })
    declare activatedAt: CreationOptional<Date | null>

    @AllowNull(false)
    @Default(true)
    @Column({
        type: DataType.BOOLEAN
    })
    declare isActive: CreationOptional<boolean>

    @AllowNull(false)
    @Default(0)
    @Column({
        type: DataType.INTEGER
    })
    declare tokenVersion: CreationOptional<number>

    @AllowNull(true)
    @Column({
        type: DataType.DATE
    })
    declare lastAccessAt: CreationOptional<Date | null>

    @ForeignKey(() => PrivacyNotice)
    @AllowNull(true)
    @Column({
        type: DataType.INTEGER
    })
    declare privacyNoticeId: CreationOptional<number | null>

    @BelongsTo(() => PrivacyNotice, {
        foreignKey: 'privacyNoticeId',
        onDelete: 'RESTRICT',
        onUpdate: 'CASCADE'
    })
    declare privacyNotice?: NonAttribute<PrivacyNotice>

    @AllowNull(true)
    @Column({
        type: DataType.DATE
    })
    declare privacyAcceptedAt: CreationOptional<Date | null>

    // --- Datos personales ---

    @AllowNull(false)
    @Column({
        type: DataType.STRING(120)
    })
    declare fullName: string

    @AllowNull(true)
    @Column({
        type: DataType.STRING(20)
    })
    declare phone: CreationOptional<string | null>

    @AllowNull(true)
    @Column({
        type: DataType.STRING(160)
    })
    declare email: CreationOptional<string | null>

    @AllowNull(true)
    @Column({
        type: DataType.STRING(255)
    })
    declare avatar: CreationOptional<string | null>

    @AllowNull(false)
    @Column({
        type: DataType.DATEONLY
    })
    declare birthDate: string

    @AllowNull(false)
    @Column({
        type: DataType.STRING(18)
    })
    declare curp: string

    // --- Datos laborales ---

    @AllowNull(true)
    @Column({
        type: DataType.STRING(80)
    })
    declare position: CreationOptional<string | null>

    @AllowNull(true)
    @Column({
        type: DataType.TIME
    })
    declare startTime: CreationOptional<string | null>

    @AllowNull(true)
    @Column({
        type: DataType.TIME
    })
    declare endTime: CreationOptional<string | null>

    @AllowNull(false)
    @Column({
        type: DataType.ENUM(...Object.values(WeekDay))
    })
    declare restDay: WeekDay

    @AllowNull(false)
    @Column({
        type: DataType.DATEONLY
    })
    declare hireDate: string

    @AllowNull(true)
    @Column({
        type: DataType.DATEONLY
    })
    declare terminationDate: CreationOptional<string | null>

    @HasMany(() => WorkerCondition, { foreignKey: 'workerId' })
    declare conditions?: NonAttribute<WorkerCondition[]>

    @HasMany(() => WeeklySalary, { foreignKey: 'workerId' })
    declare weeklySalaries?: NonAttribute<WeeklySalary[]>
}

export default Worker;