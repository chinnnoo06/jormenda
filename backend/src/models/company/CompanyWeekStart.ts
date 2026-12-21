import { Table, Column, Model, DataType, AllowNull, ForeignKey, BelongsTo } from 'sequelize-typescript'
import type { InferAttributes, InferCreationAttributes, CreationOptional, NonAttribute } from "sequelize"
import Company from './Company'
import { WeekDay } from '../../types/enums/common.enums'

@Table({
    tableName: 'CompanyWeekStart',
    updatedAt: false,
    indexes: [
        { unique: true, fields: ['companyId', 'effectiveFrom'] }
    ]
})

class CompanyWeekStart extends Model<InferAttributes<CompanyWeekStart>, InferCreationAttributes<CompanyWeekStart, {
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
        type: DataType.ENUM(...Object.values(WeekDay))
    })
    declare weekStartDay: WeekDay

    @AllowNull(false)
    @Column({
        type: DataType.DATEONLY
    })
    declare effectiveFrom: string

    declare createdAt: CreationOptional<Date>
}

export default CompanyWeekStart;
