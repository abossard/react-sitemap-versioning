export type UserRole = 'user' | 'developer' | 'admin';
export type ComponentVersion = 'v1' | 'v2';

export interface SitemapItem {
  id: string;
  label: string;
  path: string;
  icon?: string;
  componentId: string;
  versions?: ComponentVersion[];
  defaultVersion?: ComponentVersion;
  visibleTo?: UserRole[];
  v2Roles?: UserRole[];
  children?: SitemapItem[];
  isIndex?: boolean;
}

export interface SitemapConfig {
  appTitle: string;
  appDescription: string;
  items: SitemapItem[];
}
