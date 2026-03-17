import { useSearchParams } from 'react-router';
import { useAppStore } from '@core/store/app-store';
import type { ComponentVersion, SitemapItem } from '@core/sitemap/types';

export function useResolvedVersion(item: SitemapItem): ComponentVersion {
  const [searchParams] = useSearchParams();
  const userRole = useAppStore((s) => s.user.role);

  // 1. Query string override (?version=v2)
  const qsVersion = searchParams.get('version') as ComponentVersion | null;
  if (qsVersion && item.versions?.includes(qsVersion)) {
    return qsVersion;
  }

  // 2. Role-based default
  if (item.v2Roles?.includes(userRole) && item.versions?.includes('v2')) {
    return 'v2';
  }

  // 3. Sitemap default
  if (item.defaultVersion) {
    return item.defaultVersion;
  }

  return 'v1';
}
