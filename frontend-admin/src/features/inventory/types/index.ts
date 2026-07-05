export type AdjustmentType = 'INCREASE' | 'DECREASE';
export type TransferStatus = 'DRAFT' | 'IN_TRANSIT' | 'COMPLETED' | 'CANCELLED';
export type MovementType = 'IMPORT' | 'EXPORT' | 'TRANSFER_IN' | 'TRANSFER_OUT' | 'ADJUST_INCREASE' | 'ADJUST_DECREASE' | 'ORDER_CONSUME' | 'RETURN' | 'EXPIRED';

export interface CreateAdjustmentDto {
  ingredientId: string;
  warehouseId: string;
  adjustmentType: AdjustmentType;
  quantity: number;
  reason: string;
  attachmentUrl?: string;
}

export interface TransferItemDto {
  ingredientId: string;
  batchId?: string;
  quantity: number;
}

export interface CreateTransferDto {
  fromWarehouseId: string;
  toWarehouseId: string;
  items: TransferItemDto[];
  note?: string;
}

export interface StockItem {
  id: string;
  ingredient_id: string;
  warehouse_id: string;
  quantity_on_hand: number;
  reserved_quantity: number;
  min_stock_level: number;
  max_stock_level: number;
  ingredient?: {
    id: string;
    name: string;
    sku: string;
    ingredient_unit?: {
      name: string;
    }
  };
}

export interface PaginatedResponse<T> {
  success: boolean;
  data: T[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  }
}
