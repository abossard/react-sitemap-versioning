import { Suspense, type ReactNode } from 'react';
import { getAllComponents } from '@core/registry/registry';
import type { ComponentVersion } from '@core/sitemap/types';
import './ShowcasePage.css';

interface ShowcasePageProps {
  standalone?: boolean;
  children?: ReactNode;
}

export function ShowcasePage({ standalone }: ShowcasePageProps) {
  const allComponents = getAllComponents();

  // Group by category
  const grouped = Object.entries(allComponents).reduce(
    (acc, [id, entry]) => {
      const category = entry.category || 'Uncategorized';
      if (!acc[category]) acc[category] = [];
      acc[category].push({ id, ...entry });
      return acc;
    },
    {} as Record<string, Array<{ id: string } & (typeof allComponents)[string]>>,
  );

  return (
    <div className={`showcase ${standalone ? 'showcase--standalone' : ''}`}>
      <div className="showcase__header">
        <h1>🧪 Component Showcase</h1>
        <p>All registered components rendered with every available version. Use this page for visual regression testing and component review.</p>
      </div>

      {Object.entries(grouped)
        .filter(([cat]) => cat !== 'Layouts' && cat !== 'Dev Tools')
        .map(([category, components]) => (
          <section key={category} className="showcase__category">
            <h2 className="showcase__category-title">{category}</h2>

            {components.map(({ id, displayName, versions, description }) => (
              <article key={id} className="showcase__component" data-testid={`showcase-${id}`}>
                <div className="showcase__component-header">
                  <h3>{displayName}</h3>
                  <code className="showcase__id">{id}</code>
                  {description && <p className="showcase__desc">{description}</p>}
                </div>

                <div className="showcase__versions">
                  {(Object.entries(versions) as [ComponentVersion, React.ComponentType][]).map(
                    ([version, Component]) => (
                      <div key={version} className="showcase__version-panel" data-testid={`showcase-${id}-${version}`}>
                        <div className="showcase__version-label">{version.toUpperCase()}</div>
                        <div className="showcase__render-area">
                          <Suspense fallback={<div>Loading...</div>}>
                            <Component />
                          </Suspense>
                        </div>
                      </div>
                    ),
                  )}
                </div>
              </article>
            ))}
          </section>
        ))}
    </div>
  );
}
