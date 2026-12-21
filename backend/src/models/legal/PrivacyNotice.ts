import { Table, Column, Model, DataType, AllowNull } from 'sequelize-typescript'
import type { InferAttributes, InferCreationAttributes, CreationOptional } from "sequelize"
import { LegalAudience } from '../../types/enums/legal/legal.enums'

@Table({
    tableName: 'PrivacyNotice',
    indexes: [
        { unique: true, fields: ['audience', 'version'] },
        { fields: ['audience', 'publishedAt'] }
    ]
})

class PrivacyNotice extends Model<InferAttributes<PrivacyNotice>, InferCreationAttributes<PrivacyNotice>> {
    @Column({
        primaryKey: true,
        autoIncrement: true,
        type: DataType.INTEGER
    })
    declare id: CreationOptional<number>

    @AllowNull(false)
    @Column({
        type: DataType.ENUM(...Object.values(LegalAudience))
    })
    declare audience: LegalAudience

    @AllowNull(false)
    @Column({
        type: DataType.STRING(20)
    })
    declare version: string

    @AllowNull(false)
    @Column({
        type: DataType.TEXT
    })
    declare content: string

    @AllowNull(false)
    @Column({
        type: DataType.DATE
    })
    declare publishedAt: Date
}

export default PrivacyNotice;
