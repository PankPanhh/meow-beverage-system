import { apiClient } from './client';
import type { CreateAdjustmentDto } from '../types';

export const adjustmentApi = {
  create: async (data: CreateAdjustmentDto) => {
    return apiClient.post('/inventory/adjustments', data);
  },
};
