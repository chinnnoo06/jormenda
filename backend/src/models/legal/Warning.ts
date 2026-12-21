import { Table, Column, Model, DataType, AllowNull, Default, Unique, ForeignKey, BelongsTo } from 'sequelize-typescript'
import type { InferAttributes, InferCreationAttributes, CreationOptional, NonAttribute } from "sequelize"
import Industry from '../catalog/Industry'
import { WarningCondition, WarningLevel, WarningSeverity } from '../../types/enums/legal/warning.enums'

@Table({
    tableName: 'Warning'
})

class Warning extends Model<InferAttributes<Warning>, InferCreationAttributes<Warning, {
    omit: 'industry'
}>> {
    @Column({
        primaryKey: true,
        autoIncrement: true,
        type: DataType.INTEGER
    })
    declare id: CreationOptional<number>

    // STRING y no ENUM: un aviso nuevo no requiere alterar el tipo en PostgreSQL
    @AllowNull(false)
    @Unique
    @Column({
        type: DataType.STRING(60)
    })
    declare key: string

    @AllowNull(false)
    @Column({
        type: DataType.ENUM(...Object.values(WarningLevel))
    })
    declare level: WarningLevel

    @ForeignKey(() => Industry)
    @Column({
        type: DataType.INTEGER
    })
    declare industryId: CreationOptional<number | null>

    @BelongsTo(() => Industry, { foreignKey: 'industryId', onDelete: 'RESTRICT', onUpdate: 'CASCADE' })
    declare industry?: NonAttribute<Industry>

    @Column({
        type: DataType.ENUM(...Object.values(WarningCondition))
    })
    declare condition: CreationOptional<WarningCondition | null>

    @AllowNull(false)
    @Column({
        type: DataType.ENUM(...Object.values(WarningSeverity))
    })
    declare severity: WarningSeverity

    // Plantillas con variables ({remaining}, {limit}…). null = esa cuenta no ve el aviso
    @Column({
        type: DataType.TEXT
    })
    declare workerTemplate: CreationOptional<string | null>

    @Column({
        type: DataType.TEXT
    })
    declare ownerTemplate: CreationOptional<string | null>

    // Qué vigila el aviso, sin variables ni cifras del año (catálogo de avisos legales del dueño)
    @Column({
        type: DataType.TEXT
    })
    declare description: CreationOptional<string | null>

    @Column({
        type: DataType.STRING(120)
    })
    declare legalSource: CreationOptional<string | null>

    @Column({
        type: DataType.INTEGER
    })
    declare thresholdMinutes: CreationOptional<number | null>

    @AllowNull(false)
    @Default(true)
    @Column({
        type: DataType.BOOLEAN
    })
    declare isActive: CreationOptional<boolean>
}

export default Warning;
