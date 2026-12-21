import { Table, Column, Model, DataType, AllowNull, ForeignKey, BelongsTo, Default } from 'sequelize-typescript'
import type { InferAttributes, InferCreationAttributes, CreationOptional, NonAttribute } from "sequelize"
import Worker from '../user/worker/Worker'
import Company from '../company/Company'
import { TimeRecordOrigin, TimeRecordStatus, TimeRecordType } from '../../types/enums/workday/timeRecord.enums'
import { MexicoTimeZone } from '../../types/enums/company/company.enums'

@Table({
    tableName: 'TimeRecord',
    indexes: [
        { fields: ['workerId', 'localDate'] },
        { fields: ['companyId', 'localDate'] }
    ]
})

class TimeRecord extends Model<InferAttributes<TimeRecord>, InferCreationAttributes<TimeRecord, {
    omit: 'worker' | 'company'
}>> {
    // UUID que genera el cliente: lo reusa en cada reintento, así la marca no se duplica
    // (mismo id = la misma marca → 200 sin insertar otra)
    @Column({
        primaryKey: true,
        type: DataType.UUID
    })
    declare id: string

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
        type: DataType.ENUM(...Object.values(TimeRecordType))
    })
    declare type: TimeRecordType

    @AllowNull(false)
    @Column({
        type: DataType.DATE
    })
    declare serverTime: Date

    @AllowNull(false)
    @Column({
        type: DataType.DATE
    })
    declare deviceTime: Date

    @AllowNull(true)
    @Column({
        type: DataType.DATE
    })
    declare correctedTime: CreationOptional<Date | null>

    // Zona y fecha local de la ENTRADA de su jornada (todas las marcas de una jornada las comparten,
    // aunque crucen la medianoche o la empresa cambie de zona a media jornada). Se calculan al insertar
    @AllowNull(false)
    @Column({
        type: DataType.STRING(40)
    })
    declare timeZone: MexicoTimeZone

    @AllowNull(false)
    @Column({
        type: DataType.DATEONLY
    })
    declare localDate: string

    @AllowNull(false)
    @Default(TimeRecordOrigin.NORMAL)
    @Column({
        type: DataType.ENUM(...Object.values(TimeRecordOrigin))
    })
    declare origin: CreationOptional<TimeRecordOrigin>

    @AllowNull(false)
    @Default(TimeRecordStatus.OK)
    @Column({
        type: DataType.ENUM(...Object.values(TimeRecordStatus))
    })
    declare status: CreationOptional<TimeRecordStatus>

    // Jornada anulada por una corrección (void_workday): la marca se conserva, pero no cuenta para nada
    @AllowNull(true)
    @Column({
        type: DataType.DATE
    })
    declare voidedAt: CreationOptional<Date | null>

    declare createdAt: CreationOptional<Date>
}

export default TimeRecord;
