import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect, useRef } from 'react';

type RequestState = {
  id: number;
  route: 'canary' | 'stable' | 'premium';
  weight?: number;
};

export function GatewayApiAnimation() {
  const [requests, setRequests] = useState<RequestState[]>([]);
  const requestIdRef = useRef(0);
  const [stats, setStats] = useState({ canary: 0, stable: 0, premium: 0 });

  useEffect(() => {
    const interval = setInterval(() => {
      const rand = Math.random();
      let route: RequestState['route'];
      if (rand < 0.2) route = 'canary'; // 20% canary
      else if (rand < 0.3) route = 'premium'; // 10% premium (header-based)
      else route = 'stable'; // 70% stable

      const newRequest: RequestState = {
        id: requestIdRef.current++,
        route,
      };
      setRequests((prev) => [...prev, newRequest]);
      setStats((prev) => ({ ...prev, [route]: prev[route] + 1 }));

      setTimeout(() => {
        setRequests((prev) => prev.filter((r) => r.id !== newRequest.id));
      }, 2500);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-4 gap-6">
      {/* Gateway Hierarchy */}
      <div className="flex items-start gap-6">
        {/* Client */}
        <div className="flex flex-col items-center gap-2">
          <motion.div
            className="w-12 h-12 rounded-lg bg-harbor-border/30 border border-harbor-border flex items-center justify-center"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <span className="text-lg">🌐</span>
          </motion.div>
          <span className="text-[8px] text-harbor-muted">Client</span>
        </div>

        {/* Arrow */}
        <motion.div
          className="text-pink-500 text-2xl mt-4"
          animate={{ x: [0, 5, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          →
        </motion.div>

        {/* Gateway Structure */}
        <div className="flex flex-col gap-3">
          {/* GatewayClass */}
          <motion.div
            className="bg-harbor-border/20 border border-harbor-border rounded-lg p-2"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="text-[8px] text-harbor-muted flex items-center gap-1">
              <span>🏛️</span>
              <span>GatewayClass</span>
            </div>
            <div className="text-[7px] text-harbor-text font-mono ml-4">istio</div>
          </motion.div>

          {/* Gateway */}
          <motion.div
            className="bg-pink-500/20 border-2 border-pink-500 rounded-lg p-3"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="text-[9px] text-pink-400 flex items-center gap-1 mb-2">
              <span className="text-lg">🚏</span>
              <span className="font-semibold">Gateway</span>
            </div>
            <div className="text-[7px] text-harbor-text space-y-1">
              <div className="font-mono">prod-gateway</div>
              <div className="text-harbor-muted">Listeners: HTTPS :443</div>
            </div>
          </motion.div>

          {/* HTTPRoutes */}
          <div className="ml-4 space-y-2 border-l-2 border-pink-500/30 pl-3">
            <motion.div
              className="bg-harbor-border/30 border border-harbor-border rounded p-2"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
            >
              <div className="text-[8px] text-harbor-text flex items-center gap-1">
                <span>🛣️</span>
                <span className="font-mono">HTTPRoute</span>
              </div>
              <div className="text-[7px] text-harbor-muted ml-4 mt-1 space-y-0.5">
                <div>Path: /api/*</div>
                <div className="flex gap-2 text-[6px]">
                  <span className="text-pink-400">stable: 70%</span>
                  <span className="text-pink-400">canary: 20%</span>
                </div>
                <div className="text-[6px] text-pink-400">header: tier=premium</div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Arrow */}
        <motion.div
          className="text-pink-500 text-2xl mt-16"
          animate={{ x: [0, 5, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          →
        </motion.div>

        {/* Backend Services */}
        <div className="flex flex-col gap-3 mt-12">
          {/* Stable */}
          <motion.div
            className="flex items-center gap-2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <motion.div
              className="w-14 h-14 rounded bg-harbor-border/30 border border-harbor-border flex flex-col items-center justify-center"
              animate={
                requests.some((r) => r.route === 'stable')
                  ? { scale: [1, 1.1, 1], borderColor: ['#64748b', '#10B981', '#64748b'] }
                  : {}
              }
              transition={{ duration: 0.3 }}
            >
              <span className="text-sm">📦</span>
              <span className="text-[6px] text-green-400">stable</span>
            </motion.div>
            <div className="text-[7px] text-harbor-muted">v1.0 (70%)</div>
          </motion.div>

          {/* Canary */}
          <motion.div
            className="flex items-center gap-2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
          >
            <motion.div
              className="w-14 h-14 rounded bg-harbor-border/30 border border-harbor-border flex flex-col items-center justify-center"
              animate={
                requests.some((r) => r.route === 'canary')
                  ? { scale: [1, 1.1, 1], borderColor: ['#64748b', '#F59E0B', '#64748b'] }
                  : {}
              }
              transition={{ duration: 0.3 }}
            >
              <span className="text-sm">🐤</span>
              <span className="text-[6px] text-yellow-400">canary</span>
            </motion.div>
            <div className="text-[7px] text-harbor-muted">v1.1 (20%)</div>
          </motion.div>

          {/* Premium */}
          <motion.div
            className="flex items-center gap-2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <motion.div
              className="w-14 h-14 rounded bg-harbor-border/30 border border-harbor-border flex flex-col items-center justify-center"
              animate={
                requests.some((r) => r.route === 'premium')
                  ? { scale: [1, 1.1, 1], borderColor: ['#64748b', '#EC4899', '#64748b'] }
                  : {}
              }
              transition={{ duration: 0.3 }}
            >
              <span className="text-sm">💎</span>
              <span className="text-[6px] text-pink-400">premium</span>
            </motion.div>
            <div className="text-[7px] text-harbor-muted">header match</div>
          </motion.div>
        </div>
      </div>

      {/* Animated Request Particles */}
      <div className="absolute inset-0 pointer-events-none">
        <AnimatePresence>
          {requests.map((req) => {
            const color =
              req.route === 'stable'
                ? '#10B981'
                : req.route === 'canary'
                ? '#F59E0B'
                : '#EC4899';
            const yTarget =
              req.route === 'stable' ? 140 : req.route === 'canary' ? 200 : 260;
            return (
              <motion.div
                key={req.id}
                className="absolute w-2.5 h-2.5 rounded-full shadow-lg"
                style={{ backgroundColor: color }}
                initial={{ x: 120, y: 180, opacity: 0 }}
                animate={{
                  x: [120, 280, 400],
                  y: [180, 180, yTarget],
                  opacity: [0, 1, 0],
                }}
                exit={{ opacity: 0 }}
                transition={{ duration: 2.5, ease: 'easeInOut' }}
              />
            );
          })}
        </AnimatePresence>
      </div>

      {/* Statistics */}
      <div className="flex gap-4 text-[8px]">
        <div className="flex items-center gap-1">
          <div className="w-2 h-2 rounded-full bg-green-500" />
          <span className="text-harbor-muted">Stable: {stats.stable}</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-2 h-2 rounded-full bg-yellow-500" />
          <span className="text-harbor-muted">Canary: {stats.canary}</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-2 h-2 rounded-full bg-pink-500" />
          <span className="text-harbor-muted">Premium: {stats.premium}</span>
        </div>
      </div>

      <motion.p
        className="text-[10px] text-harbor-muted text-center max-w-md"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        Gateway API is the successor to Ingress. It supports advanced routing (weighted traffic, header-based, canary deployments) with a more expressive API.
      </motion.p>
    </div>
  );
}
