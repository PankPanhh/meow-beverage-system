import {
  TrendingUp, TrendingDown, ShoppingBag, Users,
  DollarSign, Package, ArrowRight, CheckCircle,
  Clock, Loader2, Truck, XCircle, MoreHorizontal,
  Star, Coffee, RefreshCw,
} from 'lucide-react';

// ─── Tiny Sparkline SVG ─────────────────────────────────
function Sparkline({ data, color }: { data: number[]; color: string }) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const w = 80, h = 32;
  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * w;
    const y = h - ((v - min) / range) * (h - 4) - 2;
    return `${x},${y}`;
  });
  const path = `M ${pts.join(' L ')}`;
  const areaPath = `M 0,${h} L ${pts.join(' L ')} L ${w},${h} Z`;

  return (
    <svg width={w} height={h} style={{ overflow: 'visible' }}>
      <defs>
        <linearGradient id={`sg-${color.replace('#', '')}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.15" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={areaPath} fill={`url(#sg-${color.replace('#', '')})`} />
      <path d={path} stroke={color} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {/* Last dot */}
      <circle
        cx={w} cy={h - ((data[data.length - 1] - min) / range) * (h - 4) - 2}
        r="3" fill={color} stroke="white" strokeWidth="1.5"
      />
    </svg>
  );
}

// ─── Bar Chart SVG ─────────────────────────────────────
function BarChart({ data, labels }: { data: number[]; labels: string[] }) {
  const max = Math.max(...data);
  const h = 140, barW = 28, gap = 16;
  const total = data.length * barW + (data.length - 1) * gap;

  return (
    <svg width="100%" viewBox={`0 0 ${total + 20} ${h + 24}`} style={{ overflow: 'visible' }}>
      {data.map((val, i) => {
        const barH = Math.round((val / max) * (h - 16));
        const x = i * (barW + gap) + 10;
        const isMax = val === max;
        return (
          <g key={i}>
            {/* Bg bar */}
            <rect x={x} y={0} width={barW} height={h - 16} rx="8" fill="#F5F4F1" />
            {/* Value bar */}
            <rect
              x={x} y={h - 16 - barH}
              width={barW} height={barH}
              rx="8"
              fill={isMax ? '#E88B47' : '#FCDCBB'}
            />
            {/* Label */}
            <text x={x + barW / 2} y={h + 12} textAnchor="middle" fontSize="10" fill="#8E8A81" fontFamily="Inter, sans-serif">
              {labels[i]}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

// ─── Donut Chart SVG ───────────────────────────────────
function DonutChart({ segments }: { segments: { value: number; color: string; label: string }[] }) {
  const total = segments.reduce((s, seg) => s + seg.value, 0);
  const r = 52, cx = 64, cy = 64, strokeW = 18;
  const circ = 2 * Math.PI * r;
  let offset = -0.25 * circ;

  return (
    <svg width="128" height="128">
      {segments.map((seg, i) => {
        const dash = (seg.value / total) * circ;
        const el = (
          <circle
            key={i}
            cx={cx} cy={cy} r={r}
            fill="none"
            stroke={seg.color}
            strokeWidth={strokeW}
            strokeDasharray={`${dash - 2} ${circ - dash + 2}`}
            strokeDashoffset={-offset}
            strokeLinecap="round"
            style={{ transition: 'stroke-dasharray 0.4s ease' }}
          />
        );
        offset += dash;
        return el;
      })}
      <text x={cx} y={cy - 6} textAnchor="middle" fontSize="18" fontWeight="700" fill="#2D2A26" fontFamily="DM Sans, sans-serif">
        {total}
      </text>
      <text x={cx} y={cy + 12} textAnchor="middle" fontSize="9" fill="#8E8A81" fontFamily="Inter, sans-serif">
        ORDERS
      </text>
    </svg>
  );
}

// ─── KPI Card ──────────────────────────────────────────
function KpiCard({
  label, value, sub, trend, trendVal, icon: Icon, iconBg, iconColor, sparkData, sparkColor,
}: {
  label: string; value: string; sub: string;
  trend: 'up' | 'down'; trendVal: string;
  icon: typeof DollarSign; iconBg: string; iconColor: string;
  sparkData: number[]; sparkColor: string;
}) {
  return (
    <div style={{
      background: 'var(--color-surface-card)',
      border: '1px solid var(--color-border-default)',
      borderRadius: '16px',
      padding: '20px',
      display: 'flex',
      flexDirection: 'column',
      gap: '16px',
      transition: 'box-shadow 200ms, transform 200ms',
    }}
      onMouseEnter={e => {
        (e.currentTarget as HTMLDivElement).style.boxShadow = '0 8px 24px rgba(26,24,21,0.09)';
        (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-1px)';
      }}
      onMouseLeave={e => {
        (e.currentTarget as HTMLDivElement).style.boxShadow = 'none';
        (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)';
      }}
    >
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
        <div>
          <p style={{ fontSize: '13px', color: 'var(--color-text-secondary)', margin: '0 0 4px', fontWeight: 500 }}>{label}</p>
          <p style={{ fontSize: '28px', fontWeight: 700, color: 'var(--color-text-primary)', margin: 0, fontFamily: "'DM Sans', sans-serif", letterSpacing: '-0.5px' }}>
            {value}
          </p>
        </div>
        <div style={{
          width: '40px', height: '40px', borderRadius: '12px',
          background: iconBg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
        }}>
          <Icon size={20} color={iconColor} strokeWidth={2} />
        </div>
      </div>
      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            {trend === 'up'
              ? <TrendingUp size={14} color="#16A34A" />
              : <TrendingDown size={14} color="#DC2626" />}
            <span style={{ fontSize: '13px', fontWeight: 600, color: trend === 'up' ? '#16A34A' : '#DC2626' }}>
              {trendVal}
            </span>
          </div>
          <p style={{ fontSize: '12px', color: 'var(--color-text-placeholder)', margin: 0 }}>{sub}</p>
        </div>
        <Sparkline data={sparkData} color={sparkColor} />
      </div>
    </div>
  );
}

// ─── Status Badge ───────────────────────────────────────
function StatusBadge({ status }: { status: string }) {
  const map: Record<string, { label: string; color: string; bg: string; icon: typeof CheckCircle }> = {
    delivered:  { label: 'Delivered', color: '#166534', bg: '#ECFDF3', icon: CheckCircle },
    processing: { label: 'Processing', color: '#1D4ED8', bg: '#EFF6FF', icon: Loader2 },
    pending:    { label: 'Pending', color: '#92400E', bg: '#FFFBEB', icon: Clock },
    transit:    { label: 'In Transit', color: '#92400E', bg: '#FFFBEB', icon: Truck },
    cancelled:  { label: 'Cancelled', color: '#991B1B', bg: '#FEF2F2', icon: XCircle },
  };
  const cfg = map[status] ?? map.pending;
  const Icon = cfg.icon;
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: '4px',
      padding: '3px 8px', borderRadius: '9999px',
      fontSize: '12px', fontWeight: 500,
      background: cfg.bg, color: cfg.color,
    }}>
      <Icon size={11} />
      {cfg.label}
    </span>
  );
}

// ─── RECENT ORDERS DATA ─────────────────────────────────
const ORDERS = [
  { id: '#2041', customer: 'Nguyễn Linh', avatar: 'NL', product: 'Cà phê sữa đá × 2', amount: '₫ 90.000', status: 'delivered', time: '10:32' },
  { id: '#2040', customer: 'Trần Minh Anh', avatar: 'TM', product: 'Matcha Latte × 1', amount: '₫ 65.000', status: 'processing', time: '10:21' },
  { id: '#2039', customer: 'Phạm Thị Thu', avatar: 'PT', product: 'Trà đào cam sả × 3', amount: '₫165.000', status: 'transit', time: '10:08' },
  { id: '#2038', customer: 'Lê Hoàng Nam', avatar: 'LH', product: 'Bạc xỉu đá × 1', amount: '₫ 40.000', status: 'pending', time: '09:55' },
  { id: '#2037', customer: 'Võ Thanh Hà', avatar: 'VT', product: 'Caramel Macchiato × 2', amount: '₫130.000', status: 'delivered', time: '09:40' },
  { id: '#2036', customer: 'Hoàng Yến Nhi', avatar: 'HY', product: 'Cold Brew × 1', amount: '₫ 55.000', status: 'cancelled', time: '09:22' },
];

// ─── TOP PRODUCTS DATA ──────────────────────────────────
const TOP_PRODUCTS = [
  { name: 'Cà phê sữa đá', sold: 184, revenue: '₫ 8.280.000', color: '#FCDCBB' },
  { name: 'Matcha Latte', sold: 132, revenue: '₫ 8.580.000', color: '#C4DCCA' },
  { name: 'Trà đào cam sả', sold: 119, revenue: '₫ 6.545.000', color: '#F9C490' },
  { name: 'Caramel Macchiato', sold: 97, revenue: '₫ 6.305.000', color: '#FEEEDD' },
  { name: 'Cold Brew', sold: 88, revenue: '₫ 4.840.000', color: '#E2EEE4' },
];

// ─── REVIEWS DATA ───────────────────────────────────────
const REVIEWS = [
  { name: 'Nguyễn Linh', avatar: 'NL', rating: 5, text: 'Đồ uống ngon, giao hàng nhanh. Matcha Latte thơm lắm!', product: 'Matcha Latte' },
  { name: 'Trần Minh', avatar: 'TM', rating: 4, text: 'Cà phê đậm vừa, đá xay mịn. Sẽ order lại.', product: 'Cà phê sữa đá' },
  { name: 'Phạm Thu', avatar: 'PT', rating: 5, text: 'Trà đào thơm ngon, đậm vị đào thật. Rất thích!', product: 'Trà đào cam sả' },
];

// ─── MAIN DASHBOARD ─────────────────────────────────────
export default function DashboardPage() {
  const now = new Date();
  const timeStr = now.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
  const dateStr = now.toLocaleDateString('vi-VN', { weekday: 'long', day: '2-digit', month: 'long', year: 'numeric' });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>

      {/* ─── PAGE HEADER ──────────────────────────────── */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
        <div>
          <p style={{ fontSize: '13px', color: 'var(--color-text-secondary)', margin: '0 0 2px' }}>
            {dateStr} · {timeStr}
          </p>
          <h2 style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '22px', fontWeight: 700, color: 'var(--color-text-primary)', margin: 0, letterSpacing: '-0.3px' }}>
            Good evening, Admin 🐾
          </h2>
          <p style={{ fontSize: '13px', color: 'var(--color-text-secondary)', margin: '4px 0 0' }}>
            Here's what's happening with your beverages today.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button className="btn btn-ghost btn-sm" style={{ gap: '6px' }}>
            <RefreshCw size={14} /> Refresh
          </button>
          <button className="btn btn-primary btn-sm">
            + New Order
          </button>
        </div>
      </div>

      {/* ─── KPI CARDS ────────────────────────────────── */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' }}>
        <KpiCard
          label="Revenue Today"
          value="₫ 4.2M"
          sub="vs. yesterday"
          trend="up" trendVal="+12.4%"
          icon={DollarSign} iconBg="#FFF8F3" iconColor="#E88B47"
          sparkData={[30, 45, 38, 52, 41, 63, 58, 72, 65, 80, 74, 88]} sparkColor="#E88B47"
        />
        <KpiCard
          label="Total Orders"
          value="128"
          sub="vs. yesterday"
          trend="up" trendVal="+8.1%"
          icon={ShoppingBag} iconBg="#F3F7F4" iconColor="#4A8E5E"
          sparkData={[12, 18, 14, 22, 19, 26, 23, 30, 28, 35, 31, 40]} sparkColor="#4A8E5E"
        />
        <KpiCard
          label="New Customers"
          value="34"
          sub="vs. yesterday"
          trend="up" trendVal="+5.6%"
          icon={Users} iconBg="#FFF8F3" iconColor="#C97035"
          sparkData={[4, 7, 5, 9, 8, 11, 9, 13, 11, 15, 13, 17]} sparkColor="#C97035"
        />
        <KpiCard
          label="Items Sold"
          value="312"
          sub="vs. yesterday"
          trend="down" trendVal="-2.3%"
          icon={Package} iconBg="#F5F4F1" iconColor="#8E8A81"
          sparkData={[50, 62, 48, 70, 64, 58, 72, 66, 80, 74, 68, 76]} sparkColor="#B8B4AB"
        />
      </div>

      {/* ─── MIDDLE ROW: Chart + Donut + Products ────── */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 260px', gap: '16px' }}>

        {/* Revenue Bar Chart */}
        <div style={{
          background: 'var(--color-surface-card)',
          border: '1px solid var(--color-border-default)',
          borderRadius: '16px',
          padding: '20px',
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <div>
              <p style={{ fontSize: '15px', fontWeight: 600, color: 'var(--color-text-primary)', margin: 0, fontFamily: "'DM Sans', sans-serif" }}>Revenue Overview</p>
              <p style={{ fontSize: '12px', color: 'var(--color-text-secondary)', margin: '2px 0 0' }}>Revenue by hour — today</p>
            </div>
            <div style={{ display: 'flex', gap: '6px' }}>
              {['Today', 'Week', 'Month'].map((t, i) => (
                <button key={t} className={`btn btn-sm ${i === 0 ? 'btn-primary' : 'btn-ghost'}`} style={{ height: '28px', padding: '0 10px', fontSize: '12px' }}>
                  {t}
                </button>
              ))}
            </div>
          </div>
          {/* Y-axis labels */}
          <div style={{ display: 'flex', gap: '12px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', height: '156px', paddingBottom: '24px' }}>
              {['800K', '600K', '400K', '200K', '0'].map(l => (
                <span key={l} style={{ fontSize: '10px', color: '#B8B4AB', textAlign: 'right', minWidth: '36px' }}>{l}</span>
              ))}
            </div>
            <div style={{ flex: 1 }}>
              <BarChart
                data={[180, 320, 450, 620, 780, 540, 380, 690, 820, 710, 590, 480]}
                labels={['7h', '8h', '9h', '10h', '11h', '12h', '13h', '14h', '15h', '16h', '17h', '18h']}
              />
            </div>
          </div>
        </div>

        {/* Order Status Donut */}
        <div style={{
          background: 'var(--color-surface-card)',
          border: '1px solid var(--color-border-default)',
          borderRadius: '16px',
          padding: '20px',
          display: 'flex', flexDirection: 'column', gap: '16px',
        }}>
          <div>
            <p style={{ fontSize: '15px', fontWeight: 600, color: 'var(--color-text-primary)', margin: 0, fontFamily: "'DM Sans', sans-serif" }}>Order Status</p>
            <p style={{ fontSize: '12px', color: 'var(--color-text-secondary)', margin: '2px 0 0' }}>Today's breakdown</p>
          </div>
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <DonutChart segments={[
              { value: 72, color: '#16A34A', label: 'Delivered' },
              { value: 28, color: '#2563EB', label: 'Processing' },
              { value: 16, color: '#D97706', label: 'Pending' },
              { value: 8,  color: '#E88B47', label: 'In Transit' },
              { value: 4,  color: '#DC2626', label: 'Cancelled' },
            ]} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            {[
              { label: 'Delivered', val: '72', color: '#16A34A', pct: '56%' },
              { label: 'Processing', val: '28', color: '#2563EB', pct: '22%' },
              { label: 'Pending', val: '16', color: '#D97706', pct: '12%' },
              { label: 'In Transit', val: '8', color: '#E88B47', pct: '6%' },
              { label: 'Cancelled', val: '4', color: '#DC2626', pct: '3%' },
            ].map(({ label, val, color, pct }) => (
              <div key={label} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: color, flexShrink: 0 }} />
                <span style={{ fontSize: '12px', color: 'var(--color-text-secondary)', flex: 1 }}>{label}</span>
                <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--color-text-primary)' }}>{val}</span>
                <span style={{ fontSize: '11px', color: 'var(--color-text-placeholder)', minWidth: '28px', textAlign: 'right' }}>{pct}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ─── BOTTOM ROW: Orders Table + Top Products + Reviews ── */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: '16px' }}>

        {/* Orders Table */}
        <div style={{
          background: 'var(--color-surface-card)',
          border: '1px solid var(--color-border-default)',
          borderRadius: '16px',
          overflow: 'hidden',
        }}>
          <div style={{ padding: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--color-border-default)' }}>
            <div>
              <p style={{ fontSize: '15px', fontWeight: 600, color: 'var(--color-text-primary)', margin: 0, fontFamily: "'DM Sans', sans-serif" }}>Recent Orders</p>
              <p style={{ fontSize: '12px', color: 'var(--color-text-secondary)', margin: '2px 0 0' }}>Last 6 transactions</p>
            </div>
            <button className="btn btn-ghost btn-sm" style={{ gap: '4px', fontSize: '12px' }}>
              View all <ArrowRight size={13} />
            </button>
          </div>

          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: '#FAFAF8' }}>
                {['Order', 'Customer', 'Product', 'Amount', 'Status', 'Time', ''].map(h => (
                  <th key={h} style={{
                    padding: '10px 16px', textAlign: 'left', fontSize: '12px', fontWeight: 600,
                    color: 'var(--color-text-secondary)', borderBottom: '1px solid var(--color-border-default)',
                    whiteSpace: 'nowrap',
                  }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ORDERS.map(order => (
                <tr key={order.id}
                  style={{ transition: 'background 150ms', cursor: 'pointer' }}
                  onMouseEnter={e => (e.currentTarget as HTMLTableRowElement).style.background = '#FAFAF8'}
                  onMouseLeave={e => (e.currentTarget as HTMLTableRowElement).style.background = 'transparent'}
                >
                  <td style={{ padding: '12px 16px', borderBottom: '1px solid var(--color-border-default)' }}>
                    <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--color-text-primary)', fontFamily: 'monospace' }}>{order.id}</span>
                  </td>
                  <td style={{ padding: '12px 16px', borderBottom: '1px solid var(--color-border-default)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <div style={{
                        width: '28px', height: '28px', borderRadius: '50%',
                        background: '#FEEEDD', display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: '10px', fontWeight: 700, color: '#A85625', flexShrink: 0,
                      }}>{order.avatar}</div>
                      <span style={{ fontSize: '13px', color: 'var(--color-text-primary)', whiteSpace: 'nowrap' }}>{order.customer}</span>
                    </div>
                  </td>
                  <td style={{ padding: '12px 16px', borderBottom: '1px solid var(--color-border-default)' }}>
                    <span style={{ fontSize: '13px', color: 'var(--color-text-secondary)' }}>{order.product}</span>
                  </td>
                  <td style={{ padding: '12px 16px', borderBottom: '1px solid var(--color-border-default)' }}>
                    <span style={{ fontSize: '13px', fontWeight: 700, color: '#C97035' }}>{order.amount}</span>
                  </td>
                  <td style={{ padding: '12px 16px', borderBottom: '1px solid var(--color-border-default)' }}>
                    <StatusBadge status={order.status} />
                  </td>
                  <td style={{ padding: '12px 16px', borderBottom: '1px solid var(--color-border-default)' }}>
                    <span style={{ fontSize: '12px', color: 'var(--color-text-placeholder)' }}>{order.time}</span>
                  </td>
                  <td style={{ padding: '12px 16px', borderBottom: '1px solid var(--color-border-default)' }}>
                    <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-secondary)', padding: '4px', borderRadius: '6px' }}
                      onMouseEnter={e => (e.currentTarget.style.background = '#F5F4F1')}
                      onMouseLeave={e => (e.currentTarget.style.background = 'none')}
                    >
                      <MoreHorizontal size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Right column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>

          {/* Top Products */}
          <div style={{
            background: 'var(--color-surface-card)',
            border: '1px solid var(--color-border-default)',
            borderRadius: '16px',
            padding: '20px',
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <p style={{ fontSize: '15px', fontWeight: 600, color: 'var(--color-text-primary)', margin: 0, fontFamily: "'DM Sans', sans-serif" }}>Top Products</p>
              <button className="btn btn-ghost btn-xs" style={{ fontSize: '11px' }}>View all <ArrowRight size={11} /></button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {TOP_PRODUCTS.map((p, i) => {
                const max = TOP_PRODUCTS[0].sold;
                const pct = Math.round((p.sold / max) * 100);
                return (
                  <div key={p.name}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '5px' }}>
                      {/* Color dot */}
                      <div style={{ width: '28px', height: '28px', borderRadius: '8px', background: p.color, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                        <Coffee size={13} color="#C97035" />
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <p style={{ fontSize: '13px', fontWeight: 500, color: 'var(--color-text-primary)', margin: 0, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                          {p.name}
                        </p>
                      </div>
                      <span style={{ fontSize: '12px', fontWeight: 700, color: '#C97035', flexShrink: 0 }}>{p.sold}</span>
                    </div>
                    {/* Progress */}
                    <div style={{ height: '4px', background: '#F5F4F1', borderRadius: '9999px', overflow: 'hidden', marginLeft: '38px' }}>
                      <div style={{
                        width: `${pct}%`, height: '100%',
                        background: i === 0 ? '#E88B47' : '#FCDCBB',
                        borderRadius: '9999px',
                        transition: 'width 0.6s ease',
                      }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Latest Reviews */}
          <div style={{
            background: 'var(--color-surface-card)',
            border: '1px solid var(--color-border-default)',
            borderRadius: '16px',
            padding: '20px',
            flex: 1,
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <p style={{ fontSize: '15px', fontWeight: 600, color: 'var(--color-text-primary)', margin: 0, fontFamily: "'DM Sans', sans-serif" }}>Latest Reviews</p>
              <span className="badge badge-success">4.8 ★</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {REVIEWS.map(r => (
                <div key={r.name} style={{ paddingBottom: '14px', borderBottom: '1px solid var(--color-border-default)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                    <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: '#FEEEDD', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px', fontWeight: 700, color: '#A85625', flexShrink: 0 }}>{r.avatar}</div>
                    <div style={{ flex: 1 }}>
                      <p style={{ fontSize: '13px', fontWeight: 600, color: 'var(--color-text-primary)', margin: 0 }}>{r.name}</p>
                      <p style={{ fontSize: '11px', color: 'var(--color-text-secondary)', margin: 0 }}>{r.product}</p>
                    </div>
                    <div style={{ display: 'flex', gap: '1px' }}>
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} size={11} fill={i < r.rating ? '#D97706' : 'none'} color={i < r.rating ? '#D97706' : '#D9D6CE'} />
                      ))}
                    </div>
                  </div>
                  <p style={{ fontSize: '12px', color: 'var(--color-text-secondary)', margin: 0, lineHeight: '18px' }}>{r.text}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
