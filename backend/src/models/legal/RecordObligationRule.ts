import { Table, Column, Model, DataType, AllowNull, Unique } from 'sequelize-typescript'
import type { InferAttributes, InferCreationAttributes, CreationOptional } from "sequelize"

// Desde cuándo es obligatorio el registro electrónico de jornada según el tamaño del centro de trabajo
// (disposiciones de la STPS, DOF 16-dic-2026). requiredFrom null = exento
@Table({
    tableName: 'RecordObligationRule'
})

class RecordObligationRule extends Model<InferAttributes<RecordObligationRule>, InferCreationAttributes<RecordObligationRule>> {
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

    @AllowNull(true)
    @Column({
        type: DataType.INTEGER
    })
    declare maxWorkers: CreationOptional<number | null>

    @AllowNull(true)
    @Column({
        type: DataType.DATEONLY
    })
    declare requiredFrom: CreationOptional<string | null>

    @AllowNull(false)
    @Column({
        type: DataType.STRING(200)
    })
    declare legalSource: string
}

export default RecordObligationRule;
