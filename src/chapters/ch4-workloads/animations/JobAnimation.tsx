import { motion } from 'motion/react';
import { useState, useEffect } from 'react';

type JobPhase = 'pending' | 'running' | 'completed' | 'failed' | 'retry';

export function JobAnimation() {
  const [phase, setPhase] = useState<JobPhase>('pending');
  const [progress, setProgress] = useState(0);
  const [attempt, setAttempt] = useState(1);

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];

    timers.push(setTimeout(() => setPhase('running'), 800));
    timers.push(setTimeout(() => setProgress(30), 1500));
    timers.push(setTimeout(() => setProgress(60), 2200));

    // First attempt fails
    timers.push(
      setTimeout(() => {
        setPhase('failed');
        setProgress(60);
      }, 2800)
    );

    // Retry
    timers.push(
      setTimeout(() => {
        setPhase('retry');
        setAttempt(2);
        setProgress(0);
      }, 3800)
    );

    timers.push(setTimeout(() => setPhase('running'), 4300));
    timers.push(setTimeout(() => setProgress(40), 4800));
    timers.push(setTimeout(() => setProgress(75), 5300));
    timers.push(setTimeout(() => setProgress(100), 5800));

    timers.push(setTimeout(() => setPhase('completed'), 6300));

    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-4 gap-4">
      <motion.div
        className="text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <div className="text-xs font-bold text-purple-400">
          Job: db-migration
        </div>
        <div className="text-[10px] text-harbor-muted">
          Run to completion, then stop
        </div>
      </motion.div>

      {/* Truck animation */}
      <motion.div className="relative w-full max-w-xs h-16 flex items-center">
        <motion.div
          className="absolute flex items-center gap-1"
          animate={{
            x:
              phase === 'completed'
                ? '100%'
                : phase === 'failed'
                  ? `${progress}%`
                  : `${progress}%`,
          }}
          transition={{ type: 'spring' as const, stiffness: 100 }}
        >
          <span className="text-2xl">
            {phase === 'completed'
              ? '✅'
              : phase === 'failed'
                ? '💥'
                : '🚛'}
          </span>
        </motion.div>
        <div className="absolute inset-x-0 bottom-2 h-0.5 bg-harbor-border/40 rounded" />
      </motion.div>

      {/* Status card */}
      <motion.div
        className="w-full max-w-xs rounded-lg border p-3"
        style={{
          borderColor:
            phase === 'completed'
              ? '#10B98150'
              : phase === 'failed'
                ? '#EF444450'
                : '#8B5CF650',
          backgroundColor:
            phase === 'completed'
              ? 'rgba(16, 185, 129, 0.08)'
              : phase === 'failed'
                ? 'rgba(239, 68, 68, 0.08)'
                : 'rgba(139, 92, 246, 0.08)',
        }}
      >
        <div className="flex justify-between items-center mb-2">
          <span className="text-[10px] font-bold text-harbor-text">
            Status
          </span>
          <span
            className="text-[9px] font-bold px-2 py-0.5 rounded-full"
            style={{
              backgroundColor:
                phase === 'completed'
                  ? 'rgba(16, 185, 129, 0.2)'
                  : phase === 'failed'
                    ? 'rgba(239, 68, 68, 0.2)'
                    : 'rgba(139, 92, 246, 0.2)',
              color:
                phase === 'completed'
                  ? '#10B981'
                  : phase === 'failed'
                    ? '#EF4444'
                    : '#8B5CF6',
            }}
          >
            {phase.toUpperCase()}
          </span>
        </div>
        <div className="space-y-1 text-[9px] text-harbor-muted">
          <div className="flex justify-between">
            <span>Completions:</span>
            <span>{phase === 'completed' ? '1/1' : '0/1'}</span>
          </div>
          <div className="flex justify-between">
            <span>Attempt:</span>
            <span>
              {attempt}/3 (backoffLimit)
            </span>
          </div>
          {/* Progress bar */}
          <div className="h-1.5 bg-harbor-border/30 rounded-full overflow-hidden mt-1">
            <motion.div
              className="h-full rounded-full"
              style={{
                backgroundColor:
                  phase === 'completed'
                    ? '#10B981'
                    : phase === 'failed'
                      ? '#EF4444'
                      : '#8B5CF6',
              }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>
      </motion.div>

      <motion.p
        className="text-[10px] text-harbor-muted"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        Jobs run tasks to completion with configurable retries and parallelism
      </motion.p>
    </div>
  );
}
