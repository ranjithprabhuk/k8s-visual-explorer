import { motion } from 'motion/react';
import { useState } from 'react';

interface Condition {
  name: string;
  healthy: boolean;
  icon: string;
  color: string;
  gauge: number;
  label: string;
}

const defaultConditions: Condition[] = [
  {
    name: 'Ready',
    healthy: true,
    icon: '✅',
    color: '#10B981',
    gauge: 100,
    label: 'Node is accepting pods',
  },
  {
    name: 'MemoryPressure',
    healthy: false,
    icon: '💧',
    color: '#3B82F6',
    gauge: 45,
    label: '45% memory used',
  },
  {
    name: 'DiskPressure',
    healthy: false,
    icon: '💾',
    color: '#F97316',
    gauge: 32,
    label: '32% disk used',
  },
  {
    name: 'PIDPressure',
    healthy: false,
    icon: '⚙️',
    color: '#8B5CF6',
    gauge: 12,
    label: '120/1000 PIDs',
  },
];

export function NodeStatusAnimation() {
  const [conditions, setConditions] = useState(defaultConditions);
  const [stressed, setStressed] = useState(false);

  const toggleStress = () => {
    setStressed((prev) => {
      const next = !prev;
      setConditions(
        defaultConditions.map((c) => {
          if (c.name === 'MemoryPressure' && next) {
            return { ...c, healthy: true, gauge: 92, label: '92% memory used!' };
          }
          if (c.name === 'Ready' && next) {
            return { ...c, healthy: false, icon: '⚠️', label: 'Under pressure' };
          }
          return c;
        })
      );
      return next;
    });
  };

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-4 gap-4">
      <motion.div
        className="text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <div className="text-xl mb-1">🖥️</div>
        <div className="text-xs font-bold text-red-400">
          Node Status Dashboard
        </div>
        <div className="text-[10px] text-harbor-muted">worker-node-1</div>
      </motion.div>

      {/* Condition cards */}
      <div className="grid grid-cols-2 gap-2 w-full max-w-sm">
        {conditions.map((cond, i) => {
          const isAlert =
            (cond.name === 'MemoryPressure' && cond.healthy) ||
            (cond.name === 'Ready' && !cond.healthy);
          return (
            <motion.div
              key={cond.name}
              className="rounded-lg border p-2.5"
              style={{
                borderColor: isAlert
                  ? '#EF444460'
                  : cond.name === 'Ready' && cond.healthy
                    ? '#10B98160'
                    : '#33415540',
                backgroundColor: isAlert
                  ? 'rgba(239, 68, 68, 0.08)'
                  : 'rgba(30, 41, 59, 0.5)',
              }}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.15 }}
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[10px] font-bold text-harbor-text">
                  {cond.icon} {cond.name}
                </span>
                <span
                  className="text-[8px] font-bold px-1.5 py-0.5 rounded-full"
                  style={{
                    backgroundColor: isAlert
                      ? 'rgba(239, 68, 68, 0.2)'
                      : cond.name === 'Ready' && cond.healthy
                        ? 'rgba(16, 185, 129, 0.2)'
                        : 'rgba(16, 185, 129, 0.1)',
                    color: isAlert
                      ? '#EF4444'
                      : '#10B981',
                  }}
                >
                  {cond.name === 'Ready'
                    ? cond.healthy
                      ? 'True'
                      : 'False'
                    : cond.healthy
                      ? 'True'
                      : 'False'}
                </span>
              </div>
              {/* Gauge bar */}
              {cond.name !== 'Ready' && (
                <div className="h-2 bg-harbor-border/40 rounded-full overflow-hidden mb-1">
                  <motion.div
                    className="h-full rounded-full"
                    style={{
                      backgroundColor:
                        cond.gauge > 80 ? '#EF4444' : cond.color,
                    }}
                    initial={{ width: 0 }}
                    animate={{ width: `${cond.gauge}%` }}
                    transition={{ delay: 0.5 + i * 0.15, duration: 0.8 }}
                  />
                </div>
              )}
              <div className="text-[8px] text-harbor-muted">{cond.label}</div>
            </motion.div>
          );
        })}
      </div>

      {/* Stress toggle */}
      <button
        onClick={toggleStress}
        className="text-[10px] px-3 py-1 rounded-full bg-harbor-border/50 text-harbor-muted hover:bg-harbor-border transition-colors"
      >
        {stressed ? '🔄 Reset to Normal' : '⚡ Simulate Memory Pressure'}
      </button>

      <motion.p
        className="text-[10px] text-harbor-muted"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        Node conditions tell the control plane about the health of each node
      </motion.p>
    </div>
  );
}
