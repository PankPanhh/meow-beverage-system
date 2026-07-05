import { apiClient } from './client';
import type { PaginatedResponse, StockItem } from '../types';

interface GetStocksParams {
  page?: number;
  limit?: number;
  warehouseId?: string;
  categoryId?: string;
  stockLevel?: string;
}

export const stockApi = {
  getAll: async (params?: GetStocksParams): Promise<PaginatedResponse<StockItem>> => {
    return apiClient.get('/inventory/stocks', { params });
  },
  getOne: async (ingredientId: string, warehouseId: string): Promise<{ success: boolean; data: StockItem }> => {
    return apiClient.get(`/inventory/stocks/${ingredientId}/${warehouseId}`);
  }
};
