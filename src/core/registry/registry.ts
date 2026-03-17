import type { ComponentType, PropsWithChildren } from 'react';
import type { ComponentVersion } from '@core/sitemap/types';
import type { ComponentEntry, ComponentRegistry } from './types';

const registry: ComponentRegistry = {};

export function registerComponent(
  componentId: string,
  displayName: string,
  versions: Partial<Record<ComponentVersion, ComponentType<PropsWithChildren>>>,
  category?: string,
  description?: string,
): void {
  registry[componentId] = { versions, displayName, category, description };
}

export function resolveComponent(
  componentId: string,
  version: ComponentVersion = 'v1',
): ComponentType<PropsWithChildren> | null {
  const entry = registry[componentId];
  if (!entry) return null;
  return entry.versions[version] ?? entry.versions['v1'] ?? null;
}

export function getAllComponents(): ComponentRegistry {
  return { ...registry };
}

export function getComponentEntry(componentId: string): ComponentEntry | null {
  return registry[componentId] ?? null;
}
