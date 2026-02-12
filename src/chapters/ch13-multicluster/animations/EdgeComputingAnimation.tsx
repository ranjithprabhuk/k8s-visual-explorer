import { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';

interface DataFlow {
  id: string;
  fromEdge: number;
  progress: number;
}

export function EdgeComputingAnimation() {
  const [dataFlows, setDataFlows] = useState<DataFlow[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval>>();
  const dataIdRef = useRef(0);

  const hubX = 300;
  const hubY = 200;
  const radius = 150;

  const edgeNodes = [
    { id: 0, name: 'Retail Store', angle: 0, icon: '🏪' },
    { id: 1, name: 'Cell Tower', angle: 72, icon: '📡' },
    { id: 2, name: 'Factory', angle: 144, icon: '🏭' },
    { id: 3, name: 'Hospital', angle: 216, icon: '🏥' },
    { id: 4, name: 'Warehouse', angle: 288, icon: '📦' },
  ].map((node) => ({
    ...node,
    x: hubX + radius * Math.cos((node.angle * Math.PI) / 180),
    y: hubY + radius * Math.sin((node.angle * Math.PI) / 180),
  }));

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        const fromEdge = Math.floor(Math.random() * 5);
        const newDataFlow: DataFlow = {
          id: `data-${dataIdRef.current++}`,
          fromEdge,
          progress: 0,
        };
        setDataFlows((prev) => [...prev, newDataFlow]);
      }, 1500);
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
      setDataFlows((prev) =>
        prev
          .map((flow) => {
            if (flow.progress >= 1) return flow;
            return { ...flow, progress: flow.progress + 0.015 };
          })
          .filter((flow) => flow.progress < 1.2)
      );
    }, 50);

    return () => clearInterval(animationInterval);
  }, []);

  const getDataPosition = (flow: DataFlow) => {
    const edge = edgeNodes[flow.fromEdge];
    const progress = Math.min(flow.progress, 1);
    return {
      x: edge.x + (hubX - edge.x) * progress,
      y: edge.y + (hubY - edge.y) * progress,
    };
  };

  return (
    <div className="w-full h-96 bg-harbor-surface rounded-lg border border-harbor-border p-6 relative overflow-hidden">
      <div className="mb-4">
        <button
          onClick={() => setIsRunning(!isRunning)}
          className="px-4 py-2 bg-fuchsia-600 text-white rounded hover:bg-fuchsia-700 transition-colors"
        >
          {isRunning ? 'Stop' : 'Start'} Edge Processing
        </button>
        <button
          onClick={() => {
            setDataFlows([]);
            dataIdRef.current = 0;
          }}
          className="ml-2 px-4 py-2 bg-harbor-border text-harbor-text rounded hover:bg-harbor-muted transition-colors"
        >
          Clear
        </button>
      </div>

      <svg className="w-full h-full">
        {/* Hub Cluster (Central) */}
        <motion.g initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ duration: 0.5, delay: 0.3 }}>
          <circle cx={hubX} cy={hubY} r="50" fill="#059669" opacity="0.2" />
          <rect x={hubX - 40} y={hubY - 30} width="80" height="60" fill="#059669" rx="4" opacity="0.9" />
          <text x={hubX} y={hubY - 5} textAnchor="middle" fill="white" fontSize="12" fontWeight="bold">
            Hub Cluster
          </text>
          <text x={hubX} y={hubY + 10} textAnchor="middle" fill="white" fontSize="10">
            Central K8s
          </text>
          <text x={hubX} y={hubY + 25} textAnchor="middle" fill="white" fontSize="9">
            Full Resources
          </text>
        </motion.g>

        {/* Connection lines from hub to edges */}
        {edgeNodes.map((node, idx) => (
          <motion.line
            key={node.id}
            x1={hubX}
            y1={hubY}
            x2={node.x}
            y2={node.y}
            stroke="#D946EF"
            strokeWidth="1"
            strokeDasharray="4 2"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.8, delay: idx * 0.1 }}
          />
        ))}

        {/* Edge Nodes */}
        {edgeNodes.map((node, idx) => (
          <motion.g
            key={node.id}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.4, delay: idx * 0.15 + 0.5 }}
          >
            {/* Edge cluster (smaller) */}
            <circle cx={node.x} cy={node.y} r="35" fill="#3B82F6" opacity="0.2" />
            <rect x={node.x - 25} y={node.y - 20} width="50" height="40" fill="#3B82F6" rx="3" opacity="0.9" />
            <text x={node.x} y={node.y - 5} textAnchor="middle" fontSize="16">
              {node.icon}
            </text>
            <text x={node.x} y={node.y + 10} textAnchor="middle" fill="white" fontSize="8">
              k3s
            </text>

            {/* Edge label */}
            <text x={node.x} y={node.y + 50} textAnchor="middle" fill="#3B82F6" fontSize="9" fontWeight="bold">
              {node.name}
            </text>
            <text x={node.x} y={node.y + 62} textAnchor="middle" fill="#6B7280" fontSize="8">
              Low Resources
            </text>
          </motion.g>
        ))}

        {/* Data flowing from edges to hub */}
        {dataFlows.map((flow) => {
          const pos = getDataPosition(flow);
          return (
            <motion.g key={flow.id} initial={{ opacity: 0 }} animate={{ opacity: flow.progress < 1 ? 1 : 0 }}>
              <circle cx={pos.x} cy={pos.y} r="5" fill="#FBBF24" />
              <circle cx={pos.x} cy={pos.y} r="5" fill="#FBBF24" opacity="0.4">
                <animate attributeName="r" from="5" to="12" dur="1s" repeatCount="indefinite" />
                <animate attributeName="opacity" from="0.4" to="0" dur="1s" repeatCount="indefinite" />
              </circle>
            </motion.g>
          );
        })}
      </svg>

      <div className="absolute bottom-4 left-4 text-xs text-harbor-muted">
        <p>Edge nodes process locally, sync results to central hub</p>
        <p className="mt-1">Data flows: {dataFlows.length} in transit</p>
      </div>
    </div>
  );
}
