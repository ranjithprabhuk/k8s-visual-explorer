import React, { Suspense } from 'react';
import { useParams } from 'react-router-dom';

const Ch1Overview = React.lazy(() => import('@/chapters/ch1-core'));
const Ch2Overview = React.lazy(() => import('@/chapters/ch2-control-plane'));
const Ch3Overview = React.lazy(() => import('@/chapters/ch3-node'));
const Ch4Overview = React.lazy(() => import('@/chapters/ch4-workloads'));
const Ch5Overview = React.lazy(() => import('@/chapters/ch5-networking'));
const Ch6Overview = React.lazy(() => import('@/chapters/ch6-storage'));
const Ch7Overview = React.lazy(() => import('@/chapters/ch7-security'));
const Ch8Overview = React.lazy(() => import('@/chapters/ch8-scaling'));
const Ch9Overview = React.lazy(() => import('@/chapters/ch9-scheduling'));
const Ch10Overview = React.lazy(() => import('@/chapters/ch10-observability'));
const Ch11Overview = React.lazy(() => import('@/chapters/ch11-extensions'));
const Ch12Overview = React.lazy(() => import('@/chapters/ch12-ecosystem'));
const Ch13Overview = React.lazy(() => import('@/chapters/ch13-multicluster'));

const overviewMap: Record<string, React.LazyExoticComponent<React.ComponentType>> = {
  '1': Ch1Overview,
  '2': Ch2Overview,
  '3': Ch3Overview,
  '4': Ch4Overview,
  '5': Ch5Overview,
  '6': Ch6Overview,
  '7': Ch7Overview,
  '8': Ch8Overview,
  '9': Ch9Overview,
  '10': Ch10Overview,
  '11': Ch11Overview,
  '12': Ch12Overview,
  '13': Ch13Overview,
};

function LazyFallback() {
  return (
    <div className="flex items-center justify-center h-64">
      <div className="animate-pulse text-harbor-muted">Loading...</div>
    </div>
  );
}

export default function ChapterOverviewPage() {
  const { chapterId } = useParams();
  const Overview = chapterId ? overviewMap[chapterId] : undefined;

  if (!Overview) {
    return (
      <div className="glass-panel p-6 text-center">
        <h2 className="text-lg font-bold text-harbor-muted mb-2">
          Coming Soon
        </h2>
        <p className="text-harbor-muted text-sm">
          This chapter is under construction. Check back later!
        </p>
      </div>
    );
  }

  return (
    <Suspense fallback={<LazyFallback />}>
      <Overview />
    </Suspense>
  );
}
