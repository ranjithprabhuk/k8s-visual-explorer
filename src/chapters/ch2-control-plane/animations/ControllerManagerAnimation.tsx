import { motion } from 'motion/react';
import { useState, useEffect, useRef } from 'react';

interface Inspector {
  name: string;
  icon: string;
  color: string;
  task: string;
  status: 'idle' | 'checking' | 'acting';
}

const inspectors: Inspector[] = [
  {
    name: 'Node Controller',
    icon: '🩺',
    color: '#F59E0B',
    task: 'Checking node health...',
    status: 'idle',
  },
  {
    name: 'Replication Controller',
    icon: '🔢',
    color: '#10B981',
    task: 'Counting pod replicas...',
    status: 'idle',
  },
  {
    name: 'Endpoints Controller',
    icon: '🗺️',
    color: '#EC4899',
    task: 'Updating service endpoints...',
    status: 'idle',
  },
  {
    name: 'SA Controller',
    icon: '🤖',
    color: '#8B5CF6',
    task: 'Creating service accounts...',
    status: 'idle',
  },
];

export function ControllerManagerAnimation() {
  const [activeInspectors, setActiveInspectors] = useState<Inspector[]>(inspectors);
  const cycleRef = useRef(0);

  useEffect(() => {
    const interval = setInterval(() => {
      cycleRef.current = (cycleRef.current + 1) % (inspectors.length * 2);
      const inspectorIdx = Math.floor(cycleRef.current / 2);
      const isChecking = cycleRef.current % 2 === 0;

      setActiveInspectors(
        inspectors.map((insp, i) => ({
          ...insp,
          status:
            i === inspectorIdx
              ? isChecking
                ? 'checking'
                : 'acting'
              : 'idle',
        }))
      );
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-4 gap-4">
      <motion.div
        className="text-center"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="text-xl mb-1">⚙️</div>
        <div className="text-xs font-bold text-pink-400">
          kube-controller-manager
        </div>
        <div className="text-[10px] text-harbor-muted">
          Inspector Teams on Patrol
        </div>
      </motion.div>

      {/* Inspectors */}
      <div className="grid grid-cols-2 gap-3 w-full max-w-sm">
        {activeInspectors.map((insp, i) => (
          <motion.div
            key={insp.name}
            className="rounded-lg border p-2.5"
            style={{
              borderColor:
                insp.status !== 'idle' ? `${insp.color}60` : '#33415540',
              backgroundColor:
                insp.status !== 'idle' ? `${insp.color}10` : 'transparent',
            }}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{
              opacity: 1,
              scale: insp.status !== 'idle' ? 1.02 : 1,
            }}
            transition={{ delay: i * 0.15 }}
          >
            <div className="flex items-center gap-1.5 mb-1">
              <motion.span
                className="text-base"
                animate={{
                  rotate: insp.status === 'checking' ? [0, 15, -15, 0] : 0,
                }}
                transition={{
                  duration: 0.5,
                  repeat: insp.status === 'checking' ? Infinity : 0,
                }}
              >
                {insp.icon}
              </motion.span>
              <span
                className="text-[9px] font-bold"
                style={{ color: insp.color }}
              >
                {insp.name}
              </span>
            </div>
            <div className="text-[9px] text-harbor-muted h-4">
              {insp.status === 'checking' && (
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  {insp.task}
                </motion.span>
              )}
              {insp.status === 'acting' && (
                <motion.span
                  className="text-state-running"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  ✓ Reconciled
                </motion.span>
              )}
              {insp.status === 'idle' && (
                <span className="text-harbor-muted/50">Watching...</span>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Reconciliation loop indicator */}
      <motion.div
        className="flex items-center gap-2 text-[10px] text-harbor-muted"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        <motion.span
          animate={{ rotate: 360 }}
          transition={{ duration: 3, repeat: Infinity, ease: 'linear' as const }}
        >
          🔄
        </motion.span>
        Each controller watches → compares → reconciles in a continuous loop
      </motion.div>
    </div>
  );
}
