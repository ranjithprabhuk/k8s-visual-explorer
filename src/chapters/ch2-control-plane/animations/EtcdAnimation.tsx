import { motion } from 'motion/react';
import { useState, useEffect } from 'react';

const entries = [
  { key: '/registry/pods/default/nginx', value: 'Running', icon: '📦' },
  { key: '/registry/services/default/web', value: 'ClusterIP', icon: '🔗' },
  { key: '/registry/deployments/default/api', value: '3 replicas', icon: '🚀' },
  { key: '/registry/nodes/worker-1', value: 'Ready', icon: '🖥️' },
];

export function EtcdAnimation() {
  const [writtenEntries, setWrittenEntries] = useState<number[]>([]);
  const [syncPhase, setSyncPhase] = useState(false);

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];
    entries.forEach((_, i) => {
      timers.push(
        setTimeout(() => {
          setWrittenEntries((prev) => [...prev, i]);
        }, 800 + i * 700)
      );
    });
    timers.push(
      setTimeout(() => setSyncPhase(true), 800 + entries.length * 700 + 500)
    );
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-4 gap-4">
      {/* Three etcd nodes */}
      <div className="flex items-center gap-6">
        {[0, 1, 2].map((nodeIdx) => (
          <motion.div
            key={nodeIdx}
            className="flex flex-col items-center gap-1"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: nodeIdx * 0.2 }}
          >
            <div className="text-2xl">📜</div>
            <span className="text-[9px] font-bold text-amber-400">
              etcd-{nodeIdx}
            </span>
            {syncPhase && (
              <motion.div
                className="w-2 h-2 rounded-full bg-state-running"
                initial={{ scale: 0 }}
                animate={{ scale: [1, 1.5, 1] }}
                transition={{
                  delay: nodeIdx * 0.15,
                  duration: 0.6,
                  repeat: Infinity,
                  repeatDelay: 1.5,
                }}
              />
            )}
          </motion.div>
        ))}
      </div>

      {/* Raft consensus indicator */}
      {syncPhase && (
        <motion.div
          className="text-[10px] text-amber-400 font-semibold flex items-center gap-1"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <span className="inline-block animate-pulse">🔄</span> Raft consensus
          — all nodes in sync
        </motion.div>
      )}

      {/* Key-value store visualization */}
      <div className="w-full max-w-sm rounded-lg border border-harbor-border bg-harbor-surface/50 overflow-hidden">
        <div className="px-3 py-1.5 border-b border-harbor-border bg-harbor-border/30">
          <span className="text-[10px] font-bold text-harbor-muted">
            KEY-VALUE STORE
          </span>
        </div>
        <div className="p-2 space-y-1">
          {entries.map((entry, i) => {
            const isWritten = writtenEntries.includes(i);
            return (
              <motion.div
                key={entry.key}
                className="flex items-center gap-2 px-2 py-1 rounded text-[10px] font-mono"
                style={{
                  backgroundColor: isWritten
                    ? 'rgba(245, 158, 11, 0.1)'
                    : 'transparent',
                  borderLeft: isWritten
                    ? '2px solid #F59E0B'
                    : '2px solid transparent',
                }}
                initial={{ opacity: 0.3 }}
                animate={{ opacity: isWritten ? 1 : 0.3 }}
                transition={{ duration: 0.3 }}
              >
                <span>{entry.icon}</span>
                <span className="text-harbor-muted truncate flex-1">
                  {entry.key}
                </span>
                <span className="text-amber-400 font-semibold shrink-0">
                  {isWritten ? entry.value : '---'}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>

      <motion.p
        className="text-[10px] text-harbor-muted"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
      >
        etcd stores all cluster state as key-value pairs with distributed
        consensus
      </motion.p>
    </div>
  );
}
