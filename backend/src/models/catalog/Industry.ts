import { Table, Column, Model, DataType, AllowNull, Default, Unique, HasMany } from 'sequelize-typescript'
import type { InferAttributes, InferCreationAttributes, CreationOptional, NonAttribute } from "sequelize"
import Company from '../company/Company'

@Table({
    tableName: 'Industry'
})

class Industry extends Model<InferAttributes<Industry>, InferCreationAttributes<Industry, {
    omit: 'companies'
}>> {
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
    @Default(true)
    @Column({
        type: DataType.BOOLEAN
    })
    declare isActive: CreationOptional<boolean>

    // Trabajos especiales del Título Sexto de la LFT: exentos del registro electrónico (disposición Quinta de la STPS)
    @AllowNull(false)
    @Default(false)
    @Column({
        type: DataType.BOOLEAN
    })
    declare isRecordExempt: CreationOptional<boolean>

    @HasMany(() => Company, { foreignKey: 'industryId' })
    declare companies?: NonAttribute<Company[]>
}

export default Industry;