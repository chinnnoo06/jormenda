import { Table, Column, Model, DataType, AllowNull, ForeignKey, BelongsTo } from 'sequelize-typescript'
import type { InferAttributes, InferCreationAttributes, CreationOptional, NonAttribute } from "sequelize"
import Worker from './Worker'
import { LactationModality, WorkerConditionType } from '../../../types/enums/user/worker.enums'

@Table({
    tableName: 'WorkerCondition',
    indexes: [
        { fields: ['workerId', 'startDate'] }
    ]
})

class WorkerCondition extends Model<InferAttributes<WorkerCondition>, InferCreationAttributes<WorkerCondition, {
    omit: 'worker'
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
        type: DataType.ENUM(...Object.values(WorkerConditionType))
    })
    declare type: WorkerConditionType

    @AllowNull(true)
    @Column({
        type: DataType.ENUM(...Object.values(LactationModality))
    })
    declare modality: CreationOptional<LactationModality | null>

    @AllowNull(false)
    @Column({
        type: DataType.DATEONLY
    })
    declare startDate: string

    @AllowNull(true)
    @Column({
        type: DataType.DATEONLY
    })
    declare endDate: CreationOptional<string | null>
}

export default WorkerCondition;
