import { Table, Column, Model, DataType, AllowNull, ForeignKey, BelongsTo } from 'sequelize-typescript'
import type { InferAttributes, InferCreationAttributes, CreationOptional, NonAttribute } from "sequelize"
import Worker from '../user/worker/Worker'
import Owner from '../user/owner/Owner'

@Table({
    tableName: 'WeeklySalary',
    indexes: [
        { unique: true, fields: ['workerId', 'weekStartDate'] }
    ]
})

class WeeklySalary extends Model<InferAttributes<WeeklySalary>, InferCreationAttributes<WeeklySalary, {
    omit: 'worker' | 'capturedBy'
}>> {
    @Column({
        primaryKey: true,
        autoIncrement: true,
        type: DataType.INTEGER
    })
    declare id: CreationOptional<number>

    @ForeignKey(() => Worker)
    @AllowNull(false)
    @Column({
        type: DataType.INTEGER
    })
    declare workerId: number

    @BelongsTo(() => Worker, {
        foreignKey: 'workerId',
        onDelete: 'RESTRICT',
        onUpdate: 'CASCADE'
    })
    declare worker?: NonAttribute<Worker>

    @AllowNull(false)
    @Column({
        type: DataType.DATEONLY
    })
    declare weekStartDate: string

    @AllowNull(false)
    @Column({
        type: DataType.INTEGER
    })
    declare dailySalaryCents: number

    @ForeignKey(() => Owner)
    @AllowNull(false)
    @Column({
        type: DataType.INTEGER
    })
    declare capturedById: number

    @BelongsTo(() => Owner, {
        foreignKey: 'capturedById',
        onDelete: 'RESTRICT',
        onUpdate: 'CASCADE'
    })
    declare capturedBy?: NonAttribute<Owner>
}

export default WeeklySalary;
