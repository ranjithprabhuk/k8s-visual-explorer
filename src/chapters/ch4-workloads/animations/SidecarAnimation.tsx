import { motion } from 'motion/react';
import { useState, useEffect } from 'react';

export function SidecarAnimation() {
  const [logLines, setLogLines] = useState<string[]>([]);

  useEffect(() => {
    const logs = [
      'GET /api/users 200 12ms',
      'POST /api/login 200 45ms',
      'GET /api/products 200 8ms',
      'GET /healthz 200 1ms',
      'PUT /api/cart 201 22ms',
    ];

    const timers: ReturnType<typeof setTimeout>[] = [];
    logs.forEach((log, i) => {
      timers.push(
        setTimeout(() => {
          setLogLines((prev) => [...prev.slice(-3), log]);
        }, 1500 + i * 1000)
      );
    });
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-4 gap-4">
      <motion.div
        className="text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <div className="text-xs font-bold text-fuchsia-400">
          Sidecar Container Pattern
        </div>
        <div className="text-[10px] text-harbor-muted">
          Helper container alongside the main app
        </div>
      </motion.div>

      {/* Pod with main + sidecar */}
      <motion.div
        className="border border-harbor-border/50 rounded-xl p-3 w-full max-w-sm"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <div className="text-[9px] text-harbor-muted mb-2">
          📦 Pod: web-with-sidecar
        </div>

        <div className="flex items-stretch gap-2">
          {/* Main container */}
          <motion.div
            className="flex-1 border border-emerald-500/40 bg-emerald-500/10 rounded-lg p-2"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
          >
            <div className="text-[10px] font-bold text-emerald-400 mb-1.5">
              🖥️ web-app (main)
            </div>
            <div className="space-y-0.5">
              {logLines.map((line, i) => (
                <motion.div
                  key={`${line}-${i}`}
                  className="text-[8px] font-mono text-harbor-muted/70"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  {line}
                </motion.div>
              ))}
              {logLines.length === 0 && (
                <div className="text-[8px] text-harbor-muted/50">
                  Starting up...
                </div>
              )}
            </div>
            <div className="mt-1.5 text-[7px] text-harbor-muted">
              → writes to /var/log/app/
            </div>
          </motion.div>

          {/* Shared volume indicator */}
          <div className="flex flex-col items-center justify-center">
            <motion.div
              className="text-[8px] text-orange-400 writing-mode-vertical"
              animate={{ opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              📁 shared volume
            </motion.div>
          </div>

          {/* Sidecar container */}
          <motion.div
            className="w-28 border border-fuchsia-500/40 bg-fuchsia-500/10 rounded-lg p-2"
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.7 }}
          >
            <div className="text-[10px] font-bold text-fuchsia-400 mb-1.5">
              📊 log-shipper
            </div>
            <div className="text-[8px] text-harbor-muted space-y-0.5">
              <div>← reads /var/log/app/</div>
              <div>→ sends to Elasticsearch</div>
            </div>
            {logLines.length > 0 && (
              <motion.div
                className="mt-1.5 text-[7px] text-fuchsia-400"
                animate={{ opacity: [1, 0.5, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                📤 Shipping logs...
              </motion.div>
            )}
          </motion.div>
        </div>
      </motion.div>

      {/* Common patterns */}
      <motion.div
        className="flex flex-wrap items-center gap-2 justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        {['📝 Log shipper', '🔐 TLS proxy', '🔄 Config sync'].map(
          (pattern) => (
            <span
              key={pattern}
              className="text-[9px] px-2 py-0.5 rounded-full bg-fuchsia-500/10 border border-fuchsia-500/20 text-fuchsia-400"
            >
              {pattern}
            </span>
          )
        )}
      </motion.div>

      <motion.p
        className="text-[10px] text-harbor-muted"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
      >
        Sidecars share the pod network and volumes — enhance without modifying
        the main app
      </motion.p>
    </div>
  );
}
