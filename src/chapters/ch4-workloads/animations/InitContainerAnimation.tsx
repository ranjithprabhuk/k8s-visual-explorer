import { motion } from 'motion/react';
import { useState, useEffect } from 'react';

type Phase = 'init1' | 'init1-done' | 'init2' | 'init2-done' | 'app';

const initSteps: { phase: Phase; name: string; icon: string; task: string; color: string }[] = [
  { phase: 'init1', name: 'wait-for-db', icon: '🔍', task: 'Waiting for DB to be ready...', color: '#F59E0B' },
  { phase: 'init2', name: 'db-migrate', icon: '📋', task: 'Running migrations...', color: '#8B5CF6' },
];

export function InitContainerAnimation() {
  const [phase, setPhase] = useState<Phase>('init1');

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];
    timers.push(setTimeout(() => setPhase('init1-done'), 1800));
    timers.push(setTimeout(() => setPhase('init2'), 2500));
    timers.push(setTimeout(() => setPhase('init2-done'), 4000));
    timers.push(setTimeout(() => setPhase('app'), 4800));
    return () => timers.forEach(clearTimeout);
  }, []);

  const phaseOrder: Phase[] = ['init1', 'init1-done', 'init2', 'init2-done', 'app'];
  const currentIdx = phaseOrder.indexOf(phase);

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-4 gap-4">
      <motion.div
        className="text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <div className="text-xs font-bold text-lime-400">Init Containers</div>
        <div className="text-[10px] text-harbor-muted">
          Run sequentially before main container
        </div>
      </motion.div>

      {/* Init containers sequence */}
      <div className="flex flex-col gap-2 w-full max-w-xs">
        {initSteps.map((step, i) => {
          const stepDonePhase = `${step.phase}-done` as Phase;
          const isActive = phase === step.phase;
          const isDone = currentIdx > phaseOrder.indexOf(stepDonePhase) || phase === stepDonePhase;
          const isWaiting = currentIdx < phaseOrder.indexOf(step.phase);

          return (
            <motion.div
              key={step.name}
              className="flex items-center gap-2 rounded-lg border p-2.5"
              style={{
                borderColor: isDone
                  ? '#10B98150'
                  : isActive
                    ? `${step.color}60`
                    : '#33415540',
                backgroundColor: isDone
                  ? 'rgba(16, 185, 129, 0.08)'
                  : isActive
                    ? `${step.color}10`
                    : 'transparent',
              }}
              initial={{ opacity: 0, x: -10 }}
              animate={{
                opacity: isWaiting ? 0.4 : 1,
                x: 0,
              }}
              transition={{ delay: i * 0.15 }}
            >
              <span className="text-sm w-6 text-center">
                {isDone ? '✅' : isActive ? step.icon : '⏸️'}
              </span>
              <div className="flex-1">
                <div
                  className="text-[10px] font-bold"
                  style={{
                    color: isDone ? '#10B981' : isActive ? step.color : '#94A3B8',
                  }}
                >
                  init: {step.name}
                </div>
                <div className="text-[9px] text-harbor-muted">
                  {isDone ? 'Completed' : isActive ? step.task : 'Waiting...'}
                </div>
              </div>
              {isActive && (
                <motion.div
                  className="w-3 h-3 rounded-full border-2 border-t-transparent"
                  style={{ borderColor: `${step.color}80` }}
                  animate={{ rotate: 360 }}
                  transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' as const }}
                />
              )}
            </motion.div>
          );
        })}

        {/* Divider */}
        <div className="flex items-center gap-2 px-2">
          <div className="flex-1 h-px bg-harbor-border/40" />
          <span className="text-[8px] text-harbor-muted">then</span>
          <div className="flex-1 h-px bg-harbor-border/40" />
        </div>

        {/* Main app container */}
        <motion.div
          className="flex items-center gap-2 rounded-lg border p-2.5"
          style={{
            borderColor: phase === 'app' ? '#10B98160' : '#33415540',
            backgroundColor:
              phase === 'app' ? 'rgba(16, 185, 129, 0.1)' : 'transparent',
          }}
          animate={{ opacity: phase === 'app' ? 1 : 0.3 }}
        >
          <span className="text-sm w-6 text-center">
            {phase === 'app' ? '▶️' : '⏸️'}
          </span>
          <div className="flex-1">
            <div
              className="text-[10px] font-bold"
              style={{ color: phase === 'app' ? '#10B981' : '#94A3B8' }}
            >
              app: web-server
            </div>
            <div className="text-[9px] text-harbor-muted">
              {phase === 'app' ? 'Running! All inits completed.' : 'Waiting for init containers...'}
            </div>
          </div>
        </motion.div>
      </div>

      <motion.p
        className="text-[10px] text-harbor-muted"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        Init containers must complete sequentially before app containers start
      </motion.p>
    </div>
  );
}
