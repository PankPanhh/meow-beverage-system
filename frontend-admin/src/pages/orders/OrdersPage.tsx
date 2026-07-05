import { Search, Filter, Download, MoreHorizontal, Eye, CheckCircle, Clock, Loader2, Truck, XCircle } from 'lucide-react';

const ORDERS = [
  { id: '#2041', customer: 'Nguyễn Linh',   avatar: 'NL', items: 2, amount: '₫  90.000', status: 'delivered', payment: 'Momo',    date: '03/07/2026 10:32' },
  { id: '#2040', customer: 'Trần Minh Anh', avatar: 'TM', items: 1, amount: '₫  65.000', status: 'processing', payment: 'VNPay',   date: '03/07/2026 10:21' },
  { id: '#2039', customer: 'Phạm Thị Thu',  avatar: 'PT', items: 3, amount: '₫ 165.000', status: 'transit',   payment: 'COD',     date: '03/07/2026 10:08' },
  { id: '#2038', customer: 'Lê Hoàng Nam',  avatar: 'LH', items: 1, amount: '₫  40.000', status: 'pending',   payment: 'Momo',    date: '03/07/2026 09:55' },
  { id: '#2037', customer: 'Võ Thanh Hà',   avatar: 'VT', items: 2, amount: '₫ 130.000', status: 'delivered', payment: 'ZaloPay', date: '03/07/2026 09:40' },
  { id: '#2036', customer: 'Hoàng Yến Nhi', avatar: 'HY', items: 1, amount: '₫  55.000', status: 'cancelled', payment: 'VNPay',   date: '03/07/2026 09:22' },
  { id: '#2035', customer: 'Bùi Quốc Khánh',avatar: 'BQ', items: 4, amount: '₫ 220.000', status: 'delivered', payment: 'ZaloPay', date: '03/07/2026 09:10' },
  { id: '#2034', customer: 'Đỗ Minh Tuấn',  avatar: 'DM', items: 2, amount: '₫  90.000', status: 'processing', payment: 'Momo',   date: '03/07/2026 08:52' },
];

function StatusBadge({ status }: { status: string }) {
  const map: Record<string, { label: string; color: string; bg: string; Icon: typeof CheckCircle }> = {
    delivered:  { label: 'Delivered',   color: '#166534', bg: '#ECFDF3', Icon: CheckCircle },
    processing: { label: 'Processing',  color: '#1D4ED8', bg: '#EFF6FF', Icon: Loader2 },
    pending:    { label: 'Pending',     color: '#92400E', bg: '#FFFBEB', Icon: Clock },
    transit:    { label: 'In Transit',  color: '#92400E', bg: '#FFFBEB', Icon: Truck },
    cancelled:  { label: 'Cancelled',   color: '#991B1B', bg: '#FEF2F2', Icon: XCircle },
  };
  const cfg = map[status] ?? map.pending;
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', padding: '3px 8px', borderRadius: '9999px', fontSize: '12px', fontWeight: 500, background: cfg.bg, color: cfg.color }}>
      <cfg.Icon size={11} />{cfg.label}
    </span>
  );
}

