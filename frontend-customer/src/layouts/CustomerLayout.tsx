import { useState, useEffect } from 'react';
import { NavLink, Outlet, Link, useLocation } from 'react-router-dom';
import {
  Coffee, ShoppingCart, Search, User,
  Globe, Share2, Phone, Mail, Heart, ChevronRight,
} from 'lucide-react';
import { useCart } from '../context/CartContext';

/* ── NAVIGATION DATA ───────────────────────────────────── */
const NAV_LINKS = [
  { label: 'Trang chủ', path: '/home' },
  { label: 'Menu',       path: '/search' },
  { label: 'Khuyến mãi', path: '/promotions' },
  { label: 'Về Meow',    path: '/about' },
  { label: 'Liên hệ',    path: '/contact' },
];

const FOOTER_COLS = [
  {
    title: 'Điều hướng',
    links: [
      { label: 'Trang chủ',    path: '/home' },
      { label: 'Menu đồ uống', path: '/search' },
      { label: 'Khuyến mãi',   path: '/promotions' },
      { label: 'Về Meow',      path: '/about' },
      { label: 'Liên hệ',      path: '/contact' },
    ],
  },
  {
    title: 'Quỹ Cứu Hộ',
    links: [
      { label: 'Quỹ cứu hộ mèo',     path: '/rescue-fund' },
      { label: 'Hành trình các bé',   path: '/cat-stories' },
      { label: 'Báo cáo minh bạch',   path: '/transparency' },
      { label: 'Đăng ký tình nguyện', path: '/volunteer' },
    ],
  },
  {
    title: 'Hỗ trợ',
    links: [
      { label: 'Chính sách bảo mật',   path: '/privacy' },
      { label: 'Điều khoản sử dụng',   path: '/terms' },
      { label: 'Chính sách hoàn tiền', path: '/refund' },
      { label: 'FAQ',                  path: '/faq' },
    ],
  },
];

