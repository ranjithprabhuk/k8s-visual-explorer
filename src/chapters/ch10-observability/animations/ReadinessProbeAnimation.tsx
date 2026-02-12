import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export const ReadinessProbeAnimation = () => {
  const [isReady, setIsReady] = useState(true);
  const [isChecking, setIsChecking] = useState(false);
  const [checkCount, setCheckCount] = useState(0);
  const [trafficCount, setTrafficCount] = useState(0);
  const checkTimerRef = useRef<ReturnType<typeof setTimeout>>();
  const trafficTimerRef = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => {
    const runCheck = () => {
      setIsChecking(true);
      setCheckCount((prev) => prev + 1);

      checkTimerRef.current = setTimeout(() => {
        setIsChecking(false);
      }, 800);
    };

    const interval = setInterval(runCheck, 3000);
    runCheck();

    return () => {
      clearInterval(interval);
      if (checkTimerRef.current) clearTimeout(checkTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (isReady) {
      const interval = setInterval(() => {
        setTrafficCount((prev) => prev + 1);
      }, 1500);

      return () => clearInterval(interval);
    }
  }, [isReady]);

  useEffect(() => {
    return () => {
      if (trafficTimerRef.current) clearTimeout(trafficTimerRef.current);
    };
  }, []);

  return (
    <div className="flex flex-col items-center justify-center h-full space-y-6">
      <div className="flex items-center gap-12">
        <div className="flex flex-col items-center gap-4">
          <div className="text-xs text-harbor-muted">Service Endpoint</div>
          <div className="w-24 h-24 rounded-lg bg-purple-500/20 border-2 border-purple-500 flex items-center justify-center text-3xl">
            🌐
          </div>
          <div className="text-xs text-harbor-muted">Traffic: {trafficCount}</div>
        </div>

        <div className="relative h-32 flex items-center">
          <AnimatePresence>
            {isReady && (
              <motion.div
                key="connection"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                exit={{ scaleX: 0 }}
                className="h-1 w-32 bg-green-400 origin-left"
              />
            )}
          </AnimatePresence>
          <AnimatePresence>
            {isReady && (
              <motion.div
                key={trafficCount}
                initial={{ left: 0, opacity: 1 }}
                animate={{ left: '100%', opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.5, ease: 'linear' }}
                className="absolute w-3 h-3 bg-green-400 rounded-full"
                style={{ top: '50%', transform: 'translateY(-50%)' }}
              />
            )}
          </AnimatePresence>
          {!isReady && <div className="h-1 w-32 bg-harbor-border" />}
        </div>

        <motion.div
          className="relative"
          animate={isChecking ? { scale: 1.05 } : { scale: 1 }}
        >
          <div
            className={`w-32 h-32 rounded-lg flex items-center justify-center text-4xl transition-colors ${
              isReady ? 'bg-green-500/20 border-2 border-green-500' : 'bg-yellow-500/20 border-2 border-yellow-500'
            }`}
          >
            📦
          </div>
          <AnimatePresence>
            {isChecking && (
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0, opacity: 0 }}
                className="absolute -right-8 top-1/2 transform -translate-y-1/2 text-3xl"
              >
                🔍
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      <div className="bg-harbor-surface p-4 rounded-lg w-full max-w-md space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-harbor-muted">Readiness Status:</span>
          <span className={isReady ? 'text-green-400' : 'text-yellow-400'}>{isReady ? 'READY' : 'NOT READY'}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-harbor-muted">In Endpoints:</span>
          <span className="text-harbor-text">{isReady ? 'Yes' : 'No'}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-harbor-muted">Total Checks:</span>
          <span className="text-harbor-text">{checkCount}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-harbor-muted">Receiving Traffic:</span>
          <span className="text-harbor-text">{isReady ? 'Yes' : 'No'}</span>
        </div>
      </div>

      <div className="flex gap-2">
        <button
          onClick={() => setIsReady(true)}
          disabled={isReady}
          className="text-[10px] px-3 py-1 rounded-full bg-harbor-border/50 text-harbor-muted hover:bg-harbor-border transition-colors disabled:opacity-40"
        >
          Mark Ready
        </button>
        <button
          onClick={() => setIsReady(false)}
          disabled={!isReady}
          className="text-[10px] px-3 py-1 rounded-full bg-harbor-border/50 text-harbor-muted hover:bg-harbor-border transition-colors disabled:opacity-40"
        >
          Mark Not Ready
        </button>
      </div>
    </div>
  );
};