export default function OrdersPage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', gap: '12px' }}>
          <div style={{ position: 'relative' }}>
            <Search size={15} color="#8E8A81" style={{ position: 'absolute', left: '11px', top: '50%', transform: 'translateY(-50%)' }} />
            <input className="input input-sm" style={{ paddingLeft: '34px', width: '240px' }} placeholder="Search orders..." />
          </div>
          <button className="btn btn-ghost btn-sm"><Filter size={14} /> Filter</button>
        </div>
        <button className="btn btn-ghost btn-sm"><Download size={14} /> Export</button>
      </div>

      {/* Status tabs */}
      <div style={{ display: 'flex', gap: '8px' }}>
        {[{ label: 'All Orders', count: 128 }, { label: 'Pending', count: 16 }, { label: 'Processing', count: 28 }, { label: 'In Transit', count: 8 }, { label: 'Delivered', count: 72 }, { label: 'Cancelled', count: 4 }].map(({ label, count }, i) => (
          <button key={label} className={`btn btn-sm ${i === 0 ? 'btn-primary' : 'btn-ghost'}`} style={{ height: '32px', gap: '6px' }}>
            {label}
            <span style={{ background: i === 0 ? 'rgba(255,255,255,0.25)' : '#ECEAE5', borderRadius: '9999px', padding: '1px 6px', fontSize: '11px', fontWeight: 600 }}>{count}</span>
          </button>
        ))}
      </div>

      {/* Table */}
      <div style={{ background: 'var(--color-surface-card)', border: '1px solid var(--color-border-default)', borderRadius: '16px', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: '#FAFAF8' }}>
              {['Order ID', 'Customer', 'Items', 'Amount', 'Payment', 'Status', 'Date', ''].map(h => (
                <th key={h} style={{ padding: '11px 16px', textAlign: 'left', fontSize: '12px', fontWeight: 600, color: '#66625B', borderBottom: '1px solid #ECEAE5', whiteSpace: 'nowrap' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {ORDERS.map(o => (
              <tr key={o.id}
                style={{ cursor: 'pointer', transition: 'background 150ms' }}
                onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = '#FAFAF8'}
                onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = 'transparent'}
              >
                <td style={{ padding: '13px 16px', borderBottom: '1px solid #ECEAE5', fontSize: '13px', fontWeight: 700, color: '#2D2A26', fontFamily: 'monospace' }}>{o.id}</td>
                <td style={{ padding: '13px 16px', borderBottom: '1px solid #ECEAE5' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: '#FEEEDD', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px', fontWeight: 700, color: '#A85625', flexShrink: 0 }}>{o.avatar}</div>
                    <span style={{ fontSize: '13px', color: '#2D2A26' }}>{o.customer}</span>
                  </div>
                </td>
                <td style={{ padding: '13px 16px', borderBottom: '1px solid #ECEAE5', fontSize: '13px', color: '#66625B' }}>{o.items} item{o.items > 1 ? 's' : ''}</td>
                <td style={{ padding: '13px 16px', borderBottom: '1px solid #ECEAE5', fontSize: '13px', fontWeight: 700, color: '#C97035' }}>{o.amount}</td>
                <td style={{ padding: '13px 16px', borderBottom: '1px solid #ECEAE5' }}><span className="badge badge-neutral">{o.payment}</span></td>
                <td style={{ padding: '13px 16px', borderBottom: '1px solid #ECEAE5' }}><StatusBadge status={o.status} /></td>
                <td style={{ padding: '13px 16px', borderBottom: '1px solid #ECEAE5', fontSize: '12px', color: '#8E8A81' }}>{o.date}</td>
                <td style={{ padding: '13px 16px', borderBottom: '1px solid #ECEAE5' }}>
                  <div style={{ display: 'flex', gap: '4px' }}>
                    <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#66625B', padding: '4px', borderRadius: '6px' }}
                      onMouseEnter={e => (e.currentTarget.style.background = '#F5F4F1')}
                      onMouseLeave={e => (e.currentTarget.style.background = 'none')}
                    ><Eye size={15} /></button>
                    <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#66625B', padding: '4px', borderRadius: '6px' }}
                      onMouseEnter={e => (e.currentTarget.style.background = '#F5F4F1')}
                      onMouseLeave={e => (e.currentTarget.style.background = 'none')}
                    ><MoreHorizontal size={15} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {/* Pagination */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 16px', borderTop: '1px solid #ECEAE5' }}>
          <span style={{ fontSize: '13px', color: '#66625B' }}>Showing 1–8 of 128 orders</span>
          <div style={{ display: 'flex', gap: '4px' }}>
            {['Prev', '1', '2', '3', '...', '16', 'Next'].map((p, i) => (
              <button key={i} className={`btn btn-sm ${p === '1' ? 'btn-primary' : 'btn-ghost'}`} style={{ height: '30px', padding: '0 10px', fontSize: '12px', minWidth: '32px' }}>{p}</button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
