export declare enum SettlementFrequency {
    DAILY = "DAILY",
    WEEKLY = "WEEKLY",
    MONTHLY = "MONTHLY"
}
export declare class GenerateSettlementBatchDto {
    frequency: SettlementFrequency;
    periodStart: string;
    periodEnd: string;
}
