import { Table, Column, Model, DataType, AllowNull, ForeignKey, BelongsTo, Default, Unique } from 'sequelize-typescript'
import type { InferAttributes, InferCreationAttributes, CreationOptional, NonAttribute } from "sequelize"
import Company from '../company/Company'
import Worker from '../user/worker/Worker'
import Owner from '../user/owner/Owner'
import TimeRecord from './TimeRecord'
import CorrectionReason from '../catalog/CorrectionReason'
import { CorrectionKind, CorrectionSource, CorrectionStatus } from '../../types/enums/workday/correction.enums'
import { TimeRecordType } from '../../types/enums/workday/timeRecord.enums'

@Table({
    tableName: 'Correction',
    indexes: [
        { fields: ['companyId', 'status'] },
        { fields: ['workerId', 'createdAt'] },
        { fields: ['timeRecordId'] },
        { fields: ['endTimeRecordId'] }
    ]
})

class Correction extends Model<InferAttributes<Correction>, InferCreationAttributes<Correction, {
    omit: 'company' | 'worker' | 'timeRecord' | 'endTimeRecord' | 'reason' | 'resolvedByOwner'
}>> {
    @Column({
        primaryKey: true,
        autoIncrement: true,
        type: DataType.INTEGER
    })
    declare id: CreationOptional<number>

    @Unique
    @Default(DataType.UUIDV4)
    @Column({
        type: DataType.UUID
    })
    declare publicId: CreationOptional<string>

    @ForeignKey(() => Company)
    @AllowNull(false)
    @Column({
        type: DataType.INTEGER
    })
    declare companyId: number

    @BelongsTo(() => Company, { foreignKey: 'companyId', onDelete: 'RESTRICT', onUpdate: 'CASCADE' })
    declare company?: NonAttribute<Company>

    @ForeignKey(() => Worker)
    @AllowNull(false)
    @Column({
        type: DataType.INTEGER
    })
    declare workerId: number

    @BelongsTo(() => Worker, { foreignKey: 'workerId', onDelete: 'RESTRICT', onUpdate: 'CASCADE' })
    declare worker?: NonAttribute<Worker>

    @ForeignKey(() => TimeRecord)
    @Column({
        type: DataType.UUID
    })
    declare timeRecordId: CreationOptional<string | null>

    @BelongsTo(() => TimeRecord, { foreignKey: 'timeRecordId', as: 'timeRecord', onDelete: 'RESTRICT', onUpdate: 'CASCADE' })
    declare timeRecord?: NonAttribute<TimeRecord>

    @ForeignKey(() => TimeRecord)
    @Column({
        type: DataType.UUID
    })
    declare endTimeRecordId: CreationOptional<string | null>

    @BelongsTo(() => TimeRecord, { foreignKey: 'endTimeRecordId', as: 'endTimeRecord', onDelete: 'RESTRICT', onUpdate: 'CASCADE' })
    declare endTimeRecord?: NonAttribute<TimeRecord>

    @AllowNull(false)
    @Column({
        type: DataType.ENUM(...Object.values(CorrectionKind))
    })
    declare kind: CorrectionKind

    @AllowNull(false)
    @Column({
        type: DataType.ENUM(...Object.values(CorrectionSource))
    })
    declare source: CorrectionSource

    @AllowNull(false)
    @Column({
        type: DataType.ENUM(...Object.values(TimeRecordType))
    })
    declare recordType: TimeRecordType

    @AllowNull(false)
    @Column({
        type: DataType.DATEONLY
    })
    declare localDate: string

    @AllowNull(false)
    @Column({
        type: DataType.STRING(40)
    })
    declare timeZone: string

    @Column({
        type: DataType.DATE
    })
    declare previousTime: CreationOptional<Date | null>

    @Column({
        type: DataType.DATE
    })
    declare requestedTime: CreationOptional<Date | null>

    @Column({
        type: DataType.DATE
    })
    declare appliedTime: CreationOptional<Date | null>

    @Column({
        type: DataType.DATE
    })
    declare requestedEndTime: CreationOptional<Date | null>

    @Column({
        type: DataType.DATE
    })
    declare appliedEndTime: CreationOptional<Date | null>

    @ForeignKey(() => CorrectionReason)
    @AllowNull(false)
    @Column({
        type: DataType.INTEGER
    })
    declare reasonId: number

    @BelongsTo(() => CorrectionReason, { foreignKey: 'reasonId', onDelete: 'RESTRICT', onUpdate: 'CASCADE' })
    declare reason?: NonAttribute<CorrectionReason>

    @Column({
        type: DataType.STRING(500)
    })
    declare note: CreationOptional<string | null>

    @AllowNull(false)
    @Column({
        type: DataType.ENUM(...Object.values(CorrectionStatus))
    })
    declare status: CorrectionStatus

    @ForeignKey(() => Owner)
    @Column({
        type: DataType.INTEGER
    })
    declare resolvedByOwnerId: CreationOptional<number | null>

    @BelongsTo(() => Owner, { foreignKey: 'resolvedByOwnerId', onDelete: 'RESTRICT', onUpdate: 'CASCADE' })
    declare resolvedByOwner?: NonAttribute<Owner>

    @Column({
        type: DataType.DATE
    })
    declare resolvedAt: CreationOptional<Date | null>

    @Column({
        type: DataType.TEXT
    })
    declare rejectionReason: CreationOptional<string | null>

    @Column({
        type: DataType.DATE
    })
    declare respondedAt: CreationOptional<Date | null>

    @Column({
        type: DataType.STRING(500)
    })
    declare responseComment: CreationOptional<string | null>

    declare createdAt: CreationOptional<Date>
    declare updatedAt: CreationOptional<Date>
}

export default Correction;
