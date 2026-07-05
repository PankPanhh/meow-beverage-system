import { useLocation } from 'react-router-dom';
import { Bell, Search, ChevronDown } from 'lucide-react';

const BREADCRUMB_MAP: Record<string, string> = {
  '/dashboard':  'Dashboard',
  '/orders':     'Orders',
  '/customers':  'Customers',
  '/products':   'Products',
  '/categories': 'Categories',
  '/recipes':    'Recipes',
  '/inventory':  'Inventory',
  '/suppliers':  'Suppliers',
  '/vouchers':   'Vouchers',
  '/promotions': 'Promotions',
  '/reviews':    'Reviews',
  '/reports':    'Reports',
  '/analytics':  'Analytics',
  '/employees':  'Employees',
  '/roles':      'Roles & Permissions',
  '/audit':      'Audit Log',
  '/settings':   'Settings',
};

export default function Topbar() {
  const location = useLocation();
  const pageTitle = BREADCRUMB_MAP[location.pathname] ?? 'Meow Admin';

  return (
    <header style={{
      height: '64px',
      background: 'var(--color-surface-card)',
      borderBottom: '1px solid var(--color-border-default)',
      display: 'flex',
      alignItems: 'center',
      padding: '0 32px',
      gap: '16px',
      position: 'sticky',
      top: 0,
      zIndex: 200,
      flexShrink: 0,
    }}>
      {/* Breadcrumb */}
      <div style={{ flex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <span style={{ fontSize: '12px', color: 'var(--color-text-placeholder)' }}>Meow Admin</span>
          <span style={{ fontSize: '12px', color: 'var(--color-text-placeholder)' }}>/</span>
          <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--color-text-primary)' }}>{pageTitle}</span>
        </div>
        <h1 style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: '18px', fontWeight: 700,
          color: 'var(--color-text-primary)',
          margin: 0, letterSpacing: '-0.3px',
        }}>
          {pageTitle}
        </h1>
      </div>

      {/* Search */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: '8px',
        background: 'var(--color-surface-page)',
        border: '1.5px solid var(--color-border-default)',
        borderRadius: '10px',
        padding: '0 12px',
        height: '36px',
        width: '240px',
        cursor: 'pointer',
        transition: 'border-color 150ms, box-shadow 150ms',
      }}
        onMouseEnter={e => (e.currentTarget.style.borderColor = 'var(--color-border-emphasis)')}
        onMouseLeave={e => (e.currentTarget.style.borderColor = 'var(--color-border-default)')}
      >
        <Search size={15} color="var(--color-text-placeholder)" />
        <span style={{ fontSize: '13px', color: 'var(--color-text-placeholder)' }}>Search anything...</span>
        <kbd style={{
          marginLeft: 'auto', fontSize: '10px', fontWeight: 600,
          color: 'var(--color-text-placeholder)', background: 'var(--color-border-default)',
          padding: '1px 5px', borderRadius: '4px', fontFamily: 'monospace',
        }}>⌘K</kbd>
      </div>

      {/* Notification */}
      <button
        style={{
          width: '36px', height: '36px', borderRadius: '10px',
          border: '1.5px solid var(--color-border-default)',
          background: 'transparent', cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: 'var(--color-text-secondary)',
          transition: 'all 150ms',
          position: 'relative',
        }}
        onMouseEnter={e => {
          (e.currentTarget).style.background = 'var(--color-hover-ghost)';
          (e.currentTarget).style.color = 'var(--color-text-primary)';
        }}
        onMouseLeave={e => {
          (e.currentTarget).style.background = 'transparent';
          (e.currentTarget).style.color = 'var(--color-text-secondary)';
        }}
      >
        <Bell size={17} />
        {/* Badge */}
        <span style={{
          position: 'absolute', top: '6px', right: '6px',
          width: '7px', height: '7px', background: '#E88B47',
          borderRadius: '50%', border: '1.5px solid white',
        }} />
      </button>

      {/* Divider */}
      <div style={{ width: '1px', height: '24px', background: 'var(--color-border-default)' }} />

      {/* User */}
      <button
        style={{
          display: 'flex', alignItems: 'center', gap: '10px',
          border: 'none', background: 'transparent', cursor: 'pointer',
          padding: '4px 8px', borderRadius: '10px',
          transition: 'background 150ms',
        }}
        onMouseEnter={e => (e.currentTarget.style.background = 'var(--color-hover-ghost)')}
        onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
      >
        <div style={{
          width: '32px', height: '32px', borderRadius: '50%',
          background: 'linear-gradient(135deg, #FCDCBB 0%, #E88B47 100%)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '13px', fontWeight: 700, color: '#7F3E17',
          flexShrink: 0,
        }}>
          A
        </div>
        <div style={{ textAlign: 'left' }}>
          <p style={{ fontSize: '13px', fontWeight: 600, color: 'var(--color-text-primary)', margin: 0 }}>Admin</p>
          <p style={{ fontSize: '11px', color: 'var(--color-text-secondary)', margin: 0 }}>Super Admin</p>
        </div>
        <ChevronDown size={14} color="var(--color-text-secondary)" />
      </button>
    </header>
  );
}
