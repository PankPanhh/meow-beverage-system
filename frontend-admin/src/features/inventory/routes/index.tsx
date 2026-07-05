
import { Routes, Route } from 'react-router-dom';
import { InventoryLayout } from '../components/InventoryLayout';
import { InventoryDashboard } from '../pages/InventoryDashboard';
import { StockList } from '../pages/StockList';

// Placeholders for other pages
const Transfers = () => <div className="p-6">Transfers Module (Coming Soon)</div>;
const Adjustments = () => <div className="p-6">Adjustments Module (Coming Soon)</div>;
const History = () => <div className="p-6">Movement History (Coming Soon)</div>;

export const InventoryRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<InventoryLayout />}>
        <Route index element={<InventoryDashboard />} />
        <Route path="stocks" element={<StockList />} />
        <Route path="transfers" element={<Transfers />} />
        <Route path="adjustments" element={<Adjustments />} />
        <Route path="history" element={<History />} />
      </Route>
    </Routes>
  );
};
