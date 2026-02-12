import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';

type Revision = {
  number: number;
  version: string;
  description: string;
};

type Pod = {
  id: number;
  version: string;
};

export function RollbackAnimation() {
  const [revisions] = useState<Revision[]>([
    { number: 1, version: 'v1', description: 'Initial deployment' },
    { number: 2, version: 'v2', description: 'Added new features' },
    { number: 3, version: 'v3', description: 'Performance improvements' },
  ]);
  const [currentRevision, setCurrentRevision] = useState(3);
  const [pods, setPods] = useState<Pod[]>([
    { id: 1, version: 'v3' },
    { id: 2, version: 'v3' },
    { id: 3, version: 'v3' },
    { id: 4, version: 'v3' },
  ]);
  const [isRollingBack, setIsRollingBack] = useState(false);
  const [rollbackStep, setRollbackStep] = useState(0);
  const timerRef = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => {
    if (!isRollingBack) return;

    if (rollbackStep >= pods.length) {
      setIsRollingBack(false);
      setRollbackStep(0);
      return;
    }

    timerRef.current = setTimeout(() => {
      const targetVersion = revisions.find((r) => r.number === currentRevision - 1)?.version || 'v2';
      setPods((prev) =>
        prev.map((p, i) => (i === rollbackStep ? { ...p, version: targetVersion } : p))
      );
      setRollbackStep((prev) => prev + 1);
    }, 800);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [isRollingBack, rollbackStep, pods.length, currentRevision, revisions]);

  const deployVersion = (revisionNumber: number) => {
    const targetVersion = revisions.find((r) => r.number === revisionNumber)?.version || 'v1';
    setPods((prev) => prev.map((p) => ({ ...p, version: targetVersion })));
    setCurrentRevision(revisionNumber);
  };

  const rollback = () => {
    if (currentRevision === 1 || isRollingBack) return;
    setIsRollingBack(true);
    setRollbackStep(0);
    setCurrentRevision((prev) => prev - 1);
  };

  const reset = () => {
    setPods([
      { id: 1, version: 'v3' },
      { id: 2, version: 'v3' },
      { id: 3, version: 'v3' },
      { id: 4, version: 'v3' },
    ]);
    setCurrentRevision(3);
    setIsRollingBack(false);
    setRollbackStep(0);
  };

  const getVersionColor = (version: string) => {
    switch (version) {
      case 'v1':
        return 'from-blue-500 to-blue-600';
      case 'v2':
        return 'from-purple-500 to-purple-600';
      case 'v3':
        return 'from-[#10B981] to-[#059669]';
      default:
        return 'from-gray-500 to-gray-600';
    }
  };

  return (
    <div className="w-full h-full flex flex-col items-center justify-center gap-6 p-8">
      <div className="text-center space-y-2">
        <h3 className="text-lg font-semibold text-harbor-text">
          Rollback
        </h3>
        <p className="text-sm text-harbor-muted">
          Revert to previous deployment versions
        </p>
      </div>

      <div className="flex gap-8 items-start">
        <div className="space-y-2">
          <div className="text-xs text-center text-harbor-muted mb-3">Revision History</div>
          <div className="space-y-2">
            {revisions
              .slice()
              .reverse()
              .map((rev) => (
                <motion.div
                  key={rev.number}
                  className={`p-3 rounded-lg border cursor-pointer transition-colors ${
                    currentRevision === rev.number
                      ? 'border-[#06B6D4] bg-[#06B6D4]/10'
                      : 'border-harbor-border bg-harbor-card hover:border-harbor-border/50'
                  }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <div className="text-xs font-semibold text-harbor-text">
                      Revision {rev.number}
                    </div>
                    {currentRevision === rev.number && (
                      <div className="text-[10px] px-2 py-0.5 rounded bg-[#06B6D4] text-white">
                        Current
                      </div>
                    )}
                  </div>
                  <div className="text-[10px] text-harbor-muted">{rev.version}</div>
                  <div className="text-[10px] text-harbor-subtle">{rev.description}</div>
                </motion.div>
              ))}
          </div>
        </div>

        <div className="space-y-4">
          <div className="text-xs text-center text-harbor-muted mb-3">Running Pods</div>
          <div className="flex flex-wrap gap-3 justify-center items-center w-48">
            <AnimatePresence mode="popLayout">
              {pods.map((pod) => (
                <motion.div
                  key={pod.id}
                  layout
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="relative"
                >
                  <div
                    className={`w-14 h-14 rounded-lg bg-gradient-to-br ${getVersionColor(
                      pod.version
                    )} flex items-center justify-center shadow-lg`}
                  >
                    <div className="text-xl">📦</div>
                  </div>
                  <div className="absolute -bottom-5 left-0 right-0 text-center text-[10px] text-harbor-subtle">
                    {pod.version}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>

      <div className="flex gap-3">
        <button
          onClick={() => deployVersion(2)}
          disabled={isRollingBack || currentRevision === 2}
          className="text-[10px] px-3 py-1 rounded-full bg-harbor-border/50 text-harbor-muted hover:bg-harbor-border transition-colors disabled:opacity-40"
        >
          Deploy v2
        </button>
        <button
          onClick={() => deployVersion(3)}
          disabled={isRollingBack || currentRevision === 3}
          className="text-[10px] px-3 py-1 rounded-full bg-harbor-border/50 text-harbor-muted hover:bg-harbor-border transition-colors disabled:opacity-40"
        >
          Deploy v3
        </button>
        <button
          onClick={rollback}
          disabled={isRollingBack || currentRevision === 1}
          className="text-[10px] px-3 py-1 rounded-full bg-harbor-border/50 text-harbor-muted hover:bg-harbor-border transition-colors disabled:opacity-40"
        >
          ⏪ Rollback
        </button>
        <button
          onClick={reset}
          className="text-[10px] px-3 py-1 rounded-full bg-harbor-border/50 text-harbor-muted hover:bg-harbor-border transition-colors disabled:opacity-40"
        >
          Reset
        </button>
      </div>

      <div className="text-xs text-center text-harbor-subtle">
        {isRollingBack
          ? '⏪ Rolling back to previous version...'
          : `kubectl rollout history deployment/web-app (${revisions.length} revisions)`}
      </div>
    </div>
  );
}
