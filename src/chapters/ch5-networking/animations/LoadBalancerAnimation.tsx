import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect, useRef } from 'react';

type TrafficState = {
  id: number;
  nodeIndex: number;
  stage: 'lb' | 'node' | 'pod';
};

export function LoadBalancerAnimation() {
  const [traffic, setTraffic] = useState<TrafficState[]>([]);
  const trafficIdRef = useRef(0);

  useEffect(() => {
    const interval = setInterval(() => {
      const nodeIndex = Math.floor(Math.random() * 3);
      const newTraffic: TrafficState = {
        id: trafficIdRef.current++,
        nodeIndex,
        stage: 'lb',
      };
      setTraffic((prev) => [...prev, newTraffic]);

      setTimeout(() => {
        setTraffic((prev) =>
          prev.map((t) => (t.id === newTraffic.id ? { ...t, stage: 'node' } : t))
        );
      }, 600);

      setTimeout(() => {
        setTraffic((prev) =>
          prev.map((t) => (t.id === newTraffic.id ? { ...t, stage: 'pod' } : t))
        );
      }, 1200);

      setTimeout(() => {
        setTraffic((prev) => prev.filter((t) => t.id !== newTraffic.id));
      }, 2000);
    }, 1500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-4 gap-6">
      {/* Cloud Provider Layer */}
      <motion.div
        className="text-[9px] text-harbor-muted bg-harbor-border/20 px-3 py-1 rounded-full"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        ☁️ Cloud Provider (AWS/GCP/Azure)
      </motion.div>

      <div className="flex flex-col gap-4 items-center">
        {/* External + Load Balancer */}
        <div className="flex items-center gap-4">
          <div className="flex flex-col items-center gap-2">
            <motion.div
              className="w-12 h-12 rounded-lg bg-harbor-border/30 border border-harbor-border flex items-center justify-center"
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <span className="text-lg">🌐</span>
            </motion.div>
            <span className="text-[8px] text-harbor-muted">Internet</span>
          </div>

          <motion.div
            className="text-pink-500 text-2xl"
            animate={{ x: [0, 5, 0] }}
            transition={{ duration: 1, repeat: Infinity }}
          >
            →
          </motion.div>

          {/* Load Balancer */}
          <div className="flex flex-col items-center gap-2">
            <motion.div
              className="w-16 h-16 rounded-lg bg-pink-500/20 border-2 border-pink-500 flex flex-col items-center justify-center"
              animate={{
                borderColor: ['#EC4899', '#F472B6', '#EC4899'],
                boxShadow: [
                  '0 0 0 0 rgba(236, 72, 153, 0.4)',
                  '0 0 0 8px rgba(236, 72, 153, 0)',
                  '0 0 0 0 rgba(236, 72, 153, 0)',
                ],
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <span className="text-2xl">⚖️</span>
              <span className="text-[7px] text-pink-400 font-mono">LB</span>
            </motion.div>
            <span className="text-[8px] text-harbor-muted">Load Balancer</span>
            <span className="text-[7px] text-pink-400 font-mono">203.0.113.50</span>
          </div>
        </div>

        {/* Nodes and Pods */}
        <div className="flex gap-4 mt-4">
          {[0, 1, 2].map((nodeIndex) => (
            <motion.div
              key={nodeIndex}
              className="w-24 h-32 rounded-lg border border-harbor-border bg-harbor-border/10 p-2 flex flex-col gap-2"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: nodeIndex * 0.2 }}
            >
              <div className="flex items-center gap-1">
                <span className="text-xs">🖥️</span>
                <span className="text-[7px] text-harbor-muted">Node{nodeIndex + 1}</span>
              </div>
              <motion.div
                className="flex-1 rounded bg-harbor-border/30 border border-harbor-border flex items-center justify-center"
                animate={
                  traffic.some((t) => t.nodeIndex === nodeIndex && t.stage === 'pod')
                    ? { scale: [1, 1.1, 1], borderColor: ['#64748b', '#EC4899', '#64748b'] }
                    : {}
                }
                transition={{ duration: 0.3 }}
              >
                <span className="text-xl">📦</span>
              </motion.div>
              <span className="text-[7px] text-center text-harbor-muted font-mono">Pod</span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Animated Traffic */}
      <div className="absolute inset-0 pointer-events-none">
        <AnimatePresence>
          {traffic.map((t) => {
            const nodeX = 180 + t.nodeIndex * 100;
            const positions = {
              lb: { x: 200, y: 130 },
              node: { x: nodeX, y: 180 },
              pod: { x: nodeX, y: 220 },
            };
            const pos = positions[t.stage];
            return (
              <motion.div
                key={t.id}
                className="absolute w-2.5 h-2.5 rounded-full bg-pink-500 shadow-lg"
                initial={{ x: positions.lb.x, y: positions.lb.y }}
                animate={{ x: pos.x, y: pos.y }}
                exit={{ opacity: 0, scale: 0 }}
                transition={{ duration: 0.4 }}
              />
            );
          })}
        </AnimatePresence>
      </div>

      <motion.p
        className="text-[10px] text-harbor-muted text-center max-w-md"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        LoadBalancer provisions a cloud provider load balancer with a public IP. Traffic is distributed across nodes and then to pods.
      </motion.p>
    </div>
  );
}
