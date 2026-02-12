import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export function HpaAnimation() {
  const [cpu, setCpu] = useState(50);
  const [replicas, setReplicas] = useState(2);
  const [isRunning, setIsRunning] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout>>();

  const targetCpu = 70;
  const minReplicas = 2;
  const maxReplicas = 8;

  useEffect(() => {
    if (!isRunning) return;

    timerRef.current = setTimeout(() => {
      setCpu((prev) => {
        const change = Math.random() * 20 - 10;
        return Math.max(20, Math.min(100, prev + change));
      });

      setReplicas((prev) => {
        const desiredReplicas = Math.ceil((cpu / targetCpu) * prev);
        const bounded = Math.max(minReplicas, Math.min(maxReplicas, desiredReplicas));
        return bounded;
      });
    }, 2000);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [isRunning, cpu]);

  const pods = Array.from({ length: replicas }, (_, i) => i);

  return (
    <div className="w-full h-full flex flex-col items-center justify-center gap-6 p-8">
      <div className="text-center space-y-2">
        <h3 className="text-lg font-semibold text-harbor-text">
          Horizontal Pod Autoscaler
        </h3>
        <p className="text-sm text-harbor-muted">
          Auto-scaling based on CPU metrics
        </p>
      </div>

      <div className="flex gap-8 items-center">
        <div className="w-48 space-y-3">
          <div className="text-center space-y-1">
            <div className="text-xs text-harbor-muted">CPU Utilization</div>
            <div className="text-3xl font-bold text-[#06B6D4]">{Math.round(cpu)}%</div>
          </div>

          <div className="relative h-40 w-12 mx-auto bg-harbor-border/30 rounded-full overflow-hidden">
            <motion.div
              className="absolute bottom-0 w-full bg-gradient-to-t from-[#06B6D4] to-[#0891B2]"
              style={{ height: `${cpu}%` }}
              transition={{ duration: 0.5 }}
            />
            <div
              className="absolute w-full border-t-2 border-dashed border-yellow-500"
              style={{ bottom: `${targetCpu}%` }}
            />
          </div>

          <div className="text-xs text-center text-harbor-muted">
            Target: {targetCpu}%
          </div>
        </div>

        <div className="space-y-4">
          <div className="text-center space-y-1">
            <div className="text-xs text-harbor-muted">Current Replicas</div>
            <div className="text-3xl font-bold text-[#06B6D4]">{replicas}</div>
            <div className="text-xs text-harbor-subtle">
              Min: {minReplicas} / Max: {maxReplicas}
            </div>
          </div>

          <div className="flex flex-wrap gap-3 justify-center items-center w-64 min-h-[160px]">
            <AnimatePresence>
              {pods.map((i) => (
                <motion.div
                  key={i}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#06B6D4] to-[#0891B2] flex items-center justify-center shadow-lg"
                >
                  <div className="text-lg">📦</div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>

      <div className="flex gap-3">
        <button
          onClick={() => setIsRunning(!isRunning)}
          className="text-[10px] px-3 py-1 rounded-full bg-harbor-border/50 text-harbor-muted hover:bg-harbor-border transition-colors disabled:opacity-40"
        >
          {isRunning ? 'Pause' : 'Start'}
        </button>
        <button
          onClick={() => setCpu((prev) => Math.min(100, prev + 30))}
          disabled={isRunning}
          className="text-[10px] px-3 py-1 rounded-full bg-harbor-border/50 text-harbor-muted hover:bg-harbor-border transition-colors disabled:opacity-40"
        >
          Increase Load
        </button>
        <button
          onClick={() => setCpu((prev) => Math.max(20, prev - 30))}
          disabled={isRunning}
          className="text-[10px] px-3 py-1 rounded-full bg-harbor-border/50 text-harbor-muted hover:bg-harbor-border transition-colors disabled:opacity-40"
        >
          Decrease Load
        </button>
        <button
          onClick={() => {
            setIsRunning(false);
            setCpu(50);
            setReplicas(2);
          }}
          className="text-[10px] px-3 py-1 rounded-full bg-harbor-border/50 text-harbor-muted hover:bg-harbor-border transition-colors disabled:opacity-40"
        >
          Reset
        </button>
      </div>

      <div className="text-xs text-center text-harbor-subtle">
        {cpu > targetCpu ? '↗ Scaling up' : cpu < targetCpu - 10 ? '↘ Scaling down' : '✓ Stable'}
      </div>
    </div>
  );
}
