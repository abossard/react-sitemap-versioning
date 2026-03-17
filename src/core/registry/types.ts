import type { ComponentType, PropsWithChildren } from 'react';
import type { ComponentVersion } from '@core/sitemap/types';

export interface ComponentEntry {
  versions: Partial<Record<ComponentVersion, ComponentType<PropsWithChildren>>>;
  displayName: string;
  category?: string;
  description?: string;
}

export type ComponentRegistry = Record<string, ComponentEntry>;
