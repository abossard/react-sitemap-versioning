import type { RouteObject } from 'react-router';
import type { SitemapItem } from '@core/sitemap/types';
import { VersionedComponentRenderer } from '@core/versioning/VersionedComponentRenderer';

export function buildRoutes(items: SitemapItem[]): RouteObject[] {
  return items.flatMap((item) => {
    const element = <VersionedComponentRenderer sitemapItem={item} />;
    const children =
      item.children && item.children.length > 0
        ? buildRoutes(item.children)
        : undefined;

    // If isIndex AND has a path, generate both an index route (default)
    // and a named path route (for direct navigation like /dashboard)
    if (item.isIndex && item.path) {
      return [
        { index: true, element } as RouteObject,
        { path: item.path, element, children } as RouteObject,
      ];
    }

    if (item.isIndex) {
      return [{ index: true, element, children } as RouteObject];
    }

    return [{ path: item.path || undefined, element, children } as RouteObject];
  });
}
