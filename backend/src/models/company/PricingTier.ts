import { Table, Column, Model, DataType, AllowNull, Unique } from 'sequelize-typescript'
import type { InferAttributes, InferCreationAttributes, CreationOptional } from "sequelize"

// Precio graduado por lugares: cada tramo cobra sus lugares a su precio (como el ISR por tramos).
// El primero es un precio base que cubre todos sus lugares; los demás, un precio por lugar.
@Table({
    tableName: 'PricingTier'
})

class PricingTier extends Model<InferAttributes<PricingTier>, InferCreationAttributes<PricingTier>> {
    @Column({
        primaryKey: true,
        autoIncrement: true,
        type: DataType.INTEGER
    })
    declare id: CreationOptional<number>

    @AllowNull(false)
    @Unique
    @Column({
        type: DataType.INTEGER
    })
    declare minWorkers: number

    @AllowNull(false)
    @Column({
        type: DataType.INTEGER
    })
    declare maxWorkers: number

    @AllowNull(true)
    @Column({
        type: DataType.INTEGER
    })
    declare baseCents: CreationOptional<number | null>

    @AllowNull(true)
    @Column({
        type: DataType.INTEGER
    })
    declare perWorkerCents: CreationOptional<number | null>
}

export default PricingTier;
