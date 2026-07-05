import React from 'react';
import { Outlet, NavLink } from 'react-router-dom';
import { Package, ArrowRightLeft, Settings, History } from 'lucide-react';
import clsx from 'clsx';

export const InventoryLayout: React.FC = () => {
  const navItems = [
    { label: 'Dashboard', path: '/inventory', icon: Package, exact: true },
    { label: 'Stock List', path: '/inventory/stocks', icon: Package },
    { label: 'Transfers', path: '/inventory/transfers', icon: ArrowRightLeft },
    { label: 'Adjustments', path: '/inventory/adjustments', icon: Settings },
    { label: 'History', path: '/inventory/history', icon: History },
  ];

  return (
    <div className="flex flex-col h-full bg-slate-50">
      <div className="bg-white border-b border-slate-200 px-6 py-4">
        <h1 className="text-2xl font-bold text-slate-800">Inventory Management</h1>
        <p className="text-slate-500 text-sm mt-1">Manage stock, movements, and warehouses.</p>
        
        <nav className="flex space-x-6 mt-6">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.exact}
              className={({ isActive }) => clsx(
                "flex items-center space-x-2 pb-3 border-b-2 font-medium text-sm transition-colors",
                isActive 
                  ? "border-emerald-600 text-emerald-600" 
                  : "border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300"
              )}
            >
              <item.icon className="w-4 h-4" />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="flex-1 overflow-auto p-6">
        <Outlet />
      </div>
    </div>
  );
};
