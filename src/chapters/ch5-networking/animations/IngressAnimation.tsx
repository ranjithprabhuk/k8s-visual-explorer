import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect, useRef } from 'react';

type RequestState = {
  id: number;
  path: '/api' | '/web';
  service: 'api' | 'web';
};

export function IngressAnimation() {
  const [requests, setRequests] = useState<RequestState[]>([]);
  const requestIdRef = useRef(0);

  useEffect(() => {
    const interval = setInterval(() => {
      const path = Math.random() > 0.5 ? '/api' : '/web';
      const service = path === '/api' ? 'api' : 'web';
      const newRequest: RequestState = {
        id: requestIdRef.current++,
        path,
        service,
      };
      setRequests((prev) => [...prev, newRequest]);

      setTimeout(() => {
        setRequests((prev) => prev.filter((r) => r.id !== newRequest.id));
      }, 2500);
    }, 1800);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-4 gap-6">
      <div className="flex items-center gap-8">
        {/* External Traffic */}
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
          className="text-pink-500 text-2xl"
          animate={{ x: [0, 5, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          →
        </motion.div>

        {/* Ingress Gateway */}
        <div className="flex flex-col items-center gap-2 relative">
          <motion.div
            className="w-24 h-24 rounded-lg bg-pink-500/20 border-2 border-pink-500 flex flex-col items-center justify-center gap-1 relative"
            animate={{
              borderColor: ['#EC4899', '#F472B6', '#EC4899'],
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <span className="text-3xl">🏰</span>
            <span className="text-[7px] text-pink-400 font-mono">Ingress</span>
            <div className="absolute -top-2 -right-2 bg-green-500 rounded-full p-1">
              <span className="text-[10px]">🔒</span>
            </div>
          </motion.div>
          <span className="text-[8px] text-harbor-muted">app.example.com</span>

          {/* Route Display */}
          <div className="mt-2 bg-harbor-border/20 border border-harbor-border rounded p-2 text-[7px] font-mono space-y-1">
            {requests.map((req) => (
              <motion.div
                key={req.id}
                className="text-pink-400"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0 }}
              >
                {req.path} → {req.service}-svc
              </motion.div>
            ))}
          </div>
        </div>

        {/* Routing Lines */}
        <div className="flex flex-col gap-8">
          {/* API Route */}
          <div className="flex items-center gap-4">
            <motion.div
              className="text-sm text-pink-500"
              animate={{ x: [0, 5, 0] }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              →
            </motion.div>
            <div className="flex items-center gap-2">
              <motion.div
                className="w-14 h-14 rounded bg-harbor-border/30 border border-harbor-border flex flex-col items-center justify-center"
                animate={
                  requests.some((r) => r.service === 'api')
                    ? {
                        scale: [1, 1.15, 1],
                        borderColor: ['#64748b', '#EC4899', '#64748b'],
                      }
                    : {}
                }
                transition={{ duration: 0.3 }}
              >
                <span className="text-lg">⚡</span>
                <span className="text-[6px] text-harbor-muted">API</span>
              </motion.div>
              <div className="text-[7px] text-harbor-muted">
                <div className="font-mono text-pink-400">/api/*</div>
                <div>api-service</div>
              </div>
            </div>
          </div>

          {/* Web Route */}
          <div className="flex items-center gap-4">
            <motion.div
              className="text-sm text-pink-500"
              animate={{ x: [0, 5, 0] }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              →
            </motion.div>
            <div className="flex items-center gap-2">
              <motion.div
                className="w-14 h-14 rounded bg-harbor-border/30 border border-harbor-border flex flex-col items-center justify-center"
                animate={
                  requests.some((r) => r.service === 'web')
                    ? {
                        scale: [1, 1.15, 1],
                        borderColor: ['#64748b', '#EC4899', '#64748b'],
                      }
                    : {}
                }
                transition={{ duration: 0.3 }}
              >
                <span className="text-lg">🎨</span>
                <span className="text-[6px] text-harbor-muted">WEB</span>
              </motion.div>
              <div className="text-[7px] text-harbor-muted">
                <div className="font-mono text-pink-400">/web/*</div>
                <div>web-service</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Animated Request Particles */}
      <div className="absolute inset-0 pointer-events-none">
        <AnimatePresence>
          {requests.map((req) => {
            const yPos = req.service === 'api' ? 130 : 210;
            return (
              <motion.div
                key={req.id}
                className="absolute w-2.5 h-2.5 rounded-full bg-pink-500 shadow-lg"
                initial={{ x: 120, y: 170, opacity: 0 }}
                animate={{ x: [120, 230, 320], y: [170, 170, yPos], opacity: [0, 1, 0] }}
                exit={{ opacity: 0 }}
                transition={{ duration: 2.5, ease: 'easeInOut' }}
              />
            );
          })}
        </AnimatePresence>
      </div>

      {/* Stats */}
      <div className="flex gap-4 text-[9px] text-harbor-muted">
        <span>🔒 TLS Termination</span>
        <span>🛣️ Path-based routing</span>
        <span>🏷️ Host-based routing</span>
      </div>

      <motion.p
        className="text-[10px] text-harbor-muted text-center max-w-md"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        Ingress manages external HTTP/S access with path and host-based routing, TLS termination, and name-based virtual hosting.
      </motion.p>
    </div>
  );
}
