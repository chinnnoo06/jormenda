import { Table, Column, Model, DataType, AllowNull, Default, Unique } from 'sequelize-typescript'
import type { InferAttributes, InferCreationAttributes, CreationOptional } from "sequelize"

@Table({
    tableName: 'Plan'
})

class Plan extends Model<InferAttributes<Plan>, InferCreationAttributes<Plan>> {
    @Column({
        primaryKey: true,
        autoIncrement: true,
        type: DataType.INTEGER
    })
    declare id: CreationOptional<number>

    @AllowNull(false)
    @Unique
    @Column({
        type: DataType.STRING(60)
    })
    declare name: string

    @AllowNull(false)
    @Column({
        type: DataType.INTEGER
    })
    declare workerLimit: number

    @AllowNull(false)
    @Column({
        type: DataType.INTEGER
    })
    declare monthlyPriceCents: number

    @AllowNull(false)
    @Default(true)
    @Column({
        type: DataType.BOOLEAN
    })
    declare isActive: CreationOptional<boolean>
}

export default Plan;
