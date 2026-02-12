import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';

type Pod = {
  id: number;
  version: 'v1' | 'v2';
  ready: boolean;
};

type Stage = 'idle' | 'running' | 'paused' | 'complete';

export function RollingUpdateAnimation() {
  const [pods, setPods] = useState<Pod[]>([
    { id: 1, version: 'v1', ready: true },
    { id: 2, version: 'v1', ready: true },
    { id: 3, version: 'v1', ready: true },
    { id: 4, version: 'v1', ready: true },
  ]);
  const [stage, setStage] = useState<Stage>('idle');
  const [progress, setProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState(0);
  const timerRef = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => {
    if (stage !== 'running') return;

    const v1Pods = pods.filter((p) => p.version === 'v1');
    if (v1Pods.length === 0) {
      setStage('complete');
      setProgress(100);
      return;
    }

    timerRef.current = setTimeout(() => {
      const nextId = Math.max(...pods.map((p) => p.id)) + 1;
      setPods((prev) => [...prev, { id: nextId, version: 'v2', ready: false }]);
      setCurrentStep((prev) => prev + 1);

      setTimeout(() => {
        setPods((prev) =>
          prev.map((p) => (p.id === nextId ? { ...p, ready: true } : p))
        );

        setTimeout(() => {
          setPods((prev) => prev.filter((p) => !(p.version === 'v1' && p.id === v1Pods[0].id)));
          setProgress((currentStep + 1) * 25);
        }, 500);
      }, 1000);
    }, 500);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [stage, pods, currentStep]);

  const startUpdate = () => {
    setStage('running');
    setCurrentStep(0);
    setProgress(0);
  };

  const pauseUpdate = () => {
    setStage('paused');
  };

  const resumeUpdate = () => {
    setStage('running');
  };

  const reset = () => {
    setStage('idle');
    setPods([
      { id: 1, version: 'v1', ready: true },
      { id: 2, version: 'v1', ready: true },
      { id: 3, version: 'v1', ready: true },
      { id: 4, version: 'v1', ready: true },
    ]);
    setProgress(0);
    setCurrentStep(0);
  };

  const v1Count = pods.filter((p) => p.version === 'v1').length;
  const v2Count = pods.filter((p) => p.version === 'v2').length;

  return (
    <div className="w-full h-full flex flex-col items-center justify-center gap-6 p-8">
      <div className="text-center space-y-2">
        <h3 className="text-lg font-semibold text-harbor-text">
          Rolling Update
        </h3>
        <p className="text-sm text-harbor-muted">
          Zero-downtime version updates
        </p>
      </div>

      <div className="w-full max-w-md space-y-2">
        <div className="flex justify-between text-xs text-harbor-muted">
          <span>Update Progress</span>
          <span>{progress}%</span>
        </div>
        <div className="h-2 bg-harbor-border/30 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-[#06B6D4] to-[#10B981]"
            style={{ width: `${progress}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-4 justify-center items-center min-h-[200px]">
        <AnimatePresence mode="popLayout">
          {pods.map((pod) => (
            <motion.div
              key={pod.id}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="relative"
            >
              <div
                className={`w-16 h-16 rounded-lg flex items-center justify-center shadow-lg ${
                  pod.version === 'v1'
                    ? 'bg-gradient-to-br from-blue-500 to-blue-600'
                    : 'bg-gradient-to-br from-[#10B981] to-[#059669]'
                }`}
              >
                <div className="text-2xl">📦</div>
              </div>
              <div
                className={`absolute -top-2 -right-2 w-6 h-6 rounded-full border flex items-center justify-center text-xs font-semibold ${
                  pod.ready
                    ? 'bg-[#10B981] border-[#10B981] text-white'
                    : 'bg-yellow-500 border-yellow-500 text-white animate-pulse'
                }`}
              >
                {pod.ready ? '✓' : '...'}
              </div>
              <div className="absolute -bottom-6 left-0 right-0 text-center text-[10px] text-harbor-subtle">
                {pod.version}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <div className="flex gap-6 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-gradient-to-br from-blue-500 to-blue-600"></div>
          <span className="text-harbor-muted">v1: {v1Count}</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-gradient-to-br from-[#10B981] to-[#059669]"></div>
          <span className="text-harbor-muted">v2: {v2Count}</span>
        </div>
      </div>

      <div className="text-xs text-center text-harbor-subtle">
        <div>maxSurge: 1 (max 5 pods during update)</div>
        <div>maxUnavailable: 0 (always 4+ available)</div>
      </div>

      <div className="flex gap-3">
        <button
          onClick={startUpdate}
          disabled={stage !== 'idle'}
          className="text-[10px] px-3 py-1 rounded-full bg-harbor-border/50 text-harbor-muted hover:bg-harbor-border transition-colors disabled:opacity-40"
        >
          Start Update
        </button>
        <button
          onClick={pauseUpdate}
          disabled={stage !== 'running'}
          className="text-[10px] px-3 py-1 rounded-full bg-harbor-border/50 text-harbor-muted hover:bg-harbor-border transition-colors disabled:opacity-40"
        >
          Pause
        </button>
        <button
          onClick={resumeUpdate}
          disabled={stage !== 'paused'}
          className="text-[10px] px-3 py-1 rounded-full bg-harbor-border/50 text-harbor-muted hover:bg-harbor-border transition-colors disabled:opacity-40"
        >
          Resume
        </button>
        <button
          onClick={reset}
          className="text-[10px] px-3 py-1 rounded-full bg-harbor-border/50 text-harbor-muted hover:bg-harbor-border transition-colors disabled:opacity-40"
        >
          Reset
        </button>
      </div>

      <div className="text-xs text-center text-harbor-subtle">
        {stage === 'idle' && 'Ready to update deployment'}
        {stage === 'running' && '🔄 Rolling update in progress...'}
        {stage === 'paused' && '⏸ Update paused'}
        {stage === 'complete' && '✓ Update complete - All pods running v2'}
      </div>
    </div>
  );
}
