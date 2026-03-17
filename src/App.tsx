import { RouterProvider } from 'react-router';
import { createAppRouter } from '@core/router/create-app-router';

const router = createAppRouter();

export function App() {
  return <RouterProvider router={router} />;
}
