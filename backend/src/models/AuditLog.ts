import { Table, Column, Model, DataType, AllowNull, ForeignKey, BelongsTo } from 'sequelize-typescript'
import type { InferAttributes, InferCreationAttributes, CreationOptional, NonAttribute } from "sequelize"
import Company from './company/Company'
import { AccountType } from '../types/enums/user/user.enums'
import { AuditAction, AuditEntity } from '../types/enums/auditLog.enums'

@Table({
    tableName: 'AuditLog',
    updatedAt: false,
    indexes: [
        { fields: ['companyId', 'entity', 'entityId'] }
    ]
})

class AuditLog extends Model<InferAttributes<AuditLog>, InferCreationAttributes<AuditLog, {
    omit: 'company'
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
        type: DataType.STRING(40)
    })
    declare entity: AuditEntity

    @AllowNull(false)
    @Column({
        type: DataType.INTEGER
    })
    declare entityId: number

    @AllowNull(false)
    @Column({
        type: DataType.STRING(60)
    })
    declare action: AuditAction

    @AllowNull(true)
    @Column({
        type: DataType.JSONB
    })
    declare oldValue: CreationOptional<Record<string, unknown> | null>

    @AllowNull(true)
    @Column({
        type: DataType.JSONB
    })
    declare newValue: CreationOptional<Record<string, unknown> | null>

    @AllowNull(true)
    @Column({
        type: DataType.TEXT
    })
    declare reason: CreationOptional<string | null>

    @AllowNull(false)
    @Column({
        type: DataType.ENUM(...Object.values(AccountType))
    })
    declare actorType: AccountType

    @AllowNull(false)
    @Column({
        type: DataType.INTEGER
    })
    declare actorId: number

    declare createdAt: CreationOptional<Date>
}

export default AuditLog;
