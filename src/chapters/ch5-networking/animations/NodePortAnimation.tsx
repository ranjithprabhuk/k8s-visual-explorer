import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect, useRef } from 'react';

type RequestState = {
  id: number;
  stage: 'external' | 'node' | 'service' | 'pod';
};

export function NodePortAnimation() {
  const [requests, setRequests] = useState<RequestState[]>([]);
  const requestIdRef = useRef(0);

  useEffect(() => {
    const interval = setInterval(() => {
      const newRequest: RequestState = {
        id: requestIdRef.current++,
        stage: 'external',
      };
      setRequests((prev) => [...prev, newRequest]);

      setTimeout(() => {
        setRequests((prev) =>
          prev.map((r) => (r.id === newRequest.id ? { ...r, stage: 'node' } : r))
        );
      }, 400);

      setTimeout(() => {
        setRequests((prev) =>
          prev.map((r) => (r.id === newRequest.id ? { ...r, stage: 'service' } : r))
        );
      }, 1000);

      setTimeout(() => {
        setRequests((prev) =>
          prev.map((r) => (r.id === newRequest.id ? { ...r, stage: 'pod' } : r))
        );
      }, 1600);

      setTimeout(() => {
        setRequests((prev) => prev.filter((r) => r.id !== newRequest.id));
      }, 2400);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-4 gap-6">
      <div className="flex items-center gap-6">
        {/* External Traffic */}
        <div className="flex flex-col items-center gap-2">
          <motion.div
            className="w-12 h-12 rounded-lg bg-harbor-border/30 border border-harbor-border flex items-center justify-center"
            animate={{ scale: [1, 1.08, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <span className="text-lg">🌐</span>
          </motion.div>
          <span className="text-[8px] text-harbor-muted">External</span>
          <span className="text-[7px] text-harbor-muted">203.0.113.45</span>
        </div>

        {/* Arrow */}
        <motion.div
          className="text-pink-500 text-2xl"
          animate={{ x: [0, 5, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          →
        </motion.div>

        {/* Node with Port */}
        <div className="relative">
          <div className="w-48 h-40 rounded-lg border-2 border-pink-500 bg-pink-500/10 p-3 flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <span className="text-lg">🖥️</span>
              <div className="flex-1">
                <div className="text-[9px] text-harbor-text font-semibold">Node</div>
                <div className="text-[7px] text-harbor-muted font-mono">192.168.1.10</div>
              </div>
            </div>

            {/* NodePort Gateway */}
            <motion.div
              className="w-full h-12 rounded bg-pink-500/30 border border-pink-500 flex items-center justify-center gap-2"
              animate={{ borderColor: ['#EC4899', '#F472B6', '#EC4899'] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <span className="text-sm">🚪</span>
              <div className="text-[8px] text-pink-400 font-mono">:30080</div>
            </motion.div>

            {/* Internal Service */}
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded bg-harbor-border/30 border border-harbor-border flex items-center justify-center">
                <span className="text-sm">🚌</span>
              </div>
              <div className="text-[7px] text-harbor-muted">ClusterIP</div>
            </div>

            {/* Pods */}
            <div className="flex gap-2">
              {[1, 2, 3].map((i) => (
                <motion.div
                  key={i}
                  className="w-8 h-8 rounded bg-harbor-border/30 border border-harbor-border flex items-center justify-center"
                  animate={
                    requests.some((r) => r.stage === 'pod')
                      ? { scale: [1, 1.1, 1] }
                      : {}
                  }
                  transition={{ duration: 0.3 }}
                >
                  <span className="text-[10px]">📦</span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Port Label */}
          <motion.div
            className="absolute -top-3 -right-3 bg-pink-500 text-white text-[8px] px-2 py-1 rounded-full font-mono"
            animate={{ scale: [1, 1.15, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            NodePort
          </motion.div>
        </div>
      </div>

      {/* Animated Request Dots */}
      <div className="absolute inset-0 pointer-events-none">
        <AnimatePresence>
          {requests.map((req) => {
            const positions = {
              external: { x: 120, y: 160 },
              node: { x: 200, y: 160 },
              service: { x: 240, y: 200 },
              pod: { x: 280, y: 240 },
            };
            const pos = positions[req.stage];
            return (
              <motion.div
                key={req.id}
                className="absolute w-2.5 h-2.5 rounded-full bg-pink-500 shadow-lg"
                initial={{ x: positions.external.x, y: positions.external.y }}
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
        NodePort exposes the service on each node's IP at a static port (30000-32767). External traffic can reach any node at NodeIP:NodePort.
      </motion.p>
    </div>
  );
}
