import { create } from 'zustand';

interface InventoryState {
  selectedWarehouseId: string | null;
  setSelectedWarehouseId: (id: string | null) => void;
  isAdjustmentWizardOpen: boolean;
  setAdjustmentWizardOpen: (open: boolean) => void;
  isTransferWizardOpen: boolean;
  setTransferWizardOpen: (open: boolean) => void;
}

export const useInventoryStore = create<InventoryState>((set) => ({
  selectedWarehouseId: null,
  setSelectedWarehouseId: (id) => set({ selectedWarehouseId: id }),
  isAdjustmentWizardOpen: false,
  setAdjustmentWizardOpen: (open) => set({ isAdjustmentWizardOpen: open }),
  isTransferWizardOpen: false,
  setTransferWizardOpen: (open) => set({ isTransferWizardOpen: open }),
}));
