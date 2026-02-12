import { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';

interface NodeMetrics {
  id: number;
  name: string;
  cpu: number;
  memory: number;
}

export const MetricsServerAnimation = () => {
  const [nodes, setNodes] = useState<NodeMetrics[]>([
    { id: 1, name: 'node-1', cpu: 45, memory: 60 },
    { id: 2, name: 'node-2', cpu: 72, memory: 55 },
    { id: 3, name: 'node-3', cpu: 38, memory: 80 },
  ]);
  const [isCollecting, setIsCollecting] = useState(false);
  const [lastUpdate, setLastUpdate] = useState(Date.now());
  const collectTimerRef = useRef<ReturnType<typeof setTimeout>>();
  const updateTimerRef = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => {
    const collect = () => {
      setIsCollecting(true);

      collectTimerRef.current = setTimeout(() => {
        setNodes((prev) =>
          prev.map((node) => ({
            ...node,
            cpu: Math.max(10, Math.min(95, node.cpu + (Math.random() - 0.5) * 20)),
            memory: Math.max(10, Math.min(95, node.memory + (Math.random() - 0.5) * 15)),
          }))
        );
        setLastUpdate(Date.now());
        setIsCollecting(false);
      }, 1000);
    };

    const interval = setInterval(collect, 3000);
    collect();

    return () => {
      clearInterval(interval);
      if (collectTimerRef.current) clearTimeout(collectTimerRef.current);
    };
  }, []);

  useEffect(() => {
    return () => {
      if (updateTimerRef.current) clearTimeout(updateTimerRef.current);
    };
  }, []);

  const getColor = (value: number) => {
    if (value < 50) return 'text-green-400';
    if (value < 80) return 'text-yellow-400';
    return 'text-red-400';
  };

  const getBarColor = (value: number) => {
    if (value < 50) return 'bg-green-500';
    if (value < 80) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  return (
    <div className="flex flex-col items-center justify-center h-full space-y-6 p-4">
      <div className="text-center">
        <h3 className="text-lg font-semibold text-harbor-text flex items-center justify-center gap-2">
          <span>📊</span>
          <span>Metrics Server Dashboard</span>
        </h3>
        <p className="text-xs text-harbor-muted mt-1">Real-time cluster metrics collection</p>
      </div>

      <div className="relative">
        <div className="grid grid-cols-3 gap-4">
          {nodes.map((node) => (
            <motion.div
              key={node.id}
              className="bg-harbor-surface border border-harbor-border rounded-lg p-4 w-40"
              animate={isCollecting ? { scale: [1, 0.98, 1] } : {}}
            >
              <div className="text-center mb-3">
                <div className="text-2xl mb-1">🖥️</div>
                <div className="text-xs font-semibold text-harbor-text">{node.name}</div>
              </div>

              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-[10px] mb-1">
                    <span className="text-harbor-muted">CPU</span>
                    <span className={getColor(node.cpu)}>{Math.round(node.cpu)}%</span>
                  </div>
                  <div className="h-2 bg-harbor-border rounded-full overflow-hidden">
                    <motion.div
                      className={`h-full ${getBarColor(node.cpu)}`}
                      animate={{ width: `${node.cpu}%` }}
                      transition={{ duration: 0.5 }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-[10px] mb-1">
                    <span className="text-harbor-muted">Memory</span>
                    <span className={getColor(node.memory)}>{Math.round(node.memory)}%</span>
                  </div>
                  <div className="h-2 bg-harbor-border rounded-full overflow-hidden">
                    <motion.div
                      className={`h-full ${getBarColor(node.memory)}`}
                      animate={{ width: `${node.memory}%` }}
                      transition={{ duration: 0.5 }}
                    />
                  </div>
                </div>
              </div>

              <motion.div
                className="absolute top-0 left-0 right-0 h-0.5 bg-purple-500"
                initial={{ scaleX: 0 }}
                animate={isCollecting ? { scaleX: 1 } : { scaleX: 0 }}
                transition={{ duration: 0.3 }}
              />
            </motion.div>
          ))}
        </div>

        {isCollecting && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="absolute -bottom-12 left-1/2 transform -translate-x-1/2 text-xs text-purple-400 flex items-center gap-2"
          >
            <motion.div
              className="w-2 h-2 bg-purple-500 rounded-full"
              animate={{ scale: [1, 1.5, 1] }}
              transition={{ duration: 0.8, repeat: Infinity }}
            />
            Scraping metrics...
          </motion.div>
        )}
      </div>

      <div className="bg-harbor-surface p-3 rounded-lg w-full max-w-md">
        <div className="space-y-1 text-xs">
          <div className="flex justify-between">
            <span className="text-harbor-muted">Collection Interval:</span>
            <span className="text-harbor-text">60s</span>
          </div>
          <div className="flex justify-between">
            <span className="text-harbor-muted">Last Updated:</span>
            <span className="text-harbor-text">{Math.floor((Date.now() - lastUpdate) / 1000)}s ago</span>
          </div>
          <div className="flex justify-between">
            <span className="text-harbor-muted">Storage:</span>
            <span className="text-harbor-text">In-memory (no history)</span>
          </div>
          <div className="flex justify-between">
            <span className="text-harbor-muted">API:</span>
            <span className="text-harbor-text">metrics.k8s.io/v1beta1</span>
          </div>
        </div>
      </div>
    </div>
  );
};
