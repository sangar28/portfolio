import { lazy } from 'react';
import { createBrowserRouter } from 'react-router-dom';
import { LazyRoute } from '../components/common/LazyRouteBoundary';
import { RootLayout } from '../components/layout/RootLayout';
import { HomePage } from '../pages/HomePage';

const ProjectsPage = lazy(() => import('../pages/ProjectsPage'));
const ProjectDetailsPage = lazy(() => import('../pages/ProjectDetailsPage'));
const NotFoundPage = lazy(() => import('../pages/NotFoundPage'));

export const routes = [
  {
    path: '/',
    element: <RootLayout />,
    children: [
      { index: true, element: <HomePage /> },
      {
        path: 'projects',
        element: (
          <LazyRoute>
            <ProjectsPage />
          </LazyRoute>
        ),
      },
      {
        path: 'projects/:slug',
        element: (
          <LazyRoute>
            <ProjectDetailsPage />
          </LazyRoute>
        ),
      },
      {
        path: '*',
        element: (
          <LazyRoute>
            <NotFoundPage />
          </LazyRoute>
        ),
      },
    ],
  },
];

export const router = createBrowserRouter(routes);
