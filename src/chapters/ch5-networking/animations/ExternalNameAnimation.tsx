import { motion } from 'motion/react';
import { useState, useEffect } from 'react';

export function ExternalNameAnimation() {
  const [resolving, setResolving] = useState(false);
  const [resolved, setResolved] = useState(false);

  useEffect(() => {
    const cycle = setInterval(() => {
      setResolving(true);
      setTimeout(() => {
        setResolved(true);
        setResolving(false);
      }, 1200);
      setTimeout(() => {
        setResolved(false);
      }, 2500);
    }, 4000);

    return () => clearInterval(cycle);
  }, []);

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-4 gap-8">
      <div className="flex items-center gap-8 max-w-lg">
        {/* Pod Client */}
        <div className="flex flex-col items-center gap-2">
          <motion.div
            className="w-14 h-14 rounded-lg bg-harbor-border/30 border border-harbor-border flex items-center justify-center"
            animate={resolving ? { scale: [1, 1.08, 1] } : {}}
            transition={{ duration: 0.6, repeat: resolving ? 1 : 0 }}
          >
            <span className="text-xl">📦</span>
          </motion.div>
          <span className="text-[8px] text-harbor-muted">Pod</span>
        </div>

        {/* DNS Query Arrow */}
        <div className="flex flex-col items-center gap-1">
          <motion.div
            className="text-[8px] text-pink-400 font-mono bg-pink-500/10 px-2 py-1 rounded"
            initial={{ opacity: 0 }}
            animate={{ opacity: resolving ? 1 : 0.3 }}
          >
            DNS Lookup
          </motion.div>
          <motion.div
            className="text-2xl text-pink-500"
            animate={{ x: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            →
          </motion.div>
        </div>

        {/* ExternalName Service */}
        <div className="flex flex-col items-center gap-2">
          <motion.div
            className="w-20 h-20 rounded-lg bg-pink-500/20 border-2 border-pink-500 flex flex-col items-center justify-center gap-1"
            animate={{
              borderColor: resolving
                ? ['#EC4899', '#F472B6', '#EC4899']
                : '#EC4899',
            }}
            transition={{ duration: 0.8, repeat: resolving ? 2 : 0 }}
          >
            <span className="text-2xl">🔀</span>
            <span className="text-[7px] text-pink-400 font-mono">ExternalName</span>
          </motion.div>
          <span className="text-[8px] text-harbor-muted">Service</span>
          <span className="text-[7px] text-harbor-muted font-mono">my-db</span>
        </div>

        {/* CNAME Arrow */}
        <div className="flex flex-col items-center gap-1">
          <motion.div
            className="text-[8px] text-pink-400 font-mono bg-pink-500/10 px-2 py-1 rounded"
            initial={{ opacity: 0 }}
            animate={{ opacity: resolved ? 1 : 0.3 }}
          >
            CNAME
          </motion.div>
          <motion.div
            className="text-2xl text-pink-500"
            animate={{ x: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            →
          </motion.div>
        </div>

        {/* External DNS */}
        <div className="flex flex-col items-center gap-2">
          <motion.div
            className="w-16 h-16 rounded-lg bg-harbor-border/30 border border-harbor-border flex items-center justify-center"
            animate={resolved ? { scale: [1, 1.1, 1] } : {}}
            transition={{ duration: 0.5 }}
          >
            <span className="text-2xl">🌐</span>
          </motion.div>
          <span className="text-[8px] text-harbor-muted">External</span>
          <span className="text-[7px] text-pink-400 font-mono">
            rds.amazonaws.com
          </span>
        </div>
      </div>

      {/* DNS Resolution Display */}
      <motion.div
        className="bg-harbor-border/20 border border-harbor-border rounded-lg p-3 w-full max-w-md"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <div className="text-[8px] text-harbor-muted mb-2">DNS Resolution:</div>
        <div className="font-mono text-[9px] space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-harbor-text">Query:</span>
            <span className="text-pink-400">my-db.default.svc.cluster.local</span>
          </div>
          <motion.div
            className="flex items-center gap-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: resolved ? 1 : 0.5 }}
          >
            <span className="text-harbor-text">Result:</span>
            <span className="text-pink-400">→ rds.amazonaws.com</span>
          </motion.div>
        </div>
      </motion.div>

      {/* Status Indicator */}
      <div className="flex items-center gap-2 text-[9px]">
        <motion.div
          className="w-2 h-2 rounded-full"
          animate={{
            backgroundColor: resolving
              ? '#EC4899'
              : resolved
              ? '#10B981'
              : '#64748b',
          }}
        />
        <span className="text-harbor-muted">
          {resolving ? 'Resolving DNS...' : resolved ? 'Resolved' : 'Idle'}
        </span>
      </div>

      <motion.p
        className="text-[10px] text-harbor-muted text-center max-w-md"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        ExternalName service maps a service name to an external DNS name. No proxying occurs—just DNS CNAME redirection to external resources.
      </motion.p>
    </div>
  );
}
