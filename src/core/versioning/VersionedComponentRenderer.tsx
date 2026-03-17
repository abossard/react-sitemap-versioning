import { Suspense, useState } from 'react';
import type { SitemapItem, ComponentVersion } from '@core/sitemap/types';
import { useResolvedVersion } from './useResolvedVersion';
import { resolveComponent, getComponentEntry } from '@core/registry/registry';
import { TabbedLayout } from '@shared/layouts/TabbedLayout';
import { useAppStore } from '@core/store/app-store';

interface Props {
  sitemapItem: SitemapItem;
}

type ViewMode = 'split' | ComponentVersion;

export function VersionedComponentRenderer({ sitemapItem }: Props) {
  const version = useResolvedVersion(sitemapItem);
  const userRole = useAppStore((s) => s.user.role);
  const hasMultipleVersions = sitemapItem.versions && sitemapItem.versions.length > 1;
  const isDev = userRole === 'developer' || userRole === 'admin';
  const showAllVersions = isDev && hasMultipleVersions;

  const [viewMode, setViewMode] = useState<ViewMode>('split');

  // Layout items with children — no side-by-side needed
  if (sitemapItem.children && sitemapItem.children.length > 0) {
    const Component = resolveComponent(sitemapItem.componentId, version);
    if (!Component) return <NotFound componentId={sitemapItem.componentId} />;
    return (
      <Suspense fallback={<div className="loading">Loading...</div>}>
        <Component>
          <TabbedLayout item={sitemapItem} />
        </Component>
      </Suspense>
    );
  }

  // Developer/admin: show version controls
  if (showAllVersions) {
    const entry = getComponentEntry(sitemapItem.componentId);
    if (!entry) return <NotFound componentId={sitemapItem.componentId} />;

    const versions = sitemapItem.versions!;
    const isMaximized = viewMode !== 'split';

    return (
      <div>
        <div className="version-split-header">
          <span>Viewing as <strong>{userRole}</strong> · Active for users: <span className="version-split-active">{version.toUpperCase()}</span></span>
          <div className="version-split-controls">
            <button
              className={`version-split-btn ${viewMode === 'split' ? 'version-split-btn--active' : ''}`}
              onClick={() => setViewMode('split')}
              title="Side-by-side"
            >
              ▥ Split
            </button>
            {versions.map((v) => (
              <button
                key={v}
                className={`version-split-btn ${viewMode === v ? 'version-split-btn--active' : ''}`}
                onClick={() => setViewMode(v as ComponentVersion)}
                title={`Maximize ${v.toUpperCase()}`}
              >
                ⤢ {v.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        {isMaximized ? (
          <div className="version-maximized">
            <div className="version-maximized__label">
              {viewMode.toUpperCase()}
              {viewMode === version && <span className="version-split__current">← active for users</span>}
            </div>
            <div className="version-maximized__content">
              <Suspense fallback={<div className="loading">Loading...</div>}>
                {(() => {
                  const Comp = resolveComponent(sitemapItem.componentId, viewMode as ComponentVersion);
                  return Comp ? <Comp /> : null;
                })()}
              </Suspense>
            </div>
          </div>
        ) : (
          <div className="version-split" style={{ gridTemplateColumns: `repeat(${versions.length}, 1fr)` }}>
            {versions.map((v) => {
              const Comp = resolveComponent(sitemapItem.componentId, v as ComponentVersion);
              if (!Comp) return null;
              return (
                <div key={v} className={`version-split__panel ${v === version ? 'version-split__panel--active' : ''}`}>
                  <div className="version-split__label">
                    <span>
                      {v.toUpperCase()}
                      {v === version && <span className="version-split__current">← active</span>}
                    </span>
                    <button
                      className="version-split__maximize"
                      onClick={() => setViewMode(v as ComponentVersion)}
                      title={`Maximize ${v.toUpperCase()}`}
                    >
                      ⤢
                    </button>
                  </div>
                  <div className="version-split__content">
                    <Suspense fallback={<div className="loading">Loading...</div>}>
                      <Comp />
                    </Suspense>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  // Normal user: single version
  const Component = resolveComponent(sitemapItem.componentId, version);
  if (!Component) return <NotFound componentId={sitemapItem.componentId} />;

  return (
    <Suspense fallback={<div className="loading">Loading...</div>}>
      <Component />
    </Suspense>
  );
}

function NotFound({ componentId }: { componentId: string }) {
  return (
    <div style={{ padding: '2rem', color: '#ef4444' }}>
      <h3>Component Not Found</h3>
      <code>{componentId}</code> is not registered in the component registry.
    </div>
  );
}
