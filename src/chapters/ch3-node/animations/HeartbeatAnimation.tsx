import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';

type NodeState = 'healthy' | 'missed' | 'unknown' | 'evicting';

export function HeartbeatAnimation() {
  const [pulseCount, setPulseCount] = useState(0);
  const [nodeState, setNodeState] = useState<NodeState>('healthy');
  const [simulating, setSimulating] = useState(false);

  // Normal heartbeat
  useEffect(() => {
    if (simulating) return;
    const interval = setInterval(() => {
      setPulseCount((prev) => prev + 1);
    }, 1500);
    return () => clearInterval(interval);
  }, [simulating]);

  const simulateFailure = () => {
    setSimulating(true);
    setNodeState('missed');
    setTimeout(() => setNodeState('unknown'), 2500);
    setTimeout(() => setNodeState('evicting'), 5000);
    setTimeout(() => {
      setNodeState('healthy');
      setSimulating(false);
    }, 7500);
  };

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-4 gap-4">
      {/* Node and API Server */}
      <div className="flex items-center gap-8">
        {/* Node */}
        <motion.div
          className="flex flex-col items-center gap-1"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <motion.div
            className="text-3xl"
            animate={{
              scale:
                nodeState === 'healthy' ? [1, 1.05, 1] : 1,
              opacity: nodeState === 'evicting' ? 0.4 : 1,
            }}
            transition={{
              duration: 1.5,
              repeat: nodeState === 'healthy' ? Infinity : 0,
            }}
          >
            🖥️
          </motion.div>
          <span className="text-[10px] font-bold text-amber-400">
            worker-1
          </span>
        </motion.div>

        {/* Heartbeat pulse line */}
        <div className="flex flex-col items-center gap-1 relative">
          {!simulating && (
            <AnimatePresence>
              <motion.div
                key={pulseCount}
                className="absolute w-4 h-4 rounded-full bg-red-500/40"
                initial={{ x: -40, opacity: 1, scale: 0.5 }}
                animate={{ x: 40, opacity: 0, scale: 1 }}
                transition={{ duration: 0.8 }}
              />
            </AnimatePresence>
          )}
          <div className="w-24 h-0.5 bg-harbor-border/50 relative">
            {!simulating && (
              <motion.div
                className="absolute top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-red-400"
                animate={{
                  left: ['0%', '100%'],
                  opacity: [1, 0],
                }}
                transition={{
                  duration: 0.8,
                  repeat: Infinity,
                  repeatDelay: 0.7,
                }}
              />
            )}
            {simulating && (
              <motion.div
                className="absolute top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <span className="text-red-400 text-base">✗</span>
              </motion.div>
            )}
          </div>
          <span className="text-[8px] text-harbor-muted">
            {simulating ? 'heartbeat stopped' : 'Lease every 10s'}
          </span>
        </div>

        {/* API Server */}
        <motion.div
          className="flex flex-col items-center gap-1"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <div className="text-3xl">🏛️</div>
          <span className="text-[10px] font-bold text-purple-400">
            API Server
          </span>
        </motion.div>
      </div>

      {/* Status indicator */}
      <motion.div
        className="px-4 py-2 rounded-lg border text-center"
        style={{
          borderColor:
            nodeState === 'healthy'
              ? '#10B98140'
              : nodeState === 'missed'
                ? '#F59E0B40'
                : '#EF444440',
          backgroundColor:
            nodeState === 'healthy'
              ? 'rgba(16, 185, 129, 0.08)'
              : nodeState === 'missed'
                ? 'rgba(245, 158, 11, 0.08)'
                : 'rgba(239, 68, 68, 0.08)',
        }}
      >
        <div
          className="text-[10px] font-bold"
          style={{
            color:
              nodeState === 'healthy'
                ? '#10B981'
                : nodeState === 'missed'
                  ? '#F59E0B'
                  : '#EF4444',
          }}
        >
          {nodeState === 'healthy' && '✅ Node: Ready'}
          {nodeState === 'missed' && '⚠️ Heartbeat missed (40s grace)'}
          {nodeState === 'unknown' && '❓ Node condition: Unknown'}
          {nodeState === 'evicting' && '🔴 Evicting pods → rescheduling'}
        </div>
        <div className="text-[9px] text-harbor-muted mt-0.5">
          {nodeState === 'healthy' && 'Heartbeat received on time'}
          {nodeState === 'missed' && 'Node controller waiting...'}
          {nodeState === 'unknown' && 'No heartbeat for >40 seconds'}
          {nodeState === 'evicting' &&
            'After 5 minutes, pods are evicted'}
        </div>
      </motion.div>

      {/* Simulate button */}
      <button
        onClick={simulateFailure}
        disabled={simulating}
        className="text-[10px] px-3 py-1 rounded-full bg-harbor-border/50 text-harbor-muted hover:bg-harbor-border transition-colors disabled:opacity-40"
      >
        {simulating ? '⏳ Simulating failure...' : '💥 Simulate Node Failure'}
      </button>

      <motion.p
        className="text-[10px] text-harbor-muted"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        Missed heartbeats trigger node Unknown → pod eviction → rescheduling
      </motion.p>
    </div>
  );
}
