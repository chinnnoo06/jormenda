import { Table, Column, Model, DataType, AllowNull, Unique, Default, ForeignKey, BelongsTo } from 'sequelize-typescript'
import type { InferAttributes, InferCreationAttributes, CreationOptional, NonAttribute } from "sequelize"
import Industry from './catalog/Industry'

// Quien pide ver la demo en video desde el formulario de la landing. El enlace del correo lleva un token que no vence:
// sirve para tener su correo real, no para proteger el video. Una fila por correo: pedirla otra vez actualiza sus datos y
// reemplaza el token (el enlace anterior deja de servir).
@Table({
    tableName: 'DemoRequest'
})

class DemoRequest extends Model<InferAttributes<DemoRequest>, InferCreationAttributes<DemoRequest, {
    omit: 'industry'
}>> {
    @Column({
        primaryKey: true,
        autoIncrement: true,
        type: DataType.INTEGER
    })
    declare id: CreationOptional<number>

    @AllowNull(false)
    @Column({
        type: DataType.STRING(120)
    })
    declare fullName: string

    @AllowNull(false)
    @Unique
    @Column({
        type: DataType.STRING(160)
    })
    declare email: string

    @AllowNull(false)
    @Column({
        type: DataType.STRING(20)
    })
    declare phone: string

    @AllowNull(false)
    @Column({
        type: DataType.STRING(120)
    })
    declare companyName: string

    @AllowNull(false)
    @Column({
        type: DataType.INTEGER
    })
    declare workersCount: number

    @ForeignKey(() => Industry)
    @AllowNull(false)
    @Column({
        type: DataType.INTEGER
    })
    declare industryId: number

    @BelongsTo(() => Industry, {
        foreignKey: 'industryId',
        onDelete: 'RESTRICT',
        onUpdate: 'CASCADE'
    })
    declare industry?: NonAttribute<Industry>

    // El aviso de contacto (`/aviso-de-privacidad#contacto`) es texto fijo, sin versión; se actualiza si la pide otra vez
    @AllowNull(false)
    @Column({
        type: DataType.DATE
    })
    declare privacyAcceptedAt: Date

    @AllowNull(false)
    @Unique
    @Column({
        type: DataType.STRING(64)
    })
    declare tokenHash: string

    // La primera vez que abrió el video
    @AllowNull(true)
    @Column({
        type: DataType.DATE
    })
    declare viewedAt: CreationOptional<Date | null>

    // Cuántas veces abrió el enlace: quien la ve varias veces es el más interesado
    @AllowNull(false)
    @Default(0)
    @Column({
        type: DataType.INTEGER
    })
    declare viewCount: CreationOptional<number>

    declare createdAt: CreationOptional<Date>
    declare updatedAt: CreationOptional<Date>
}

export default DemoRequest;
