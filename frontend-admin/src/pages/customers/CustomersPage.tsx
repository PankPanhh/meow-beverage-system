import { Users, Search, Filter, Download, MoreHorizontal, Eye, Star } from 'lucide-react';

const CUSTOMERS = [
  { name: 'Nguyễn Linh',    avatar: 'NL', email: 'linh@gmail.com',   phone: '0901 234 567', orders: 24, spent: '₫ 1.820.000', tier: 'Gold',   joined: '01/01/2026' },
  { name: 'Trần Minh Anh',  avatar: 'TM', email: 'minhanh@mail.com', phone: '0912 345 678', orders: 18, spent: '₫ 1.260.000', tier: 'Silver', joined: '15/02/2026' },
  { name: 'Phạm Thị Thu',   avatar: 'PT', email: 'thu@email.com',    phone: '0923 456 789', orders: 12, spent: '₫  840.000', tier: 'Silver', joined: '10/03/2026' },
  { name: 'Lê Hoàng Nam',   avatar: 'LH', email: 'nam@gmail.com',    phone: '0934 567 890', orders:  9, spent: '₫  630.000', tier: 'Bronze', joined: '20/03/2026' },
  { name: 'Võ Thanh Hà',    avatar: 'VT', email: 'ha@mail.com',      phone: '0945 678 901', orders: 31, spent: '₫ 2.480.000', tier: 'Gold',   joined: '05/12/2025' },
  { name: 'Hoàng Yến Nhi',  avatar: 'HY', email: 'nhi@email.com',    phone: '0956 789 012', orders:  5, spent: '₫  275.000', tier: 'Bronze', joined: '01/06/2026' },
];

const TIER_COLORS: Record<string, { bg: string; color: string }> = {
  Gold:   { bg: '#FFFBEB', color: '#92400E' },
  Silver: { bg: '#F5F4F1', color: '#44403B' },
  Bronze: { bg: '#FFF8F3', color: '#A85625' },
};

export default function CustomersPage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', gap: '12px' }}>
          <div style={{ position: 'relative' }}>
            <Search size={15} color="#8E8A81" style={{ position: 'absolute', left: '11px', top: '50%', transform: 'translateY(-50%)' }} />
            <input className="input input-sm" style={{ paddingLeft: '34px', width: '240px' }} placeholder="Search customers..." />
          </div>
          <button className="btn btn-ghost btn-sm"><Filter size={14} /> Filter</button>
        </div>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button className="btn btn-ghost btn-sm"><Download size={14} /> Export</button>
          <button className="btn btn-primary btn-sm"><Users size={14} /> Add Customer</button>
        </div>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px' }}>
        {[
          { label: 'Total Customers', value: '1,284', color: '#E88B47' },
          { label: 'New This Month', value: '84', color: '#4A8E5E' },
          { label: 'Gold Members', value: '156', color: '#D97706' },
          { label: 'Avg. Order Value', value: '₫ 78K', color: '#2563EB' },
        ].map(({ label, value, color }) => (
          <div key={label} style={{ background: 'var(--color-surface-card)', border: '1px solid var(--color-border-default)', borderRadius: '12px', padding: '16px' }}>
            <p style={{ fontSize: '12px', color: 'var(--color-text-secondary)', margin: '0 0 4px' }}>{label}</p>
            <p style={{ fontSize: '22px', fontWeight: 700, color, margin: 0, fontFamily: "'DM Sans', sans-serif" }}>{value}</p>
          </div>
        ))}
      </div>

      <div style={{ background: 'var(--color-surface-card)', border: '1px solid var(--color-border-default)', borderRadius: '16px', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: '#FAFAF8' }}>
              {['Customer', 'Email', 'Phone', 'Orders', 'Total Spent', 'Tier', 'Joined', ''].map(h => (
                <th key={h} style={{ padding: '11px 16px', textAlign: 'left', fontSize: '12px', fontWeight: 600, color: '#66625B', borderBottom: '1px solid #ECEAE5', whiteSpace: 'nowrap' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {CUSTOMERS.map(c => {
              const tierStyle = TIER_COLORS[c.tier];
              return (
                <tr key={c.name}
                  style={{ cursor: 'pointer', transition: 'background 150ms' }}
                  onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = '#FAFAF8'}
                  onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = 'transparent'}
                >
                  <td style={{ padding: '13px 16px', borderBottom: '1px solid #ECEAE5' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: '#FEEEDD', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px', fontWeight: 700, color: '#A85625', flexShrink: 0 }}>{c.avatar}</div>
                      <span style={{ fontSize: '13px', fontWeight: 600, color: '#2D2A26' }}>{c.name}</span>
                    </div>
                  </td>
                  <td style={{ padding: '13px 16px', borderBottom: '1px solid #ECEAE5', fontSize: '13px', color: '#66625B' }}>{c.email}</td>
                  <td style={{ padding: '13px 16px', borderBottom: '1px solid #ECEAE5', fontSize: '13px', color: '#66625B' }}>{c.phone}</td>
                  <td style={{ padding: '13px 16px', borderBottom: '1px solid #ECEAE5', fontSize: '13px', fontWeight: 600, color: '#2D2A26' }}>{c.orders}</td>
                  <td style={{ padding: '13px 16px', borderBottom: '1px solid #ECEAE5', fontSize: '13px', fontWeight: 700, color: '#C97035' }}>{c.spent}</td>
                  <td style={{ padding: '13px 16px', borderBottom: '1px solid #ECEAE5' }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', padding: '3px 8px', borderRadius: '9999px', fontSize: '12px', fontWeight: 600, background: tierStyle.bg, color: tierStyle.color }}>
                      <Star size={10} fill={tierStyle.color} color={tierStyle.color} />{c.tier}
                    </span>
                  </td>
                  <td style={{ padding: '13px 16px', borderBottom: '1px solid #ECEAE5', fontSize: '12px', color: '#8E8A81' }}>{c.joined}</td>
                  <td style={{ padding: '13px 16px', borderBottom: '1px solid #ECEAE5' }}>
                    <div style={{ display: 'flex', gap: '4px' }}>
                      <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#66625B', padding: '4px', borderRadius: '6px' }} onMouseEnter={e => (e.currentTarget.style.background = '#F5F4F1')} onMouseLeave={e => (e.currentTarget.style.background = 'none')}><Eye size={15} /></button>
                      <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#66625B', padding: '4px', borderRadius: '6px' }} onMouseEnter={e => (e.currentTarget.style.background = '#F5F4F1')} onMouseLeave={e => (e.currentTarget.style.background = 'none')}><MoreHorizontal size={15} /></button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 16px', borderTop: '1px solid #ECEAE5' }}>
          <span style={{ fontSize: '13px', color: '#66625B' }}>Showing 1–6 of 1,284 customers</span>
          <div style={{ display: 'flex', gap: '4px' }}>
            {['Prev', '1', '2', '3', 'Next'].map((p, i) => (
              <button key={i} className={`btn btn-sm ${p === '1' ? 'btn-primary' : 'btn-ghost'}`} style={{ height: '30px', padding: '0 10px', fontSize: '12px', minWidth: '32px' }}>{p}</button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
