import React from 'react';
import { PackageOpen, AlertTriangle, ArrowRightLeft, TrendingUp } from 'lucide-react';

const StatCard = ({ title, value, icon: Icon, trend, color }: any) => (
  <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
    <div>
      <p className="text-sm font-medium text-slate-500">{title}</p>
      <h3 className="text-2xl font-bold text-slate-800 mt-2">{value}</h3>
      {trend && (
        <p className="text-xs font-medium text-emerald-600 mt-2">
          {trend}
        </p>
      )}
    </div>
    <div className={`p-4 rounded-full ${color}`}>
      <Icon className="w-6 h-6 text-white" />
    </div>
  </div>
);

export const InventoryDashboard: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Value" 
          value="$124,500" 
          icon={TrendingUp} 
          trend="+5.2% from last month"
          color="bg-blue-500"
        />
        <StatCard 
          title="Low Stock Items" 
          value="12" 
          icon={AlertTriangle} 
          trend="Needs attention"
          color="bg-amber-500"
        />
        <StatCard 
          title="Pending Transfers" 
          value="3" 
          icon={ArrowRightLeft} 
          color="bg-indigo-500"
        />
        <StatCard 
          title="Total Ingredients" 
          value="156" 
          icon={PackageOpen} 
          color="bg-emerald-500"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chart placeholder */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 shadow-sm p-6">
          <h3 className="text-lg font-bold text-slate-800 mb-4">Stock Value Trend</h3>
          <div className="h-64 flex items-center justify-center bg-slate-50 rounded border border-dashed border-slate-200">
             <span className="text-slate-400">Recharts Line Chart Area</span>
          </div>
        </div>

        {/* Action / Alerts */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
          <h3 className="text-lg font-bold text-slate-800 mb-4">Quick Actions</h3>
          <div className="space-y-3">
            <button className="w-full text-left px-4 py-3 rounded-lg border border-slate-200 hover:border-emerald-500 hover:bg-emerald-50 transition-colors">
              <span className="block font-medium text-slate-800">New Adjustment</span>
              <span className="text-sm text-slate-500">Record waste or discrepancies</span>
            </button>
            <button className="w-full text-left px-4 py-3 rounded-lg border border-slate-200 hover:border-blue-500 hover:bg-blue-50 transition-colors">
              <span className="block font-medium text-slate-800">New Transfer</span>
              <span className="text-sm text-slate-500">Move stock between warehouses</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
