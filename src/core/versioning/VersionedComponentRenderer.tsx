import { Suspense } from 'react';
import type { SitemapItem } from '@core/sitemap/types';
import { useResolvedVersion } from './useResolvedVersion';
import { resolveComponent } from '@core/registry/registry';
import { TabbedLayout } from '@shared/layouts/TabbedLayout';

interface Props {
  sitemapItem: SitemapItem;
}

export function VersionedComponentRenderer({ sitemapItem }: Props) {
  const version = useResolvedVersion(sitemapItem);
  const Component = resolveComponent(sitemapItem.componentId, version);

  if (!Component) {
    return (
      <div style={{ padding: '2rem', color: '#ef4444' }}>
        <h3>Component Not Found</h3>
        <code>{sitemapItem.componentId}</code> is not registered in the component
        registry.
      </div>
    );
  }

  if (sitemapItem.children && sitemapItem.children.length > 0) {
    return (
      <Suspense fallback={<div className="loading">Loading...</div>}>
        <Component>
          <TabbedLayout item={sitemapItem} />
        </Component>
      </Suspense>
    );
  }

  return (
    <Suspense fallback={<div className="loading">Loading...</div>}>
      <Component />
    </Suspense>
  );
}
