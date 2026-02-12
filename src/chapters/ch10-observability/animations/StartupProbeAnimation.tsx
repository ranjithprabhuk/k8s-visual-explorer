import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';

type Phase = 'startup' | 'running';

export const StartupProbeAnimation = () => {
  const [phase, setPhase] = useState<Phase>('startup');
  const [progress, setProgress] = useState(0);
  const [startupChecks, setStartupChecks] = useState(0);
  const [livenessChecks, setLivenessChecks] = useState(0);
  const startupTimerRef = useRef<ReturnType<typeof setTimeout>>();
  const livenessTimerRef = useRef<ReturnType<typeof setTimeout>>();
  const progressTimerRef = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => {
    if (phase === 'startup') {
      const startupInterval = setInterval(() => {
        setStartupChecks((prev) => prev + 1);
      }, 2000);

      const progressInterval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(progressInterval);
            startupTimerRef.current = setTimeout(() => {
              setPhase('running');
            }, 500);
            return 100;
          }
          return prev + 10;
        });
      }, 1000);

      return () => {
        clearInterval(startupInterval);
        clearInterval(progressInterval);
        if (startupTimerRef.current) clearTimeout(startupTimerRef.current);
      };
    } else {
      const livenessInterval = setInterval(() => {
        setLivenessChecks((prev) => prev + 1);
      }, 1500);

      return () => clearInterval(livenessInterval);
    }
  }, [phase]);

  useEffect(() => {
    return () => {
      if (livenessTimerRef.current) clearTimeout(livenessTimerRef.current);
      if (progressTimerRef.current) clearTimeout(progressTimerRef.current);
    };
  }, []);

  const reset = () => {
    setPhase('startup');
    setProgress(0);
    setStartupChecks(0);
    setLivenessChecks(0);
  };

  return (
    <div className="flex flex-col items-center justify-center h-full space-y-6">
      <div className="flex items-center gap-8">
        <motion.div
          className="relative w-40 h-40 rounded-lg bg-purple-500/20 border-2 border-purple-500 flex flex-col items-center justify-center"
          animate={phase === 'startup' ? { scale: [1, 1.02, 1] } : {}}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="text-5xl mb-2">📦</div>
          <div className="text-xs text-harbor-muted">Container</div>
          {phase === 'startup' && (
            <div className="absolute bottom-2 left-2 right-2">
              <div className="h-2 bg-harbor-border rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-purple-500"
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.3 }}
                />
              </div>
              <div className="text-[10px] text-center text-harbor-muted mt-1">{progress}% loaded</div>
            </div>
          )}
        </motion.div>

        <div className="flex flex-col gap-4">
          <AnimatePresence>
            {phase === 'startup' && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="flex items-center gap-3 bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-3"
              >
                <div className="text-3xl">🔄</div>
                <div>
                  <div className="text-sm font-semibold text-yellow-400">Startup Probe</div>
                  <div className="text-xs text-harbor-muted">Checks: {startupChecks}</div>
                  <div className="text-[10px] text-harbor-muted">Period: 10s, Max: 30 attempts</div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence>
            {phase === 'running' && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-center gap-3 bg-green-500/10 border border-green-500/30 rounded-lg p-3"
              >
                <div className="text-3xl">💓</div>
                <div>
                  <div className="text-sm font-semibold text-green-400">Liveness Probe</div>
                  <div className="text-xs text-harbor-muted">Checks: {livenessChecks}</div>
                  <div className="text-[10px] text-harbor-muted">Period: 10s, Fast checks</div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence>
            {phase === 'running' && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
                className="flex items-center gap-3 bg-blue-500/10 border border-blue-500/30 rounded-lg p-3"
              >
                <div className="text-3xl">✅</div>
                <div>
                  <div className="text-sm font-semibold text-blue-400">Readiness Probe</div>
                  <div className="text-xs text-harbor-muted">Active</div>
                  <div className="text-[10px] text-harbor-muted">Monitoring traffic readiness</div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="bg-harbor-surface p-4 rounded-lg w-full max-w-md space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-harbor-muted">Current Phase:</span>
          <span className={phase === 'startup' ? 'text-yellow-400' : 'text-green-400'}>
            {phase === 'startup' ? 'STARTING UP' : 'RUNNING'}
          </span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-harbor-muted">Startup Progress:</span>
          <span className="text-harbor-text">{progress}%</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-harbor-muted">Active Probe:</span>
          <span className="text-harbor-text">{phase === 'startup' ? 'Startup (slow)' : 'Liveness + Readiness (fast)'}</span>
        </div>
      </div>

      <button
        onClick={reset}
        className="text-[10px] px-3 py-1 rounded-full bg-harbor-border/50 text-harbor-muted hover:bg-harbor-border transition-colors"
      >
        Restart Container
      </button>
    </div>
  );
};
