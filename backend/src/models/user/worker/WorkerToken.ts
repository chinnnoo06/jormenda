import { Table, Column, Model, DataType, AllowNull, Unique, ForeignKey, BelongsTo } from 'sequelize-typescript'
import type { InferAttributes, InferCreationAttributes, CreationOptional, NonAttribute } from "sequelize"
import Worker from './Worker'
import { WorkerTokenType } from '../../../types/enums/user/worker.enums'

@Table({
    tableName: 'WorkerToken',
    indexes: [
        { fields: ['workerId', 'type'] }
    ]
})

class WorkerToken extends Model<InferAttributes<WorkerToken>, InferCreationAttributes<WorkerToken, {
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
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
    })
    declare worker?: NonAttribute<Worker>

    @AllowNull(false)
    @Column({
        type: DataType.ENUM(...Object.values(WorkerTokenType))
    })
    declare type: WorkerTokenType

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
}

export default WorkerToken;
