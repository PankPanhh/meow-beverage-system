import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import AdminLayout from './layouts/AdminLayout';
import DashboardPage from './pages/dashboard/DashboardPage';
import OrdersPage from './pages/orders/OrdersPage';
import CustomersPage from './pages/customers/CustomersPage';
import ProductsPage from './pages/products/ProductsPage';
import { InventoryRoutes } from './features/inventory/routes';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AdminLayout />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<DashboardPage />} />
          <Route path="orders" element={<OrdersPage />} />
          <Route path="customers" element={<CustomersPage />} />
          <Route path="products" element={<ProductsPage />} />
          <Route path="inventory/*" element={<InventoryRoutes />} />
          {/* Placeholder routes for other nav items */}
          <Route path="*" element={<ComingSoon />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

function ComingSoon() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '60vh', flexDirection: 'column', gap: '12px' }}>
      <div style={{ fontSize: '48px' }}>🐾</div>
      <h2 style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '24px', fontWeight: 600, color: 'var(--color-text-primary)', margin: 0 }}>Coming soon</h2>
      <p style={{ fontSize: '14px', color: 'var(--color-text-secondary)', margin: 0 }}>This section is being built.</p>
    </div>
  );
}
