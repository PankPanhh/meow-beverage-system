import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { useState } from 'react';
import {
  LayoutDashboard, ShoppingBag, Users, Package, Tag,
  ClipboardList, Archive, Truck, Ticket, Megaphone,
  Star, BarChart2, TrendingUp, UserCog, Shield,
  Settings, ScrollText, Coffee, ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import Topbar from '../components/Topbar';

const NAV_GROUPS = [
  {
    label: 'Overview',
    items: [
      { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
    ],
  },
  {
    label: 'Operations',
    items: [
      { icon: ShoppingBag,   label: 'Orders',      path: '/orders' },
      { icon: Users,         label: 'Customers',   path: '/customers' },
      { icon: Package,       label: 'Products',    path: '/products' },
      { icon: Tag,           label: 'Categories',  path: '/categories' },
      { icon: ClipboardList, label: 'Recipes',     path: '/recipes' },
    ],
  },
  {
    label: 'Supply Chain',
    items: [
      { icon: Archive, label: 'Inventory', path: '/inventory' },
      { icon: Truck,   label: 'Suppliers', path: '/suppliers' },
    ],
  },
  {
    label: 'Marketing',
    items: [
      { icon: Ticket,    label: 'Vouchers',    path: '/vouchers' },
      { icon: Megaphone, label: 'Promotions',  path: '/promotions' },
      { icon: Star,      label: 'Reviews',     path: '/reviews' },
    ],
  },
  {
    label: 'Insights',
    items: [
      { icon: BarChart2,   label: 'Reports',    path: '/reports' },
      { icon: TrendingUp,  label: 'Analytics',  path: '/analytics' },
    ],
  },
  {
    label: 'Administration',
    items: [
      { icon: UserCog,    label: 'Employees',   path: '/employees' },
      { icon: Shield,     label: 'Roles',       path: '/roles' },
      { icon: ScrollText, label: 'Audit Log',   path: '/audit' },
      { icon: Settings,   label: 'Settings',    path: '/settings' },
    ],
  },
];

export default function AdminLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();

  const sidebarWidth = collapsed ? 72 : 240;

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--color-surface-page)' }}>

      {/* ═══ SIDEBAR ═══════════════════════════════════════ */}
      <aside
        style={{
          width: `${sidebarWidth}px`,
          minHeight: '100vh',
          background: 'var(--color-surface-sidebar)',
          borderRight: '1px solid var(--color-border-default)',
          display: 'flex',
          flexDirection: 'column',
          flexShrink: 0,
          position: 'fixed',
          top: 0,
          left: 0,
          bottom: 0,
          zIndex: 300,
          transition: 'width 250ms cubic-bezier(0.22, 1, 0.36, 1)',
          overflowX: 'hidden',
          overflowY: 'auto',
        }}
      >
        {/* Logo */}
        <div style={{
          height: '64px',
          display: 'flex',
          alignItems: 'center',
          padding: collapsed ? '0 16px' : '0 20px',
          borderBottom: '1px solid var(--color-border-default)',
          gap: '10px',
          flexShrink: 0,
          justifyContent: collapsed ? 'center' : 'flex-start',
        }}>
          <div style={{
            width: '34px', height: '34px', flexShrink: 0,
            background: 'linear-gradient(135deg, #E88B47 0%, #C97035 100%)',
            borderRadius: '10px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 2px 8px rgba(232,139,71,0.3)',
          }}>
            <Coffee size={18} color="white" strokeWidth={2.5} />
          </div>
          {!collapsed && (
            <span style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: '18px', fontWeight: 700,
              color: 'var(--color-text-primary)',
              letterSpacing: '-0.4px',
              whiteSpace: 'nowrap',
            }}>
              meow
            </span>
          )}
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, padding: '12px 0', overflowY: 'auto' }}>
          {NAV_GROUPS.map((group) => (
            <div key={group.label} style={{ marginBottom: '4px' }}>
              {/* Group label */}
              {!collapsed && (
                <p style={{
                  fontSize: '10px', fontWeight: 600,
                  color: 'var(--color-text-placeholder)',
                  textTransform: 'uppercase', letterSpacing: '0.8px',
                  margin: '12px 20px 4px',
                }}>
                  {group.label}
                </p>
              )}
              {collapsed && <div style={{ height: '8px' }} />}

              {group.items.map(({ icon: Icon, label, path }) => {
                const isActive = location.pathname === path;
                return (
                  <NavLink
                    key={path}
                    to={path}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      padding: collapsed ? '10px 0' : '9px 20px',
                      justifyContent: collapsed ? 'center' : 'flex-start',
                      margin: '1px 8px',
                      borderRadius: '10px',
                      textDecoration: 'none',
                      background: isActive ? 'rgba(232,139,71,0.10)' : 'transparent',
                      color: isActive ? '#C97035' : 'var(--color-text-secondary)',
                      transition: 'all 150ms ease',
                      position: 'relative',
                    }}
                    onMouseEnter={e => {
                      if (!isActive) {
                        (e.currentTarget as HTMLElement).style.background = 'var(--color-hover-ghost)';
                        (e.currentTarget as HTMLElement).style.color = 'var(--color-text-primary)';
                      }
                    }}
                    onMouseLeave={e => {
                      if (!isActive) {
                        (e.currentTarget as HTMLElement).style.background = 'transparent';
                        (e.currentTarget as HTMLElement).style.color = 'var(--color-text-secondary)';
                      }
                    }}
                  >
                    {/* Active indicator */}
                    {isActive && (
                      <span style={{
                        position: 'absolute', left: '-8px', top: '50%',
                        transform: 'translateY(-50%)',
                        width: '3px', height: '20px',
                        background: '#E88B47', borderRadius: '0 3px 3px 0',
                      }} />
                    )}
                    <Icon
                      size={18}
                      strokeWidth={isActive ? 2.5 : 2}
                      style={{ flexShrink: 0 }}
                    />
                    {!collapsed && (
                      <span style={{
                        fontSize: '14px', fontWeight: isActive ? 600 : 400,
                        whiteSpace: 'nowrap',
                      }}>
                        {label}
                      </span>
                    )}
                  </NavLink>
                );
              })}
            </div>
          ))}
        </nav>

        {/* Collapse toggle */}
        <div style={{
          padding: '12px 8px',
          borderTop: '1px solid var(--color-border-default)',
        }}>
          <button
            onClick={() => setCollapsed(c => !c)}
            style={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: collapsed ? 'center' : 'flex-start',
              gap: '10px',
              padding: '9px 12px',
              borderRadius: '10px',
              border: 'none',
              background: 'transparent',
              color: 'var(--color-text-secondary)',
              cursor: 'pointer',
              fontSize: '14px',
              transition: 'all 150ms ease',
            }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLElement).style.background = 'var(--color-hover-ghost)';
              (e.currentTarget as HTMLElement).style.color = 'var(--color-text-primary)';
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLElement).style.background = 'transparent';
              (e.currentTarget as HTMLElement).style.color = 'var(--color-text-secondary)';
            }}
          >
            {collapsed
              ? <ChevronRight size={18} />
              : <><ChevronLeft size={18} /><span>Collapse</span></>
            }
          </button>
        </div>
      </aside>

      {/* ═══ MAIN AREA ══════════════════════════════════════ */}
      <div style={{
        marginLeft: `${sidebarWidth}px`,
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        transition: 'margin-left 250ms cubic-bezier(0.22, 1, 0.36, 1)',
        minWidth: 0,
      }}>
        <Topbar />
        <main style={{
          flex: 1,
          padding: '24px 32px 48px',
          overflowY: 'auto',
        }}>
          <Outlet />
        </main>
      </div>

    </div>
  );
}
