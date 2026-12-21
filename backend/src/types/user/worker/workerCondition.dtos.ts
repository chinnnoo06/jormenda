import { LactationModality, WorkerConditionType } from "../../enums/user/worker.enums"

export type TWorkerConditionDto = {
    type: WorkerConditionType
    modality?: LactationModality
    startDate: string
    endDate?: string
}

export type TEndWorkerConditionDto = {
    endDate: string
}
