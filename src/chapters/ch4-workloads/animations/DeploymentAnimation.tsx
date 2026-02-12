import { motion } from 'motion/react';
import { useState, useEffect } from 'react';

type Phase = 'hierarchy' | 'running' | 'updating' | 'done';

export function DeploymentAnimation() {
  const [phase, setPhase] = useState<Phase>('hierarchy');
  const [pods, setPods] = useState(['v1', 'v1', 'v1']);

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];
    timers.push(setTimeout(() => setPhase('running'), 1500));
    timers.push(
      setTimeout(() => {
        setPhase('updating');
        setPods(['v1', 'v1', 'v2']);
      }, 3500)
    );
    timers.push(setTimeout(() => setPods(['v1', 'v2', 'v2']), 4500));
    timers.push(
      setTimeout(() => {
        setPods(['v2', 'v2', 'v2']);
        setPhase('done');
      }, 5500)
    );
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-4 gap-4">
      {/* Hierarchy */}
      <motion.div
        className="flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        {/* Deployment */}
        <motion.div
          className="border border-emerald-500/40 bg-emerald-500/10 rounded-lg px-4 py-1.5 text-center"
          initial={{ scale: 0.9 }}
          animate={{ scale: 1 }}
        >
          <div className="text-[10px] font-bold text-emerald-400">
            🚀 Deployment: web-app
          </div>
        </motion.div>

        <span className="text-harbor-border text-xs">↓ manages</span>

        {/* ReplicaSet */}
        <motion.div
          className="border border-blue-500/30 bg-blue-500/10 rounded-lg px-4 py-1.5 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <div className="text-[10px] font-bold text-blue-400">
            📋 ReplicaSet (replicas: 3)
          </div>
        </motion.div>

        <span className="text-harbor-border text-xs">↓ creates</span>
      </motion.div>

      {/* Pods */}
      <div className="flex items-center gap-3">
        {pods.map((version, i) => (
          <motion.div
            key={`${i}-${version}`}
            className="w-16 h-16 rounded-lg border flex flex-col items-center justify-center gap-0.5"
            style={{
              borderColor:
                version === 'v2' ? '#10B98180' : '#3B82F680',
              backgroundColor:
                version === 'v2'
                  ? 'rgba(16, 185, 129, 0.12)'
                  : 'rgba(59, 130, 246, 0.12)',
            }}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 + i * 0.15 }}
          >
            <span className="text-lg">📦</span>
            <span
              className="text-[8px] font-bold"
              style={{
                color: version === 'v2' ? '#10B981' : '#3B82F6',
              }}
            >
              {version}
            </span>
          </motion.div>
        ))}
      </div>

      {/* Phase indicator */}
      <motion.div
        className="text-xs text-center px-3 py-1.5 rounded-full"
        style={{
          backgroundColor:
            phase === 'done'
              ? 'rgba(16, 185, 129, 0.15)'
              : phase === 'updating'
                ? 'rgba(245, 158, 11, 0.15)'
                : 'rgba(59, 130, 246, 0.15)',
          color:
            phase === 'done'
              ? '#10B981'
              : phase === 'updating'
                ? '#F59E0B'
                : '#3B82F6',
        }}
      >
        {phase === 'hierarchy' && '📐 Deployment → ReplicaSet → Pods'}
        {phase === 'running' && '✅ 3/3 pods running (v1)'}
        {phase === 'updating' && '🔄 Rolling update: v1 → v2...'}
        {phase === 'done' && '✅ Rollout complete! All pods on v2'}
      </motion.div>

      <motion.p
        className="text-[10px] text-harbor-muted"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        Deployments manage ReplicaSets to provide rolling updates and rollbacks
      </motion.p>
    </div>
  );
}
