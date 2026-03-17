import type { RouteObject } from 'react-router';
import type { SitemapItem } from '@core/sitemap/types';
import { VersionedComponentRenderer } from '@core/versioning/VersionedComponentRenderer';

export function buildRoutes(items: SitemapItem[]): RouteObject[] {
  return items.map((item) => {
    const route: RouteObject = {
      path: item.isIndex ? undefined : item.path || undefined,
      index: item.isIndex ? true : undefined,
      element: <VersionedComponentRenderer sitemapItem={item} />,
    };

    if (item.children && item.children.length > 0) {
      route.children = buildRoutes(item.children);
    }

    return route;
  });
}
