import { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';

interface Resource {
  id: string;
  x: number;
  y: number;
  targetCluster: number;
  progress: number;
}

export function ClusterFederationAnimation() {
  const [resources, setResources] = useState<Resource[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval>>();
  const resourceIdRef = useRef(0);

  const clusters = [
    { name: 'US East', x: 100, y: 250 },
    { name: 'US West', x: 300, y: 250 },
    { name: 'EU Central', x: 500, y: 250 },
  ];

  const federationX = 300;
  const federationY = 80;

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        const targetCluster = Math.floor(Math.random() * 3);
        const newResource: Resource = {
          id: `resource-${resourceIdRef.current++}`,
          x: federationX,
          y: federationY,
          targetCluster,
          progress: 0,
        };
        setResources((prev) => [...prev, newResource]);
      }, 2000);
    } else if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning]);

  useEffect(() => {
    const animationInterval = setInterval(() => {
      setResources((prev) =>
        prev
          .map((resource) => {
            if (resource.progress >= 1) return resource;
            return { ...resource, progress: resource.progress + 0.02 };
          })
          .filter((resource) => resource.progress < 1.2)
      );
    }, 50);

    return () => clearInterval(animationInterval);
  }, []);

  const getResourcePosition = (resource: Resource) => {
    const target = clusters[resource.targetCluster];
    const progress = Math.min(resource.progress, 1);
    return {
      x: federationX + (target.x - federationX) * progress,
      y: federationY + (target.y - federationY) * progress,
    };
  };

  return (
    <div className="w-full h-96 bg-harbor-surface rounded-lg border border-harbor-border p-6 relative overflow-hidden">
      <div className="mb-4">
        <button
          onClick={() => setIsRunning(!isRunning)}
          className="px-4 py-2 bg-fuchsia-600 text-white rounded hover:bg-fuchsia-700 transition-colors"
        >
          {isRunning ? 'Pause Federation' : 'Start Federation'}
        </button>
        <button
          onClick={() => {
            setResources([]);
            resourceIdRef.current = 0;
          }}
          className="ml-2 px-4 py-2 bg-harbor-border text-harbor-text rounded hover:bg-harbor-muted transition-colors"
        >
          Clear
        </button>
      </div>

      <svg className="w-full h-full">
        {/* Federation Controller */}
        <motion.g initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ duration: 0.5 }}>
          <rect x={federationX - 40} y={federationY - 30} width="80" height="60" fill="#D946EF" rx="4" opacity="0.9" />
          <text x={federationX} y={federationY} textAnchor="middle" fill="white" fontSize="12" fontWeight="bold">
            Federation
          </text>
          <text x={federationX} y={federationY + 15} textAnchor="middle" fill="white" fontSize="10">
            Controller
          </text>
        </motion.g>

        {/* Connection lines to clusters */}
        {clusters.map((cluster, idx) => (
          <motion.line
            key={cluster.name}
            x1={federationX}
            y1={federationY + 30}
            x2={cluster.x}
            y2={cluster.y - 30}
            stroke="#D946EF"
            strokeWidth="2"
            strokeDasharray="4 4"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1, delay: idx * 0.2 }}
          />
        ))}

        {/* Clusters */}
        {clusters.map((cluster, idx) => (
          <motion.g
            key={cluster.name}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, delay: idx * 0.2 + 0.3 }}
          >
            <rect x={cluster.x - 50} y={cluster.y - 30} width="100" height="60" fill="#059669" rx="4" opacity="0.8" />
            <text x={cluster.x} y={cluster.y} textAnchor="middle" fill="white" fontSize="12" fontWeight="bold">
              {cluster.name}
            </text>
            <text x={cluster.x} y={cluster.y + 15} textAnchor="middle" fill="white" fontSize="10">
              Cluster
            </text>
          </motion.g>
        ))}

        {/* Resources being synchronized */}
        {resources.map((resource) => {
          const pos = getResourcePosition(resource);
          return (
            <motion.g key={resource.id} initial={{ opacity: 0 }} animate={{ opacity: resource.progress < 1 ? 1 : 0 }}>
              <circle cx={pos.x} cy={pos.y} r="6" fill="#FBBF24" />
              <circle cx={pos.x} cy={pos.y} r="6" fill="#FBBF24" opacity="0.3">
                <animate attributeName="r" from="6" to="12" dur="1s" repeatCount="indefinite" />
                <animate attributeName="opacity" from="0.3" to="0" dur="1s" repeatCount="indefinite" />
              </circle>
            </motion.g>
          );
        })}
      </svg>

      <div className="absolute bottom-4 left-4 text-xs text-harbor-muted">
        <p>Federation controller synchronizes resources across all clusters</p>
        <p className="mt-1">Resources: {resources.length} in flight</p>
      </div>
    </div>
  );
}
