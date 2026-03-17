import { Outlet, NavLink, useLocation } from 'react-router';
import type { SitemapConfig, SitemapItem } from '@core/sitemap/types';
import { useAppStore } from '@core/store/app-store';
import { RoleSwitcher } from '@shared/components/RoleSwitcher';
import type { ReactNode } from 'react';

interface AppLayoutProps {
  sitemap: SitemapConfig;
}

export function AppLayout({ sitemap }: AppLayoutProps) {
  const userRole = useAppStore((s) => s.user.role);
  const userName = useAppStore((s) => s.user.name);
  const company = useAppStore((s) => s.user.company);
  const sidebarCollapsed = useAppStore((s) => s.ui.sidebarCollapsed);
  const toggleSidebar = useAppStore((s) => s.toggleSidebar);
  const location = useLocation();

  return (
    <div className={`app ${sidebarCollapsed ? 'app--collapsed' : ''}`}>
      <aside className="sidebar">
        <div className="sidebar__header">
          <div className="sidebar__logo">
            <span className="sidebar__logo-icon">⚡</span>
            {!sidebarCollapsed && <span className="sidebar__logo-text">{sitemap.appTitle}</span>}
          </div>
          <button className="sidebar__toggle" onClick={toggleSidebar} title="Toggle sidebar">
            {sidebarCollapsed ? '→' : '←'}
          </button>
        </div>

        <nav className="sidebar__nav">
          {sitemap.items
            .filter((item) => isVisible(item, userRole))
            .map((item) => (
              <SidebarLink key={item.id} item={item} collapsed={sidebarCollapsed} />
            ))}
        </nav>

        <div className="sidebar__footer">
          {!sidebarCollapsed && (
            <>
              <div className="sidebar__user">
                <div className="sidebar__avatar">{userName.charAt(0)}</div>
                <div className="sidebar__user-info">
                  <div className="sidebar__user-name">{userName}</div>
                  <div className="sidebar__user-company">{company}</div>
                </div>
              </div>
              <RoleSwitcher />
            </>
          )}
        </div>
      </aside>

      <div className="main">
        <header className="topbar">
          <div className="topbar__breadcrumb">
            {getBreadcrumb(location.pathname, sitemap.items)}
          </div>
          <div className="topbar__actions">
            <VersionBadge />
          </div>
        </header>

        <div className="content">
          <Outlet />
        </div>
      </div>
    </div>
  );
}

function SidebarLink({ item, collapsed }: { item: SitemapItem; collapsed: boolean }) {
  return (
    <NavLink
      to={`/${item.path}`}
      className={({ isActive }) => `sidebar__link ${isActive ? 'sidebar__link--active' : ''}`}
      title={item.label}
    >
      <span className="sidebar__link-icon">{item.icon}</span>
      {!collapsed && <span className="sidebar__link-label">{item.label}</span>}
    </NavLink>
  );
}

function VersionBadge() {
  const searchParams = new URLSearchParams(window.location.search);
  const version = searchParams.get('version');
  if (!version) return null;
  return <span className="version-badge">Version Override: {version}</span>;
}

function isVisible(item: SitemapItem, role: string): boolean {
  if (!item.visibleTo || item.visibleTo.length === 0) return true;
  return item.visibleTo.includes(role as SitemapItem['visibleTo'] extends (infer U)[] | undefined ? U : never);
}

function getBreadcrumb(pathname: string, items: SitemapItem[]): ReactNode {
  const segments = pathname.split('/').filter(Boolean);
  const parts: string[] = [];
  let current = items;
  for (const seg of segments) {
    const found = current.find((i) => i.path === seg);
    if (found) {
      parts.push(found.label);
      current = found.children ?? [];
    }
  }
  if (parts.length === 0) parts.push('Dashboard');
  return (
    <span className="breadcrumb">
      {parts.map((p, i) => (
        <span key={i}>
          {i > 0 && <span className="breadcrumb__sep"> / </span>}
          {p}
        </span>
      ))}
    </span>
  );
}
