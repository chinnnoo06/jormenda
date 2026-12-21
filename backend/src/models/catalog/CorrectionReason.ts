import { Table, Column, Model, DataType, AllowNull, Default, Unique } from 'sequelize-typescript'
import type { InferAttributes, InferCreationAttributes, CreationOptional } from "sequelize"

@Table({
    tableName: 'CorrectionReason'
})

class CorrectionReason extends Model<InferAttributes<CorrectionReason>, InferCreationAttributes<CorrectionReason>> {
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
    @Default(true)
    @Column({
        type: DataType.BOOLEAN
    })
    declare isActive: CreationOptional<boolean>
}

export default CorrectionReason;
