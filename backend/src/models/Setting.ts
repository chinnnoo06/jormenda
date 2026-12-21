import { Table, Column, Model, DataType, AllowNull, Unique } from 'sequelize-typescript'
import type { InferAttributes, InferCreationAttributes, CreationOptional } from "sequelize"
import { SettingKey } from '../types/enums/setting.enums'

@Table({
    tableName: 'Setting'
})

class Setting extends Model<InferAttributes<Setting>, InferCreationAttributes<Setting>> {
    @Column({
        primaryKey: true,
        autoIncrement: true,
        type: DataType.INTEGER
    })
    declare id: CreationOptional<number>

    // STRING y no ENUM: agregar una llave nueva no requiere alterar el tipo en PostgreSQL
    @AllowNull(false)
    @Unique
    @Column({
        type: DataType.STRING(60)
    })
    declare key: SettingKey

    @AllowNull(false)
    @Column({
        type: DataType.INTEGER
    })
    declare value: number

    @AllowNull(false)
    @Column({
        type: DataType.STRING(255)
    })
    declare description: string
}

export default Setting;
