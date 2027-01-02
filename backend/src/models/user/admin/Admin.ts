import { Table, Column, Model, DataType, AllowNull, Default, Unique, HasMany } from 'sequelize-typescript'
import type { InferAttributes, InferCreationAttributes, CreationOptional, NonAttribute } from "sequelize"
import Company from '../../company/Company'

@Table({
    tableName: 'Admin'
})

class Admin extends Model<InferAttributes<Admin>, InferCreationAttributes<Admin, {
    omit: 'validatedCompanies'
}>> {
    @Column({
        primaryKey: true,
        autoIncrement: true,
        type: DataType.INTEGER
    })
    declare id: CreationOptional<number>

    @AllowNull(false)
    @Column({
        type: DataType.STRING(120)
    })
    declare name: string

    @AllowNull(false)
    @Unique
    @Column({
        type: DataType.STRING(160)
    })
    declare email: string

    @AllowNull(true)
    @Column({
        type: DataType.STRING(160)
    })
    declare pendingEmail: CreationOptional<string | null>

    @AllowNull(false)
    @Column({
        type: DataType.STRING(255)
    })
    declare password: string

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

    @HasMany(() => Company, { foreignKey: 'validatedById' })
    declare validatedCompanies?: NonAttribute<Company[]>

}

export default Admin;