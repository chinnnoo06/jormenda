import Setting from "../models/Setting"
import { SettingKey } from "../types/enums/setting.enums"

export class SettingRepository {

    static async getValue(key: SettingKey) {
        const setting = await Setting.findOne({
            where: { key },
            attributes: ['value']
        })

        if (!setting) throw new Error(`Falta la configuración "${key}" en la tabla Setting`)

        return setting.value
    }

    static async getValues<K extends SettingKey>(keys: K[]): Promise<Record<K, number>> {
        const settings = await Setting.findAll({
            where: { key: keys },
            attributes: ['key', 'value']
        })

        const values = {} as Record<K, number>

        for (const key of keys) {
            const setting = settings.find(item => item.key === key)
            if (!setting) throw new Error(`Falta la configuración "${key}" en la tabla Setting`)
            values[key] = setting.value
        }

        return values
    }

}
