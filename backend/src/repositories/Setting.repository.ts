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

}
