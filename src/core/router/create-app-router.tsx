import { createBrowserRouter } from 'react-router';
import type { RouteObject } from 'react-router';
import { loadSitemap } from '@core/sitemap/loader';
import { buildRoutes } from './route-builder';
import { AppLayout } from '@shared/layouts/AppLayout';
import { ShowcasePage } from '@features/dev-tools/ShowcasePage';

export function createAppRouter() {
  const sitemap = loadSitemap();

  const appRoutes: RouteObject[] = [
    {
      path: '/',
      element: <AppLayout sitemap={sitemap} />,
      children: [
        ...buildRoutes(sitemap.items),
        {
          path: '*',
          element: (
            <div style={{ padding: '2rem', textAlign: 'center' }}>
              <h2>404 — Page Not Found</h2>
              <p>The requested page does not exist in the sitemap.</p>
            </div>
          ),
        },
      ],
    },
    {
      path: '/showcase-standalone',
      element: <ShowcasePage standalone />,
    },
  ];

  return createBrowserRouter(appRoutes);
}
