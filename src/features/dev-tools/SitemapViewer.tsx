import { useMemo } from 'react';
import sitemapConfig from '@/config/sitemap.json';
import type { SitemapItem } from '@core/sitemap/types';
import './SitemapViewer.css';

export function SitemapViewer() {
  const items = sitemapConfig.items as unknown as SitemapItem[];

  const stats = useMemo(() => {
    let totalRoutes = 0;
    let routesWithV2 = 0;
    let routesWithRoles = 0;

    const countRoutes = (routes: SitemapItem[]) => {
      routes.forEach((route) => {
        totalRoutes++;
        if (route.versions && route.versions.includes('v2')) routesWithV2++;
        if (route.visibleTo && route.visibleTo.length > 0) routesWithRoles++;
        if (route.children) countRoutes(route.children);
      });
    };

    countRoutes(items);
    return { totalRoutes, routesWithV2, routesWithRoles };
  }, [items]);

  const renderRouteTree = (routes: SitemapItem[], depth = 0): React.ReactNode => {
    return (
      <ul className={`route-tree route-tree--depth-${depth}`}>
        {routes.map((route) => (
          <li key={route.id} className="route-tree__item">
            <div className="route-tree__route">
              <span className="route-tree__path">/{route.path}</span>
              {route.versions?.includes('v2') && (
                <span className="route-tree__badge route-tree__badge--v2">V2</span>
              )}
              {route.visibleTo && route.visibleTo.length > 0 && (
                <span className="route-tree__badge route-tree__badge--roles">
                  {route.visibleTo.join(', ')}
                </span>
              )}
              <span className="route-tree__component">{route.componentId}</span>
            </div>
            {route.children && renderRouteTree(route.children, depth + 1)}
          </li>
        ))}
      </ul>
    );
  };

  return (
    <div className="sitemap-viewer">
      <div className="sitemap-viewer__header">
        <h1>🗺️ Sitemap Viewer</h1>
        <p>View the complete sitemap configuration</p>
      </div>

      <div className="sitemap-viewer__stats">
        <div className="stat-card">
          <div className="stat-card__value">{stats.totalRoutes}</div>
          <div className="stat-card__label">Total Routes</div>
        </div>
        <div className="stat-card">
          <div className="stat-card__value">{stats.routesWithV2}</div>
          <div className="stat-card__label">Routes with V2</div>
        </div>
        <div className="stat-card">
          <div className="stat-card__value">{stats.routesWithRoles}</div>
          <div className="stat-card__label">Role-Restricted</div>
        </div>
      </div>

      <section className="sitemap-viewer__section">
        <h2>Route Tree</h2>
        <div className="sitemap-viewer__tree-container">
          {renderRouteTree(items)}
        </div>
      </section>

      <section className="sitemap-viewer__section">
        <h2>Raw Configuration</h2>
        <div className="sitemap-viewer__json">
          <pre>
            <code>{JSON.stringify(sitemapConfig, null, 2)}</code>
          </pre>
        </div>
      </section>
    </div>
  );
}
