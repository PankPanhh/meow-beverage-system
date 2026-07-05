import React from 'react';
import { useStocks } from '../hooks/useInventory';
import { Package, Search, Filter } from 'lucide-react';
import clsx from 'clsx';

export const StockList: React.FC = () => {
  const { data, isLoading } = useStocks({ page: 1, limit: 20 });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h2 className="text-xl font-bold text-slate-800">Current Stock</h2>
        <div className="flex gap-2 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search ingredient..." 
              className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
          <button className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium flex items-center gap-2 hover:bg-slate-50 transition-colors">
            <Filter className="w-4 h-4" />
            <span>Filter</span>
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-sm font-medium text-slate-500">
              <th className="px-6 py-4">Ingredient</th>
              <th className="px-6 py-4">SKU</th>
              <th className="px-6 py-4 text-right">On Hand</th>
              <th className="px-6 py-4 text-right">Reserved</th>
              <th className="px-6 py-4 text-right">Available</th>
              <th className="px-6 py-4 text-center">Status</th>
              <th className="px-6 py-4 text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="text-sm">
            {isLoading ? (
              <tr>
                <td colSpan={7} className="px-6 py-12 text-center text-slate-500">
                  Loading stock data...
                </td>
              </tr>
            ) : data?.data?.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-6 py-12 text-center text-slate-500 flex flex-col items-center">
                  <Package className="w-8 h-8 mb-2 opacity-50" />
                  No stock data available.
                </td>
              </tr>
            ) : (
              data?.data?.map((stock) => {
                const available = stock.quantity_on_hand - stock.reserved_quantity;
                let status = 'NORMAL';
                let statusColor = 'bg-emerald-100 text-emerald-700';
                
                if (available <= 0) {
                  status = 'OUT_OF_STOCK';
                  statusColor = 'bg-red-100 text-red-700';
                } else if (available <= stock.min_stock_level) {
                  status = 'LOW_STOCK';
                  statusColor = 'bg-amber-100 text-amber-700';
                }

                return (
                  <tr key={stock.id} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4 font-medium text-slate-800">
                      {stock.ingredient?.name || 'Unknown'}
                    </td>
                    <td className="px-6 py-4 text-slate-500">
                      {stock.ingredient?.sku || '-'}
                    </td>
                    <td className="px-6 py-4 text-right font-medium">
                      {stock.quantity_on_hand} {stock.ingredient?.ingredient_unit?.name}
                    </td>
                    <td className="px-6 py-4 text-right text-slate-500">
                      {stock.reserved_quantity} {stock.ingredient?.ingredient_unit?.name}
                    </td>
                    <td className="px-6 py-4 text-right font-bold text-slate-800">
                      {available} {stock.ingredient?.ingredient_unit?.name}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className={clsx("px-2.5 py-1 rounded-full text-xs font-semibold", statusColor)}>
                        {status.replace('_', ' ')}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <button className="text-emerald-600 hover:text-emerald-700 font-medium text-sm">
                        Details
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
