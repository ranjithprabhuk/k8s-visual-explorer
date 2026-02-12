import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';

type Action = 'receive' | 'pull' | 'create' | 'monitor' | 'report';

const actions: { action: Action; label: string; icon: string }[] = [
  { action: 'receive', label: 'Receive PodSpec from API', icon: '📋' },
  { action: 'pull', label: 'Pull container image', icon: '📥' },
  { action: 'create', label: 'Create container via CRI', icon: '📦' },
  { action: 'monitor', label: 'Run health probes', icon: '🩺' },
  { action: 'report', label: 'Report status to API', icon: '📡' },
];

export function KubeletAnimation() {
  const [currentAction, setCurrentAction] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentAction((prev) => (prev + 1) % actions.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-4 gap-4">
      {/* Foreman character */}
      <motion.div
        className="text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <motion.div
          className="text-3xl mb-1"
          animate={{ y: [0, -3, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          👷
        </motion.div>
        <div className="text-xs font-bold text-amber-400">kubelet</div>
        <div className="text-[10px] text-harbor-muted">Dock Foreman</div>
      </motion.div>

      {/* Action pipeline */}
      <div className="flex flex-col gap-1.5 w-full max-w-xs">
        {actions.map((a, i) => (
          <motion.div
            key={a.action}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg transition-all"
            style={{
              backgroundColor:
                currentAction === i
                  ? 'rgba(245, 158, 11, 0.15)'
                  : 'transparent',
              border: `1px solid ${
                currentAction === i ? '#F59E0B40' : '#33415530'
              }`,
            }}
            initial={{ opacity: 0, x: -10 }}
            animate={{
              opacity: currentAction >= i ? 1 : 0.4,
              x: 0,
              scale: currentAction === i ? 1.02 : 1,
            }}
            transition={{ delay: i * 0.1 }}
          >
            <motion.span
              className="text-sm"
              animate={{
                rotate: currentAction === i ? [0, 10, -10, 0] : 0,
              }}
              transition={{ duration: 0.5, repeat: currentAction === i ? Infinity : 0, repeatDelay: 0.5 }}
            >
              {a.icon}
            </motion.span>
            <span
              className="text-[10px] font-medium"
              style={{
                color: currentAction === i ? '#F59E0B' : '#94A3B8',
              }}
            >
              {a.label}
            </span>
            <AnimatePresence>
              {currentAction > i && (
                <motion.span
                  className="text-[10px] text-state-running ml-auto"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                >
                  ✓
                </motion.span>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>

      {/* Connection to API server */}
      <motion.div
        className="flex items-center gap-2 text-[10px] text-harbor-muted"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        <span>🖥️ Node</span>
        <motion.span
          animate={{ opacity: [1, 0.3, 1] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          ←→
        </motion.span>
        <span>🏛️ API Server</span>
      </motion.div>

      <motion.p
        className="text-[10px] text-harbor-muted"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        The kubelet runs on every node, managing pod lifecycle and reporting
        status
      </motion.p>
    </div>
  );
}
