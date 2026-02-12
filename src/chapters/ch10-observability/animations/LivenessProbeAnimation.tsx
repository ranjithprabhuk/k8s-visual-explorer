import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export const LivenessProbeAnimation = () => {
  const [health, setHealth] = useState<'healthy' | 'unhealthy'>('healthy');
  const [checkCount, setCheckCount] = useState(0);
  const [failureCount, setFailureCount] = useState(0);
  const [isChecking, setIsChecking] = useState(false);
  const [isRestarting, setIsRestarting] = useState(false);
  const checkTimerRef = useRef<ReturnType<typeof setTimeout>>();
  const restartTimerRef = useRef<ReturnType<typeof setTimeout>>();

  const FAILURE_THRESHOLD = 3;

  useEffect(() => {
    const runCheck = () => {
      setIsChecking(true);
      setCheckCount((prev) => prev + 1);

      checkTimerRef.current = setTimeout(() => {
        setIsChecking(false);

        if (health === 'unhealthy') {
          const newFailureCount = failureCount + 1;
          setFailureCount(newFailureCount);

          if (newFailureCount >= FAILURE_THRESHOLD) {
            setIsRestarting(true);
            restartTimerRef.current = setTimeout(() => {
              setFailureCount(0);
              setHealth('healthy');
              setIsRestarting(false);
            }, 2000);
          }
        } else {
          setFailureCount(0);
        }
      }, 1000);
    };

    const interval = setInterval(runCheck, 3000);
    runCheck();

    return () => {
      clearInterval(interval);
      if (checkTimerRef.current) clearTimeout(checkTimerRef.current);
      if (restartTimerRef.current) clearTimeout(restartTimerRef.current);
    };
  }, [health, failureCount]);

  return (
    <div className="flex flex-col items-center justify-center h-full space-y-6">
      <div className="flex items-center gap-8">
        <motion.div
          className="relative"
          animate={isRestarting ? { scale: [1, 0.8, 1.2, 1], rotate: [0, -10, 10, 0] } : {}}
          transition={{ duration: 0.5 }}
        >
          <div
            className={`w-32 h-32 rounded-lg flex items-center justify-center text-4xl transition-colors ${
              health === 'healthy' ? 'bg-green-500/20 border-2 border-green-500' : 'bg-red-500/20 border-2 border-red-500'
            }`}
          >
            📦
          </div>
          <AnimatePresence>
            {isRestarting && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="absolute inset-0 flex items-center justify-center bg-purple-500/80 rounded-lg text-white font-semibold"
              >
                Restarting...
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        <AnimatePresence mode="wait">
          {isChecking && (
            <motion.div
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 50, opacity: 0 }}
              className="flex flex-col items-center"
            >
              <div className="text-5xl mb-2">👨‍⚕️</div>
              <div className="text-xs text-harbor-muted">Checking...</div>
            </motion.div>
          )}
        </AnimatePresence>

        {!isChecking && (
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="text-4xl">
            {health === 'healthy' ? '✅' : '❌'}
          </motion.div>
        )}
      </div>

      <div className="bg-harbor-surface p-4 rounded-lg w-full max-w-md space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-harbor-muted">Status:</span>
          <span className={health === 'healthy' ? 'text-green-400' : 'text-red-400'}>{health.toUpperCase()}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-harbor-muted">Total Checks:</span>
          <span className="text-harbor-text">{checkCount}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-harbor-muted">Consecutive Failures:</span>
          <span className={failureCount >= FAILURE_THRESHOLD ? 'text-red-400' : 'text-harbor-text'}>
            {failureCount} / {FAILURE_THRESHOLD}
          </span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-harbor-muted">Period:</span>
          <span className="text-harbor-text">10s</span>
        </div>
      </div>

      <div className="flex gap-2">
        <button
          onClick={() => setHealth('healthy')}
          disabled={health === 'healthy' || isRestarting}
          className="text-[10px] px-3 py-1 rounded-full bg-harbor-border/50 text-harbor-muted hover:bg-harbor-border transition-colors disabled:opacity-40"
        >
          Make Healthy
        </button>
        <button
          onClick={() => setHealth('unhealthy')}
          disabled={health === 'unhealthy' || isRestarting}
          className="text-[10px] px-3 py-1 rounded-full bg-harbor-border/50 text-harbor-muted hover:bg-harbor-border transition-colors disabled:opacity-40"
        >
          Make Unhealthy
        </button>
      </div>
    </div>
  );
};
