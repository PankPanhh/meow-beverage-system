import { apiClient } from './client';
import type { CreateTransferDto } from '../types';

export const transferApi = {
  create: async (data: CreateTransferDto) => {
    return apiClient.post('/inventory/transfers', data);
  },
  complete: async (id: string) => {
    return apiClient.patch(`/inventory/transfers/${id}/complete`);
  }
};
