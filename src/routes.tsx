import React, { Suspense } from 'react';
import { createHashRouter, RouterProvider } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import { ErrorBoundary } from '@/components/shared/ErrorBoundary';

import WorldMapPage from '@/pages/WorldMapPage';
import NotFoundPage from '@/pages/NotFoundPage';

const ChapterPage = React.lazy(() => import('@/pages/ChapterPage'));
const ConceptPage = React.lazy(() => import('@/pages/ConceptPage'));
const ChapterOverviewPage = React.lazy(
  () => import('@/pages/ChapterOverviewPage')
);

function LazyFallback() {
  return (
    <div className="flex items-center justify-center h-64">
      <div className="animate-pulse text-harbor-muted">Loading...</div>
    </div>
  );
}

const router = createHashRouter([
  {
    path: '/',
    element: <AppShell />,
    errorElement: <NotFoundPage />,
    children: [
      { index: true, element: <WorldMapPage /> },
      {
        path: 'chapter/:chapterId',
        element: (
          <ErrorBoundary>
            <Suspense fallback={<LazyFallback />}>
              <ChapterPage />
            </Suspense>
          </ErrorBoundary>
        ),
        children: [
          {
            index: true,
            element: (
              <Suspense fallback={<LazyFallback />}>
                <ChapterOverviewPage />
              </Suspense>
            ),
          },
          {
            path: ':conceptId',
            element: (
              <Suspense fallback={<LazyFallback />}>
                <ConceptPage />
              </Suspense>
            ),
          },
        ],
      },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);

export function AppRouter() {
  return <RouterProvider router={router} />;
}
