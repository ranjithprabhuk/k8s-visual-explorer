import { motion } from 'motion/react';
import { useState, useEffect } from 'react';

type Phase = 'Pending' | 'Running' | 'Succeeded' | 'Failed';

const phases: { phase: Phase; icon: string; color: string; desc: string }[] = [
  { phase: 'Pending', icon: '⏳', color: '#F59E0B', desc: 'Scheduling, pulling image...' },
  { phase: 'Running', icon: '▶️', color: '#10B981', desc: 'Containers started' },
  { phase: 'Succeeded', icon: '✅', color: '#3B82F6', desc: 'All containers exited (0)' },
];

const failPath: { phase: Phase; icon: string; color: string; desc: string }[] = [
  { phase: 'Pending', icon: '⏳', color: '#F59E0B', desc: 'Scheduling, pulling image...' },
  { phase: 'Running', icon: '▶️', color: '#10B981', desc: 'Containers started' },
  { phase: 'Failed', icon: '❌', color: '#EF4444', desc: 'Container exited non-zero' },
];

export function PodLifecycleAnimation() {
  const [currentPhaseIdx, setCurrentPhaseIdx] = useState(0);
  const [showFail, setShowFail] = useState(false);

  const path = showFail ? failPath : phases;

  useEffect(() => {
    setCurrentPhaseIdx(0);
    const timers: ReturnType<typeof setTimeout>[] = [];
    path.forEach((_, i) => {
      if (i > 0) {
        timers.push(setTimeout(() => setCurrentPhaseIdx(i), i * 1500));
      }
    });
    return () => timers.forEach(clearTimeout);
  }, [showFail]);

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-4 gap-5">
      <motion.div
        className="text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <div className="text-xs font-bold text-orange-400">
          Pod Lifecycle Phases
        </div>
      </motion.div>

      {/* Phase timeline */}
      <div className="flex items-center gap-2">
        {path.map((p, i) => (
          <div key={p.phase} className="flex items-center">
            <motion.div
              className="flex flex-col items-center gap-1.5 px-3 py-2 rounded-xl"
              style={{
                backgroundColor:
                  currentPhaseIdx >= i ? `${p.color}15` : 'transparent',
                border: `2px solid ${
                  currentPhaseIdx >= i ? `${p.color}60` : '#33415540'
                }`,
              }}
              animate={{
                scale: currentPhaseIdx === i ? 1.08 : 1,
              }}
              transition={{ type: 'spring' as const }}
            >
              <span className="text-xl">{p.icon}</span>
              <span
                className="text-[10px] font-bold"
                style={{
                  color: currentPhaseIdx >= i ? p.color : '#94A3B8',
                }}
              >
                {p.phase}
              </span>
              <span className="text-[8px] text-harbor-muted max-w-[80px] text-center">
                {p.desc}
              </span>
            </motion.div>
            {i < path.length - 1 && (
              <motion.div
                className="w-6 h-0.5 mx-1"
                style={{
                  backgroundColor:
                    currentPhaseIdx > i ? p.color : '#33415540',
                }}
              />
            )}
          </div>
        ))}
      </div>

      {/* Container states */}
      <motion.div
        className="flex items-center gap-3 text-[9px]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <span className="text-harbor-muted">Container States:</span>
        {['Waiting', 'Running', 'Terminated'].map((state) => (
          <span
            key={state}
            className="px-2 py-0.5 rounded-full bg-harbor-border/30 text-harbor-muted"
          >
            {state}
          </span>
        ))}
      </motion.div>

      {/* Toggle success/failure */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => setShowFail(false)}
          className={`text-[10px] px-3 py-1 rounded-full transition-colors ${
            !showFail
              ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
              : 'bg-harbor-border/30 text-harbor-muted'
          }`}
        >
          ✅ Success Path
        </button>
        <button
          onClick={() => setShowFail(true)}
          className={`text-[10px] px-3 py-1 rounded-full transition-colors ${
            showFail
              ? 'bg-red-500/20 text-red-400 border border-red-500/30'
              : 'bg-harbor-border/30 text-harbor-muted'
          }`}
        >
          ❌ Failure Path
        </button>
      </div>

      <motion.p
        className="text-[10px] text-harbor-muted"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        Pods transition through Pending → Running → Succeeded or Failed
      </motion.p>
    </div>
  );
}
