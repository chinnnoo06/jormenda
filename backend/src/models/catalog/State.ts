import { Table, Column, Model, DataType, AllowNull, Unique, HasMany, IsIn } from 'sequelize-typescript'
import type { InferAttributes, InferCreationAttributes, CreationOptional, NonAttribute } from "sequelize"
import Company from '../company/Company'
import { MexicoTimeZone } from '../../types/enums/company/company.enums'

@Table({
    tableName: 'State'
})

class State extends Model<InferAttributes<State>, InferCreationAttributes<State, {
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
        type: DataType.STRING(40)
    })
    declare name: string

    @AllowNull(false)
    @Unique
    @Column({
        type: DataType.STRING(5)
    })
    declare code: string

    @AllowNull(false)
    @IsIn([Object.values(MexicoTimeZone)])
    @Column({
        type: DataType.STRING(40)
    })
    declare defaultTimeZone: MexicoTimeZone

    @HasMany(() => Company, { foreignKey: 'stateId' })
    declare companies?: NonAttribute<Company[]>
}

export default State;
