export class Maintenance {

    constructor(
        public readonly id: string,
        public readonly equipmentId: string,
        public readonly type: MaintenanceType,
        public readonly scheduleAt: Date,
        public readonly performedAt: Date,
        public readonly technician: string,
        public readonly status: MaintenanceStatus,
        public readonly notes?: string | null,
        public readonly cost?: number
    ) { }

}

export type MaintenanceStatus =
    "Active" |
    "Inactive" |
    "InProgress" |
    "Finished";

export type MaintenanceType =
    "Inspection" |
    "Preventive" |
    "Corrective" |
    "Predictive" |
    "Proactive" |
    "Reactive" |
    "Scheduled" |
    "Automated";