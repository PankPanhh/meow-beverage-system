import { Search, Filter, Plus, Edit2, Trash2, MoreHorizontal } from 'lucide-react';

const PRODUCTS = [
  { name: 'Cà phê sữa đá',     sku: 'CFSD-001', category: 'Coffee',   price: '₫ 45.000', stock: 99, sold: 184, status: 'active',      color: '#FCDCBB' },
  { name: 'Matcha Latte',       sku: 'MTL-002',  category: 'Matcha',   price: '₫ 65.000', stock: 42, sold: 132, status: 'active',      color: '#C4DCCA' },
  { name: 'Trà đào cam sả',     sku: 'TDCS-003', category: 'Tea',      price: '₫ 55.000', stock: 78, sold: 119, status: 'active',      color: '#F9C490' },
  { name: 'Caramel Macchiato',  sku: 'CMC-004',  category: 'Coffee',   price: '₫ 65.000', stock:  8, sold:  97, status: 'low_stock',   color: '#FEEEDD' },
  { name: 'Cold Brew',          sku: 'CBW-005',  category: 'Coffee',   price: '₫ 55.000', stock: 55, sold:  88, status: 'active',      color: '#E2EEE4' },
  { name: 'Yakult Dâu',         sku: 'YKD-006',  category: 'Juice',    price: '₫ 40.000', stock:  0, sold:  76, status: 'out_of_stock', color: '#FEF2F2' },
];

const STATUS_STYLE: Record<string, { label: string; bg: string; color: string }> = {
  active:        { label: 'Active',       bg: '#ECFDF3', color: '#166534' },
  low_stock:     { label: 'Low Stock',    bg: '#FFFBEB', color: '#92400E' },
  out_of_stock:  { label: 'Out of Stock', bg: '#FEF2F2', color: '#991B1B' },
};

export default function ProductsPage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', gap: '12px' }}>
          <div style={{ position: 'relative' }}>
            <Search size={15} color="#8E8A81" style={{ position: 'absolute', left: '11px', top: '50%', transform: 'translateY(-50%)' }} />
            <input className="input input-sm" style={{ paddingLeft: '34px', width: '240px' }} placeholder="Search products..." />
          </div>
          <button className="btn btn-ghost btn-sm"><Filter size={14} /> Filter</button>
        </div>
        <button className="btn btn-primary btn-sm"><Plus size={14} /> Add Product</button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
        {PRODUCTS.map(p => {
          const s = STATUS_STYLE[p.status];
          return (
            <div key={p.sku}
              style={{ background: 'var(--color-surface-card)', border: '1px solid var(--color-border-default)', borderRadius: '16px', overflow: 'hidden', transition: 'box-shadow 200ms, transform 200ms' }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.boxShadow = '0 8px 24px rgba(26,24,21,0.09)'; (e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.boxShadow = 'none'; (e.currentTarget as HTMLElement).style.transform = 'translateY(0)'; }}
            >
              {/* Image area */}
              <div style={{ height: '100px', background: p.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '32px' }}>☕</div>
              <div style={{ padding: '16px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                  <div>
                    <p style={{ fontSize: '14px', fontWeight: 600, color: 'var(--color-text-primary)', margin: '0 0 2px', fontFamily: "'DM Sans', sans-serif" }}>{p.name}</p>
                    <p style={{ fontSize: '11px', color: 'var(--color-text-placeholder)', margin: 0, fontFamily: 'monospace' }}>{p.sku}</p>
                  </div>
                  <span style={{ fontSize: '12px', fontWeight: 500, padding: '2px 8px', borderRadius: '9999px', background: s.bg, color: s.color }}>{s.label}</span>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '8px', marginBottom: '12px' }}>
                  {[['Price', p.price, '#C97035'], ['Stock', String(p.stock), p.stock === 0 ? '#DC2626' : p.stock < 10 ? '#D97706' : 'var(--color-text-primary)'], ['Sold', String(p.sold), 'var(--color-text-secondary)']].map(([label, val, color]) => (
                    <div key={label}>
                      <p style={{ fontSize: '11px', color: 'var(--color-text-placeholder)', margin: '0 0 1px' }}>{label}</p>
                      <p style={{ fontSize: '13px', fontWeight: 700, color, margin: 0 }}>{val}</p>
                    </div>
                  ))}
                </div>
                <div style={{ display: 'flex', gap: '6px' }}>
                  <button className="btn btn-outline btn-sm" style={{ flex: 1, height: '32px', fontSize: '12px' }}><Edit2 size={13} /> Edit</button>
                  <button style={{ width: '32px', height: '32px', border: '1.5px solid #ECEAE5', borderRadius: '8px', background: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#66625B', transition: 'all 150ms' }}
                    onMouseEnter={e => { (e.currentTarget.style.borderColor = '#DC2626'); (e.currentTarget.style.color = '#DC2626'); }}
                    onMouseLeave={e => { (e.currentTarget.style.borderColor = '#ECEAE5'); (e.currentTarget.style.color = '#66625B'); }}
                  ><Trash2 size={13} /></button>
                  <button style={{ width: '32px', height: '32px', border: '1.5px solid #ECEAE5', borderRadius: '8px', background: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#66625B', transition: 'all 150ms' }}
                    onMouseEnter={e => { (e.currentTarget.style.background = '#F5F4F1'); }}
                    onMouseLeave={e => { (e.currentTarget.style.background = 'none'); }}
                  ><MoreHorizontal size={13} /></button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
