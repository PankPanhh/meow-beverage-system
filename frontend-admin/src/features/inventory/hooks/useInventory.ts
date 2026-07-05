import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { stockApi } from '../api/stock.api';
import { adjustmentApi } from '../api/adjustment.api';
import { transferApi } from '../api/transfer.api';
import type { CreateAdjustmentDto, CreateTransferDto } from '../types';

export const INVENTORY_QUERY_KEYS = {
  all: ['inventory'] as const,
  stocks: () => [...INVENTORY_QUERY_KEYS.all, 'stocks'] as const,
  stockList: (params: any) => [...INVENTORY_QUERY_KEYS.stocks(), params] as const,
};

export const useStocks = (params: any) => {
  return useQuery({
    queryKey: INVENTORY_QUERY_KEYS.stockList(params),
    queryFn: () => stockApi.getAll(params),
  });
};

export const useCreateAdjustment = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: CreateAdjustmentDto) => adjustmentApi.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: INVENTORY_QUERY_KEYS.stocks() });
    },
  });
};

export const useCreateTransfer = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: CreateTransferDto) => transferApi.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: INVENTORY_QUERY_KEYS.stocks() });
    },
  });
};
