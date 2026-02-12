import { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';

interface Ferry {
  id: string;
  fromCluster: number;
  toCluster: number;
  progress: number;
}

export function MultiClusterServicesAnimation() {
  const [ferries, setFerries] = useState<Ferry[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval>>();
  const ferryIdRef = useRef(0);

  const clusters = [
    { name: 'Cluster A', x: 150, y: 200, hasService: true },
    { name: 'Cluster B', x: 450, y: 200, hasService: false },
  ];

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        const fromCluster = Math.random() > 0.5 ? 0 : 1;
        const toCluster = fromCluster === 0 ? 1 : 0;
        const newFerry: Ferry = {
          id: `ferry-${ferryIdRef.current++}`,
          fromCluster,
          toCluster,
          progress: 0,
        };
        setFerries((prev) => [...prev, newFerry]);
      }, 2500);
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
      setFerries((prev) =>
        prev
          .map((ferry) => {
            if (ferry.progress >= 1) return ferry;
            return { ...ferry, progress: ferry.progress + 0.015 };
          })
          .filter((ferry) => ferry.progress < 1.2)
      );
    }, 50);

    return () => clearInterval(animationInterval);
  }, []);

  const getFerryPosition = (ferry: Ferry) => {
    const from = clusters[ferry.fromCluster];
    const to = clusters[ferry.toCluster];
    const progress = Math.min(ferry.progress, 1);
    return {
      x: from.x + (to.x - from.x) * progress,
      y: from.y + (to.y - from.y) * progress,
    };
  };

  return (
    <div className="w-full h-96 bg-harbor-surface rounded-lg border border-harbor-border p-6 relative overflow-hidden">
      <div className="mb-4">
        <button
          onClick={() => setIsRunning(!isRunning)}
          className="px-4 py-2 bg-fuchsia-600 text-white rounded hover:bg-fuchsia-700 transition-colors"
        >
          {isRunning ? 'Stop Traffic' : 'Start Traffic'}
        </button>
        <button
          onClick={() => {
            setFerries([]);
            ferryIdRef.current = 0;
          }}
          className="ml-2 px-4 py-2 bg-harbor-border text-harbor-text rounded hover:bg-harbor-muted transition-colors"
        >
          Clear
        </button>
      </div>

      <svg className="w-full h-full">
        {/* Water/network background */}
        <rect x="0" y="150" width="600" height="120" fill="#0EA5E9" opacity="0.1" />

        {/* Ferry route line */}
        <motion.line
          x1={clusters[0].x}
          y1={clusters[0].y}
          x2={clusters[1].x}
          y2={clusters[1].y}
          stroke="#0EA5E9"
          strokeWidth="3"
          strokeDasharray="8 4"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.5 }}
        />

        {/* Clusters */}
        {clusters.map((cluster, idx) => (
          <motion.g
            key={cluster.name}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, delay: idx * 0.3 }}
          >
            {/* Cluster island */}
            <circle cx={cluster.x} cy={cluster.y} r="60" fill="#10B981" opacity="0.3" />
            <rect x={cluster.x - 45} y={cluster.y - 25} width="90" height="50" fill="#059669" rx="4" opacity="0.9" />
            <text x={cluster.x} y={cluster.y - 5} textAnchor="middle" fill="white" fontSize="12" fontWeight="bold">
              {cluster.name}
            </text>

            {/* Service indicator */}
            {cluster.hasService && (
              <g>
                <rect x={cluster.x - 20} y={cluster.y + 10} width="40" height="15" fill="#D946EF" rx="2" />
                <text x={cluster.x} y={cluster.y + 20} textAnchor="middle" fill="white" fontSize="10">
                  Service
                </text>
              </g>
            )}

            {/* DNS label */}
            <text x={cluster.x} y={cluster.y + 50} textAnchor="middle" fill="#0EA5E9" fontSize="9">
              {cluster.name.toLowerCase()}.svc.clusterset.local
            </text>
          </motion.g>
        ))}

        {/* Ferries (service requests) */}
        {ferries.map((ferry) => {
          const pos = getFerryPosition(ferry);
          return (
            <motion.g key={ferry.id} initial={{ opacity: 0 }} animate={{ opacity: ferry.progress < 1 ? 1 : 0 }}>
              {/* Ferry boat */}
              <path
                d={`M ${pos.x - 10} ${pos.y} L ${pos.x + 10} ${pos.y} L ${pos.x + 8} ${pos.y + 8} L ${pos.x - 8} ${pos.y + 8} Z`}
                fill="#FBBF24"
                stroke="#F59E0B"
                strokeWidth="1"
              />
              {/* Wake effect */}
              <circle cx={pos.x} cy={pos.y} r="8" fill="#FBBF24" opacity="0.2">
                <animate attributeName="r" from="8" to="16" dur="1.5s" repeatCount="indefinite" />
                <animate attributeName="opacity" from="0.2" to="0" dur="1.5s" repeatCount="indefinite" />
              </circle>
            </motion.g>
          );
        })}
      </svg>

      <div className="absolute bottom-4 left-4 text-xs text-harbor-muted">
        <p>Services in one cluster are accessible from another via multi-cluster DNS</p>
        <p className="mt-1">Active requests: {ferries.length}</p>
      </div>
    </div>
  );
}
