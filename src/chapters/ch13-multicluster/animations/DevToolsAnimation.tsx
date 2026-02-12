import { useState } from 'react';
import { motion } from 'motion/react';

type Tool = 'minikube' | 'kind' | 'k3d';

interface ClusterState {
  tool: Tool;
  status: 'stopped' | 'starting' | 'running' | 'deploying';
  pods: number;
}

export function DevToolsAnimation() {
  const [clusters, setClusters] = useState<Record<Tool, ClusterState>>({
    minikube: { tool: 'minikube', status: 'stopped', pods: 0 },
    kind: { tool: 'kind', status: 'stopped', pods: 0 },
    k3d: { tool: 'k3d', status: 'stopped', pods: 0 },
  });

  const tools = [
    {
      id: 'minikube' as Tool,
      name: 'Minikube',
      description: 'Single-node VM',
      color: '#F59E0B',
      x: 100,
      y: 200,
    },
    {
      id: 'kind' as Tool,
      name: 'Kind',
      description: 'Multi-node Docker',
      color: '#8B5CF6',
      x: 300,
      y: 200,
    },
    {
      id: 'k3d' as Tool,
      name: 'k3d',
      description: 'k3s in Docker',
      color: '#10B981',
      x: 500,
      y: 200,
    },
  ];

  const startCluster = (tool: Tool) => {
    setClusters((prev) => ({
      ...prev,
      [tool]: { ...prev[tool], status: 'starting' },
    }));

    setTimeout(() => {
      setClusters((prev) => ({
        ...prev,
        [tool]: { ...prev[tool], status: 'running' },
      }));
    }, 1000);
  };

  const deployPods = (tool: Tool) => {
    if (clusters[tool].status !== 'running') return;

    setClusters((prev) => ({
      ...prev,
      [tool]: { ...prev[tool], status: 'deploying' },
    }));

    setTimeout(() => {
      setClusters((prev) => ({
        ...prev,
        [tool]: {
          ...prev[tool],
          status: 'running',
          pods: prev[tool].pods + 3,
        },
      }));
    }, 800);
  };

  const stopCluster = (tool: Tool) => {
    setClusters((prev) => ({
      ...prev,
      [tool]: { tool, status: 'stopped', pods: 0 },
    }));
  };

  return (
    <div className="w-full h-96 bg-harbor-surface rounded-lg border border-harbor-border p-6 relative overflow-hidden">
      <div className="mb-4">
        <h3 className="text-sm font-semibold text-harbor-text mb-2">Local Development Workbench</h3>
        <p className="text-xs text-harbor-muted">Click clusters to start/stop, deploy to test workloads</p>
      </div>

      <svg className="w-full h-full">
        {/* Workbench surface */}
        <rect x="20" y="320" width="560" height="10" fill="#94A3B8" opacity="0.3" />
        <rect x="20" y="330" width="560" height="5" fill="#64748B" opacity="0.2" />

        {/* Tools on workbench */}
        {tools.map((tool, idx) => {
          const state = clusters[tool.id];
          const isActive = state.status !== 'stopped';

          return (
            <motion.g
              key={tool.id}
              initial={{ y: -50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: idx * 0.2 }}
            >
              {/* Tool container */}
              <rect
                x={tool.x - 60}
                y={tool.y - 40}
                width="120"
                height="120"
                fill={tool.color}
                opacity={isActive ? 0.2 : 0.1}
                rx="6"
                stroke={tool.color}
                strokeWidth={isActive ? 2 : 1}
              />

              {/* Tool icon/cluster */}
              <rect
                x={tool.x - 40}
                y={tool.y - 20}
                width="80"
                height="60"
                fill={tool.color}
                opacity={isActive ? 0.9 : 0.4}
                rx="4"
              />
              <text x={tool.x} y={tool.y} textAnchor="middle" fill="white" fontSize="12" fontWeight="bold">
                {tool.name}
              </text>
              <text x={tool.x} y={tool.y + 15} textAnchor="middle" fill="white" fontSize="9">
                {tool.description}
              </text>

              {/* Status indicator */}
              <circle
                cx={tool.x + 35}
                cy={tool.y - 35}
                r="5"
                fill={
                  state.status === 'running' || state.status === 'deploying'
                    ? '#10B981'
                    : state.status === 'starting'
                      ? '#F59E0B'
                      : '#6B7280'
                }
              >
                {(state.status === 'starting' || state.status === 'deploying') && (
                  <animate attributeName="opacity" values="1;0.3;1" dur="1s" repeatCount="indefinite" />
                )}
              </circle>

              {/* Pods */}
              {state.pods > 0 &&
                Array.from({ length: Math.min(state.pods, 6) }).map((_, podIdx) => (
                  <motion.circle
                    key={podIdx}
                    cx={tool.x - 30 + (podIdx % 3) * 20}
                    cy={tool.y + 35 + Math.floor(podIdx / 3) * 15}
                    r="5"
                    fill="#FBBF24"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                ))}

              {/* Tool name and status */}
              <text x={tool.x} y={tool.y + 95} textAnchor="middle" fill={tool.color} fontSize="11" fontWeight="bold">
                {tool.name}
              </text>
              <text x={tool.x} y={tool.y + 108} textAnchor="middle" fill="#6B7280" fontSize="8">
                {state.status === 'stopped'
                  ? 'Stopped'
                  : state.status === 'starting'
                    ? 'Starting...'
                    : state.status === 'deploying'
                      ? 'Deploying...'
                      : `Running (${state.pods} pods)`}
              </text>
            </motion.g>
          );
        })}
      </svg>

      {/* Control buttons */}
      <div className="absolute top-16 right-6 space-y-2">
        {tools.map((tool) => {
          const state = clusters[tool.id];
          return (
            <div key={tool.id} className="flex gap-2 items-center">
              <span className="text-xs text-harbor-muted w-16">{tool.name}:</span>
              <button
                onClick={() => startCluster(tool.id)}
                disabled={state.status !== 'stopped'}
                className="px-2 py-1 text-xs bg-green-600 text-white rounded hover:bg-green-700 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Start
              </button>
              <button
                onClick={() => deployPods(tool.id)}
                disabled={state.status !== 'running'}
                className="px-2 py-1 text-xs bg-fuchsia-600 text-white rounded hover:bg-fuchsia-700 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Deploy
              </button>
              <button
                onClick={() => stopCluster(tool.id)}
                disabled={state.status === 'stopped'}
                className="px-2 py-1 text-xs bg-red-600 text-white rounded hover:bg-red-700 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Stop
              </button>
            </div>
          );
        })}
      </div>

      <div className="absolute bottom-4 left-4 text-xs text-harbor-muted">
        <p>Local development tools create disposable clusters on your machine</p>
        <p className="mt-1">Test your deployments before pushing to production</p>
      </div>
    </div>
  );
}
