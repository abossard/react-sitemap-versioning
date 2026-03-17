import type { SitemapConfig, SitemapItem } from './types';
import sitemapJson from '@/config/sitemap.json';

export function loadSitemap(): SitemapConfig {
  const config = sitemapJson as unknown as SitemapConfig;
  validateSitemap(config);
  return config;
}

function validateSitemap(config: SitemapConfig): void {
  const ids = new Set<string>();
  const walk = (items: SitemapItem[]) => {
    for (const item of items) {
      if (ids.has(item.id)) {
        throw new Error(`Duplicate sitemap ID: ${item.id}`);
      }
      ids.add(item.id);
      if (item.children) walk(item.children);
    }
  };
  walk(config.items);
}

export function flattenSitemap(items: SitemapItem[]): SitemapItem[] {
  return items.flatMap((item) => [
    item,
    ...(item.children ? flattenSitemap(item.children) : []),
  ]);
}
