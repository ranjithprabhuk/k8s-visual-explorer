import { ErrorBoundary } from '@/components/shared/ErrorBoundary';
import type { ReactNode } from 'react';

interface SceneContainerProps {
  children: ReactNode;
  fallback?: ReactNode;
}

export function SceneContainer({ children, fallback }: SceneContainerProps) {
  return (
    <ErrorBoundary
      fallback={
        fallback ?? (
          <div className="flex items-center justify-center h-full bg-harbor-bg border border-harbor-border rounded-xl p-8">
            <p className="text-harbor-muted text-sm">
              Could not load the scene. Your browser may not support WebGL.
            </p>
          </div>
        )
      }
    >
      {children}
    </ErrorBoundary>
  );
}