/* ── COMPONENT ─────────────────────────────────────────── */
export default function CustomerLayout() {
  const { cart }                 = useCart();
  const location                 = useLocation();
  const cartCount                = cart.reduce((s, i) => s + i.quantity, 0);
  const [scrolled, setScrolled]  = useState(false);

  /* full-width for landing page, constrained for inner pages */
  const isHome = location.pathname === '/home' || location.pathname === '/';

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  const nlStyle = (active: boolean) => ({
    padding:        '8px 13px',
    borderRadius:   '8px',
    textDecoration: 'none',
    fontSize:       '14px',
    fontWeight:     active ? 600 : 500,
    fontFamily:     "'Be Vietnam Pro', sans-serif",
    color:          active ? '#C97035' : '#44403B',
    background:     active ? 'rgba(232,139,71,0.09)' : 'transparent',
    transition:     'all 0.18s ease',
    whiteSpace:     'nowrap' as const,
    letterSpacing:  '-0.1px',
  });

  const footerLink = {
    color:          '#8E8A81',
    textDecoration: 'none',
    fontSize:       '13px',
    display:        'flex',
    alignItems:     'center',
    gap:            '6px',
    transition:     'color 0.18s ease',
    lineHeight:     1.5,
  } as const;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', background: '#FFFDF9' }}>

      {/* ─── STICKY HEADER ─────────────────────────────── */}
      <header style={{
        position:         'sticky',
        top:              0,
        zIndex:           300,
        background:       scrolled ? 'rgba(255,253,249,0.97)' : 'rgba(255,253,249,0.88)',
        backdropFilter:   'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderBottom:     scrolled ? '1px solid rgba(236,234,229,0.8)' : '1px solid transparent',
        boxShadow:        scrolled ? '0 2px 28px rgba(44,40,34,0.07)' : 'none',
        transition:       'all 0.3s cubic-bezier(0.22,1,0.36,1)',
      }}>
        <div style={{
          maxWidth:   '1280px',
          margin:     '0 auto',
          width:      '100%',
          height:     '72px',
          display:    'flex',
          alignItems: 'center',
          gap:        '20px',
          padding:    '0 32px',
        }}>

          {/* Logo */}
          <NavLink to="/home" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none', flexShrink: 0 }}>
            <div style={{
              width: '38px', height: '38px', flexShrink: 0,
              background:   'linear-gradient(135deg, #E88B47 0%, #C97035 100%)',
              borderRadius: '11px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 4px 14px rgba(232,139,71,0.35)',
            }}>
              <Coffee size={19} color="white" strokeWidth={2.5} />
            </div>
            <span style={{
              fontFamily:             "'Be Vietnam Pro', sans-serif",
              fontSize:               '21px',
              fontWeight:             800,
              letterSpacing:          '-0.7px',
              background:             'linear-gradient(135deg, #1A1815 55%, #C97035 100%)',
              WebkitBackgroundClip:   'text',
              WebkitTextFillColor:    'transparent',
            }}>meow</span>
          </NavLink>

          {/* Desktop nav */}
          <nav style={{ display: 'flex', gap: '2px', flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            {NAV_LINKS.map(lk => (
              <NavLink key={lk.label} to={lk.path} style={({ isActive }) => nlStyle(isActive)}>
                {lk.label}
              </NavLink>
            ))}
          </nav>

          {/* Action icons */}
          <div style={{ display: 'flex', gap: '6px', alignItems: 'center', flexShrink: 0 }}>

            <NavLink to="/search" title="Tìm kiếm" style={({ isActive }) => ({
              width: '38px', height: '38px', borderRadius: '10px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color:      isActive ? '#C97035' : '#66625B',
              background: isActive ? 'rgba(232,139,71,0.09)' : 'transparent',
              textDecoration: 'none', transition: 'all 0.18s ease',
            })}>
              <Search size={17} />
            </NavLink>

            <NavLink to="/cart" title="Giỏ hàng" style={({ isActive }) => ({
              position: 'relative',
              width: '38px', height: '38px', borderRadius: '10px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color:      isActive ? '#C97035' : '#66625B',
              background: isActive ? 'rgba(232,139,71,0.09)' : 'transparent',
              textDecoration: 'none', transition: 'all 0.18s ease',
            })}>
              <ShoppingCart size={17} />
              {cartCount > 0 && (
                <span style={{
                  position: 'absolute', top: '4px', right: '4px',
                  background: '#E88B47', color: 'white',
                  fontSize: '9px', fontWeight: 800,
                  minWidth: '16px', height: '16px', borderRadius: '8px',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  padding: '0 3px',
                  boxShadow: '0 2px 8px rgba(232,139,71,0.5)',
                }}>
                  {cartCount}
                </span>
              )}
            </NavLink>

            <NavLink to="/profile" style={({ isActive }) => ({
              display: 'flex', alignItems: 'center', gap: '6px',
              padding: '8px 16px', borderRadius: '10px',
              textDecoration: 'none', fontSize: '13px', fontWeight: 600,
              fontFamily: "'Be Vietnam Pro', sans-serif",
              color:      isActive ? 'white' : '#C97035',
              background: isActive ? '#E88B47' : 'rgba(232,139,71,0.10)',
              transition: 'all 0.18s ease',
            })}>
              <User size={14} />
              Đăng nhập
            </NavLink>

          </div>
        </div>
      </header>

      {/* ─── MAIN ─────────────────────────────────────── */}
      <main style={{
        flex: 1,
        ...(isHome ? {} : {
          maxWidth: '900px',
          margin:   '0 auto',
          padding:  '32px 24px 80px',
          width:    '100%',
        }),
      }}>
        <Outlet />
      </main>

      {/* ─── FOOTER ───────────────────────────────────── */}
      <footer style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>

        {/* Newsletter bar */}
        <div style={{ background: 'linear-gradient(135deg, #E88B47 0%, #C97035 100%)', padding: '40px 32px' }}>
          <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'flex', flexWrap: 'wrap', gap: '24px', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <h3 style={{ fontSize: '20px', fontWeight: 700, color: 'white', margin: '0 0 4px', letterSpacing: '-0.3px' }}>
                🐱 Cùng đồng hành với Meow
              </h3>
              <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.85)', margin: 0 }}>
                Nhận cập nhật về những chú mèo và ưu đãi đặc biệt mỗi tháng.
              </p>
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
              <input
                type="email"
                placeholder="Email của bạn..."
                style={{
                  padding: '11px 16px', borderRadius: '10px', border: 'none',
                  fontSize: '14px', fontFamily: "'Be Vietnam Pro', sans-serif",
                  width: '260px', outline: 'none', color: '#2D2A26',
                }}
              />
              <button style={{
                padding: '11px 22px', borderRadius: '10px', border: 'none',
                background: '#1A1815', color: 'white', fontSize: '14px',
                fontWeight: 600, fontFamily: "'Be Vietnam Pro', sans-serif",
                cursor: 'pointer', whiteSpace: 'nowrap',
              }}>
                Đăng ký
              </button>
            </div>
          </div>
        </div>

        {/* Dark footer body */}
        <div style={{ background: '#1A1815', color: '#8E8A81' }}>
          <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '60px 32px 40px' }}>

            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: '48px', marginBottom: '48px' }}>

              {/* Brand */}
              <div>
                <NavLink to="/home" style={{ display: 'flex', alignItems: 'center', gap: '9px', textDecoration: 'none', marginBottom: '18px' }}>
                  <div style={{ width: '36px', height: '36px', flexShrink: 0, background: 'linear-gradient(135deg, #E88B47 0%, #C97035 100%)', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Coffee size={17} color="white" strokeWidth={2.5} />
                  </div>
                  <span style={{ fontSize: '20px', fontWeight: 800, color: 'white', letterSpacing: '-0.5px' }}>meow</span>
                </NavLink>
                <p style={{ fontSize: '14px', lineHeight: 1.8, color: '#66625B', marginBottom: '24px', maxWidth: '280px' }}>
                  Mỗi ly nước bạn chọn đều góp một phần nhỏ giúp những chú mèo bị bỏ rơi có cuộc sống tốt hơn.
                </p>
                {/* Socials */}
                <div style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
                  {([{ Icon: Globe, label: 'Website' }, { Icon: Share2, label: 'Social' }] as const).map(({ Icon, label }) => (
                    <a key={label} href="#" title={label} style={{ width: '36px', height: '36px', borderRadius: '9px', background: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#66625B', textDecoration: 'none', transition: 'all 0.18s ease' }}
                      onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.background = 'rgba(232,139,71,0.2)'; (e.currentTarget as HTMLAnchorElement).style.color = '#E88B47'; }}
                      onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.background = 'rgba(255,255,255,0.05)'; (e.currentTarget as HTMLAnchorElement).style.color = '#66625B'; }}
                    >
                      <Icon size={16} />
                    </a>
                  ))}
                </div>
                {/* Contact */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <a href="tel:0912345678" style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#66625B', textDecoration: 'none', fontSize: '13px' }}>
                    <Phone size={13} color="#E88B47" /> 0912 345 678
                  </a>
                  <a href="mailto:hello@meow.vn" style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#66625B', textDecoration: 'none', fontSize: '13px' }}>
                    <Mail size={13} color="#E88B47" /> hello@meow.vn
                  </a>
                </div>
              </div>

              {/* Link columns */}
              {FOOTER_COLS.map(col => (
                <div key={col.title}>
                  <h4 style={{ fontSize: '11px', fontWeight: 700, color: 'white', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '20px' }}>
                    {col.title}
                  </h4>
                  <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {col.links.map(lk => (
                      <li key={lk.label}>
                        <Link to={lk.path} style={footerLink}
                          onMouseEnter={e => (e.currentTarget as HTMLAnchorElement).style.color = '#E88B47'}
                          onMouseLeave={e => (e.currentTarget as HTMLAnchorElement).style.color = '#8E8A81'}
                        >
                          <ChevronRight size={12} style={{ flexShrink: 0 }} />
                          {lk.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Bottom bar */}
            <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: '28px', display: 'flex', flexWrap: 'wrap', gap: '12px', justifyContent: 'space-between', alignItems: 'center' }}>
              <p style={{ fontSize: '12px', color: '#44403B', margin: 0 }}>
                © 2026 Meow. All rights reserved. · 5% doanh thu mỗi tháng → Quỹ cứu hộ mèo.
              </p>
              <p style={{ fontSize: '12px', color: '#44403B', margin: 0, display: 'flex', alignItems: 'center', gap: '4px' }}>
                Made with <Heart size={11} style={{ fill: '#E88B47', color: '#E88B47' }} /> for cat lovers
              </p>
            </div>

          </div>
        </div>
      </footer>

    </div>
  );
}
