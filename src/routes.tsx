import type { ReactElement } from 'react';
import { Home } from './pages/Home';
import { NotFound } from './pages/NotFound';

export interface Route {
  path: string;
  element: ReactElement;
  meta?: {
    title?: string;
    description?: string;
  };
}

export const routes: Route[] = [
  { path: '/', element: <Home />, meta: { title: 'Daystrom Labs: open-source tech for the public good' } },
  { path: '/404', element: <NotFound />, meta: { title: 'Page not found · Daystrom Labs' } }
];
