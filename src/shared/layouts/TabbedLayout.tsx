import { Outlet, NavLink } from 'react-router';
import type { SitemapItem, UserRole } from '@core/sitemap/types';
import { useAppStore } from '@core/store/app-store';

interface TabbedLayoutProps {
  item: SitemapItem;
}

export function TabbedLayout({ item }: TabbedLayoutProps) {
  const userRole = useAppStore((s) => s.user.role);

  if (!item.children) return <Outlet />;

  return (
    <div className="tabbed">
      <nav className="tabbed__bar" role="tablist">
        {item.children
          .filter((child) => isVisible(child, userRole))
          .map((child) => (
            <NavLink
              key={child.id}
              to={child.path || '.'}
              end={child.isIndex}
              className={({ isActive }) =>
                `tabbed__tab ${isActive ? 'tabbed__tab--active' : ''}`
              }
              role="tab"
            >
              {child.label}
            </NavLink>
          ))}
      </nav>

      <div className="tabbed__content" role="tabpanel">
        <Outlet />
      </div>
    </div>
  );
}

function isVisible(item: SitemapItem, role: UserRole): boolean {
  if (!item.visibleTo || item.visibleTo.length === 0) return true;
  return item.visibleTo.includes(role);
}
