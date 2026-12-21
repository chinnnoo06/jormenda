import { Table, Column, Model, DataType, AllowNull, ForeignKey, BelongsTo, Default } from 'sequelize-typescript'
import type { InferAttributes, InferCreationAttributes, CreationOptional, NonAttribute } from "sequelize"
import Worker from '../user/worker/Worker'
import Company from '../company/Company'
import WorkdayType from '../catalog/WorkdayType'
import { DailySummaryStatus } from '../../types/enums/workday/dailySummary.enums'

@Table({
    tableName: 'DailySummary',
    indexes: [
        { unique: true, fields: ['workerId', 'localDate'] },
        { fields: ['companyId', 'localDate'] }
    ]
})

class DailySummary extends Model<InferAttributes<DailySummary>, InferCreationAttributes<DailySummary, {
    omit: 'worker' | 'company' | 'workdayType'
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
        type: DataType.DATEONLY
    })
    declare localDate: string

    @AllowNull(false)
    @Column({
        type: DataType.INTEGER
    })
    declare workedMinutes: number

    @AllowNull(false)
    @Column({
        type: DataType.INTEGER
    })
    declare ordinaryMinutes: number

    @AllowNull(false)
    @Column({
        type: DataType.INTEGER
    })
    declare doubleOvertimeMinutes: number

    @AllowNull(false)
    @Column({
        type: DataType.INTEGER
    })
    declare tripleOvertimeMinutes: number

    @AllowNull(false)
    @Column({
        type: DataType.INTEGER
    })
    declare breakMinutes: number

    // Parte de breakMinutes que contó como trabajada (jornada continua); ya va dentro de workedMinutes
    @AllowNull(false)
    @Default(0)
    @Column({
        type: DataType.INTEGER
    })
    declare paidBreakMinutes: CreationOptional<number>

    @AllowNull(false)
    @Column({
        type: DataType.INTEGER
    })
    declare nightMinutes: number

    // Minutos desde las 22:00 (minorNightStartMinute): aviso de menores en semanas cerradas
    @AllowNull(false)
    @Default(0)
    @Column({
        type: DataType.INTEGER
    })
    declare lateNightMinutes: CreationOptional<number>

    @ForeignKey(() => WorkdayType)
    @AllowNull(false)
    @Column({
        type: DataType.INTEGER
    })
    declare workdayTypeId: number

    @BelongsTo(() => WorkdayType, {
        foreignKey: 'workdayTypeId',
        onDelete: 'RESTRICT',
        onUpdate: 'CASCADE'
    })
    declare workdayType?: NonAttribute<WorkdayType>

    @AllowNull(false)
    @Column({
        type: DataType.INTEGER
    })
    declare maxDailyMinutes: number

    @AllowNull(false)
    @Default(false)
    @Column({
        type: DataType.BOOLEAN
    })
    declare isRestDayWorked: CreationOptional<boolean>

    @AllowNull(false)
    @Default(DailySummaryStatus.CALCULATED)
    @Column({
        type: DataType.ENUM(...Object.values(DailySummaryStatus))
    })
    declare status: CreationOptional<DailySummaryStatus>
}

export default DailySummary;
