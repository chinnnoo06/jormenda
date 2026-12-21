import { Table, Column, Model, DataType, AllowNull, Default, Unique, ForeignKey, BelongsTo } from 'sequelize-typescript'
import type { InferAttributes, InferCreationAttributes, CreationOptional, NonAttribute } from "sequelize"
import Company from './Company'
import Admin from '../user/admin/Admin'
import { InvitationType } from '../../types/enums/company/invitation.enums'

@Table({
    tableName: 'Invitation'
})

class Invitation extends Model<InferAttributes<Invitation>, InferCreationAttributes<Invitation, {
    omit: 'company' | 'createdBy'
}>> {
    @Column({
        primaryKey: true,
        autoIncrement: true,
        type: DataType.INTEGER
    })
    declare id: CreationOptional<number>

    @AllowNull(false)
    @Default(InvitationType.NEW_COMPANY)
    @Column({
        type: DataType.ENUM(...Object.values(InvitationType))
    })
    declare type: CreationOptional<InvitationType>

    @ForeignKey(() => Company)
    @AllowNull(true)
    @Column({
        type: DataType.INTEGER
    })
    declare companyId: CreationOptional<number | null>

    @BelongsTo(() => Company, {
        foreignKey: 'companyId',
        onDelete: 'RESTRICT',
        onUpdate: 'CASCADE'
    })
    declare company?: NonAttribute<Company>

    @AllowNull(true)
    @Column({
        type: DataType.STRING(120)
    })
    declare recipientNote: CreationOptional<string | null>

    @AllowNull(false)
    @Unique
    @Column({
        type: DataType.STRING(64)
    })
    declare tokenHash: string

    @AllowNull(false)
    @Column({
        type: DataType.DATE
    })
    declare expiresAt: Date

    @AllowNull(true)
    @Column({
        type: DataType.DATE
    })
    declare usedAt: CreationOptional<Date | null>

    @AllowNull(true)
    @Column({
        type: DataType.DATE
    })
    declare revokedAt: CreationOptional<Date | null>

    @ForeignKey(() => Admin)
    @AllowNull(false)
    @Column({
        type: DataType.INTEGER
    })
    declare createdById: number

    @BelongsTo(() => Admin, {
        foreignKey: 'createdById',
        onDelete: 'RESTRICT',
        onUpdate: 'CASCADE'
    })
    declare createdBy?: NonAttribute<Admin>
}

export default Invitation;
