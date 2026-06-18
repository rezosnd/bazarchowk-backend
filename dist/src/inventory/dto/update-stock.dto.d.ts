export declare enum InventoryLogType {
    RESTOCK = "RESTOCK",
    SALE = "SALE",
    RETURN = "RETURN",
    ADJUSTMENT = "ADJUSTMENT",
    DAMAGED = "DAMAGED"
}
export declare class UpdateStockDto {
    delta: number;
    type: InventoryLogType;
    reason?: string;
    referenceId?: string;
}
