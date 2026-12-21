import { Table, Column, Model, DataType, AllowNull, Unique } from 'sequelize-typescript'
import type { InferAttributes, InferCreationAttributes, CreationOptional } from "sequelize"
import { WorkdayKind } from '../../types/enums/workdayType.enums'

@Table({
    tableName: 'WorkdayType',
    indexes: [
        // Único como índice y no con @Unique: Sequelize genera SQL inválido al hacer `alter` de un ENUM con @Unique
        { fields: ['kind'], unique: true }
    ]
})

class WorkdayType extends Model<InferAttributes<WorkdayType>, InferCreationAttributes<WorkdayType>> {
    @Column({
        primaryKey: true,
        autoIncrement: true,
        type: DataType.INTEGER
    })
    declare id: CreationOptional<number>

    @AllowNull(false)
    @Unique
    @Column({
        type: DataType.STRING(30)
    })
    declare name: string

    @AllowNull(false)
    @Column({
        type: DataType.ENUM(...Object.values(WorkdayKind))
    })
    declare kind: WorkdayKind

    @AllowNull(false)
    @Column({
        type: DataType.INTEGER
    })
    declare maxDailyMinutes: number
}

export default WorkdayType;
