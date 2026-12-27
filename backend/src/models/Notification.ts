import { Table, Column, Model, DataType, AllowNull, Default, ForeignKey, BelongsTo, Unique } from 'sequelize-typescript'
import type { InferAttributes, InferCreationAttributes, CreationOptional, NonAttribute } from "sequelize"
import Company from './company/Company'
import Worker from './user/worker/Worker'
import Correction from './workday/Correction'
import { NotificationEmailStatus, NotificationRecipient, NotificationType } from '../types/enums/notification.enums'

@Table({
    tableName: 'Notification',
    updatedAt: false,
    indexes: [
        { fields: ['recipientType', 'recipientId', 'createdAt'] },
        { fields: ['recipientType', 'recipientId', 'eventKey'], unique: true },
        // Solo las que el job de correos tiene por mandar
        { fields: ['createdAt'], where: { emailStatus: NotificationEmailStatus.PENDING } }
    ]
})

class Notification extends Model<InferAttributes<Notification>, InferCreationAttributes<Notification, {
    omit: 'company' | 'worker' | 'correction'
}>> {
    @Column({
        primaryKey: true,
        autoIncrement: true,
        type: DataType.INTEGER
    })
    declare id: CreationOptional<number>

    @AllowNull(false)
    @Unique
    @Default(DataType.UUIDV4)
    @Column({
        type: DataType.UUID
    })
    declare publicId: CreationOptional<string>

    @AllowNull(false)
    @Column({
        type: DataType.ENUM(...Object.values(NotificationRecipient))
    })
    declare recipientType: NotificationRecipient

    // Sin llave foránea: dos tablas de cuentas (Owner, Worker), igual que el autor de la bitácora
    @AllowNull(false)
    @Column({
        type: DataType.INTEGER
    })
    declare recipientId: number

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

    @ForeignKey(() => Worker)
    @Column({
        type: DataType.INTEGER
    })
    declare workerId: CreationOptional<number | null>

    @BelongsTo(() => Worker, {
        foreignKey: 'workerId',
        onDelete: 'RESTRICT',
        onUpdate: 'CASCADE'
    })
    declare worker?: NonAttribute<Worker>

    @ForeignKey(() => Correction)
    @Column({
        type: DataType.INTEGER
    })
    declare correctionId: CreationOptional<number | null>

    @BelongsTo(() => Correction, {
        foreignKey: 'correctionId',
        onDelete: 'RESTRICT',
        onUpdate: 'CASCADE'
    })
    declare correction?: NonAttribute<Correction>

    // STRING para agregar tipos sin alterar la tabla
    @AllowNull(false)
    @Column({
        type: DataType.STRING(60)
    })
    declare type: NotificationType

    // Datos para armar el texto en el frontend (fechas, nombres…)
    @AllowNull(false)
    @Default({})
    @Column({
        type: DataType.JSONB
    })
    declare data: CreationOptional<Record<string, string | number | null>>

    // Identifica el evento para no notificarlo dos veces al mismo destinatario
    @Column({
        type: DataType.STRING(120)
    })
    declare eventKey: CreationOptional<string | null>

    @Column({
        type: DataType.DATE
    })
    declare readAt: CreationOptional<Date | null>

    @AllowNull(false)
    @Default(NotificationEmailStatus.NONE)
    @Column({
        type: DataType.ENUM(...Object.values(NotificationEmailStatus))
    })
    declare emailStatus: CreationOptional<NotificationEmailStatus>

    @AllowNull(false)
    @Default(0)
    @Column({
        type: DataType.INTEGER
    })
    declare emailAttempts: CreationOptional<number>

    declare createdAt: CreationOptional<Date>
}

export default Notification;
