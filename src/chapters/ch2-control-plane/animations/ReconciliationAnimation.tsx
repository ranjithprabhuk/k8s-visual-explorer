import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';

type Phase = 'initial' | 'failure' | 'detect' | 'create' | 'reconciled';

export function ReconciliationAnimation() {
  const [phase, setPhase] = useState<Phase>('initial');
  const [pods, setPods] = useState([true, true, true]);

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];

    timers.push(
      setTimeout(() => {
        setPhase('failure');
        setPods([true, false, true]);
      }, 2000)
    );

    timers.push(setTimeout(() => setPhase('detect'), 3200));

    timers.push(
      setTimeout(() => {
        setPhase('create');
        setPods([true, false, true, true]);
      }, 4500)
    );

    timers.push(
      setTimeout(() => {
        setPhase('reconciled');
        setPods([true, true, true]);
      }, 5800)
    );

    return () => timers.forEach(clearTimeout);
  }, []);

  const desiredCount = 3;
  const actualCount = pods.filter(Boolean).length;

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-4 gap-4">
      {/* Desired vs Actual */}
      <div className="flex items-center gap-6">
        <motion.div
          className="text-center px-4 py-2 rounded-lg border border-blue-500/30 bg-blue-500/5"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <div className="text-[10px] text-blue-400 font-bold mb-1">
            DESIRED STATE
          </div>
          <div className="text-2xl font-bold text-blue-400">
            {desiredCount}
          </div>
          <div className="text-[9px] text-harbor-muted">replicas</div>
        </motion.div>

        <motion.div
          className="text-lg"
          animate={{
            color:
              desiredCount === actualCount ? '#10B981' : '#EF4444',
          }}
        >
          {desiredCount === actualCount ? '=' : '≠'}
        </motion.div>

        <motion.div
          className="text-center px-4 py-2 rounded-lg border"
          style={{
            borderColor:
              desiredCount === actualCount
                ? 'rgba(16, 185, 129, 0.3)'
                : 'rgba(239, 68, 68, 0.3)',
            backgroundColor:
              desiredCount === actualCount
                ? 'rgba(16, 185, 129, 0.05)'
                : 'rgba(239, 68, 68, 0.05)',
          }}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <div
            className="text-[10px] font-bold mb-1"
            style={{
              color:
                desiredCount === actualCount ? '#10B981' : '#EF4444',
            }}
          >
            ACTUAL STATE
          </div>
          <div
            className="text-2xl font-bold"
            style={{
              color:
                desiredCount === actualCount ? '#10B981' : '#EF4444',
            }}
          >
            {actualCount}
          </div>
          <div className="text-[9px] text-harbor-muted">running</div>
        </motion.div>
      </div>

      {/* Pods visualization */}
      <div className="flex items-center gap-3 min-h-[48px]">
        <AnimatePresence>
          {pods.map((alive, i) =>
            alive ? (
              <motion.div
                key={`pod-${i}-${phase}`}
                className="w-12 h-12 rounded-lg border border-emerald-500/40 bg-emerald-500/10 flex items-center justify-center"
                initial={{
                  opacity: 0,
                  scale: 0,
                  y: phase === 'create' && i === 3 ? -20 : 0,
                }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0, rotate: 45 }}
                transition={{
                  type: 'spring' as const,
                  stiffness: 200,
                }}
              >
                <span className="text-lg">📦</span>
              </motion.div>
            ) : (
              <motion.div
                key={`dead-${i}`}
                className="w-12 h-12 rounded-lg border border-red-500/40 bg-red-500/10 flex items-center justify-center"
                initial={{ opacity: 1 }}
                animate={{ opacity: [1, 0.3, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
              >
                <span className="text-lg">💥</span>
              </motion.div>
            )
          )}
        </AnimatePresence>
      </div>

      {/* Phase status */}
      <AnimatePresence mode="wait">
        <motion.div
          key={phase}
          className="text-xs text-center px-4 py-1.5 rounded-full"
          style={{
            backgroundColor:
              phase === 'reconciled'
                ? 'rgba(16, 185, 129, 0.15)'
                : phase === 'failure' || phase === 'detect'
                  ? 'rgba(239, 68, 68, 0.15)'
                  : 'rgba(59, 130, 246, 0.15)',
            color:
              phase === 'reconciled'
                ? '#10B981'
                : phase === 'failure' || phase === 'detect'
                  ? '#EF4444'
                  : '#3B82F6',
          }}
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -5 }}
        >
          {phase === 'initial' && '🔵 All pods running — desired = actual'}
          {phase === 'failure' && '🔴 Pod crashed! Desired: 3, Actual: 2'}
          {phase === 'detect' && '🔍 Controller detects gap...'}
          {phase === 'create' && '🔧 Creating replacement pod...'}
          {phase === 'reconciled' &&
            '✅ Reconciled! Desired state restored'}
        </motion.div>
      </AnimatePresence>

      <motion.p
        className="text-[10px] text-harbor-muted"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        The reconciliation loop continuously ensures actual state matches
        desired state
      </motion.p>
    </div>
  );
}
