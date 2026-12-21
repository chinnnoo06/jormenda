import { LactationModality, WorkerConditionType } from "../../enums/user/worker.enums"

export type TWorkerConditionQuery = {
    type: WorkerConditionType
    modality: LactationModality | null
    startDate: string
    endDate: string | null
}
