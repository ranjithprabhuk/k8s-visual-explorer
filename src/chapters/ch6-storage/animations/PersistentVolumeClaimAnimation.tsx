import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

type Phase = 'creating-pvc' | 'matching' | 'binding' | 'bound' | 'mounting';

export function PersistentVolumeClaimAnimation() {
  const [phase, setPhase] = useState<Phase | null>(null);
  const [podMounted, setPodMounted] = useState(false);

  const startFlow = () => {
    setPhase('creating-pvc');
    setPodMounted(false);

    setTimeout(() => {
      setPhase('matching');
      setTimeout(() => {
        setPhase('binding');
        setTimeout(() => {
          setPhase('bound');
          setTimeout(() => {
            setPhase('mounting');
            setPodMounted(true);
          }, 1000);
        }, 1000);
      }, 1500);
    }, 1000);
  };

  const reset = () => {
    setPhase(null);
    setPodMounted(false);
  };

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-8 bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-950/20 dark:to-orange-900/20 rounded-lg">
      <div className="flex gap-4 mb-6">
        <button
          onClick={startFlow}
          disabled={phase !== null}
          className="text-[10px] px-3 py-1 rounded-full bg-harbor-border/50 text-harbor-muted hover:bg-harbor-border transition-colors disabled:opacity-40"
        >
          Start PVC Flow
        </button>
        <button
          onClick={reset}
          disabled={phase === null}
          className="text-[10px] px-3 py-1 rounded-full bg-red-500/20 text-red-700 dark:text-red-300 hover:bg-red-500/30 transition-colors disabled:opacity-40"
        >
          Reset
        </button>
      </div>

      <div className="relative min-h-[350px] w-full max-w-3xl flex items-center justify-center">
        <AnimatePresence mode="wait">
          {phase === null && (
            <motion.div
              key="initial"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center"
            >
              <div className="text-4xl mb-2">📋</div>
              <div className="text-sm text-harbor-muted">Click "Start PVC Flow" to begin</div>
            </motion.div>
          )}

          {phase === 'creating-pvc' && (
            <motion.div
              key="creating"
              initial={{ scale: 0, opacity: 0, y: -20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="text-center"
            >
              <div className="border-4 border-purple-400 dark:border-purple-600 rounded-2xl p-6 bg-purple-50 dark:bg-purple-950/30 shadow-lg">
                <div className="text-4xl mb-3">📋</div>
                <div className="text-sm font-bold text-purple-700 dark:text-purple-300">PersistentVolumeClaim</div>
                <div className="text-xs text-harbor-muted mt-2">Rental Agreement Created</div>
                <div className="mt-3 text-[10px] text-left bg-white dark:bg-gray-800 p-3 rounded border border-purple-300 dark:border-purple-700 space-y-1">
                  <div>
                    <span className="font-semibold">Size:</span> 5Gi
                  </div>
                  <div>
                    <span className="font-semibold">Access:</span> ReadWriteOnce
                  </div>
                  <div>
                    <span className="font-semibold">Class:</span> fast-ssd
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {phase === 'matching' && (
            <motion.div
              key="matching"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-8"
            >
              {/* PVC */}
              <div className="border-4 border-purple-400 dark:border-purple-600 rounded-2xl p-4 bg-purple-50 dark:bg-purple-950/30 shadow-lg">
                <div className="text-3xl mb-2">📋</div>
                <div className="text-[10px] font-bold text-purple-700 dark:text-purple-300">PVC</div>
                <div className="text-[9px] text-harbor-muted">Needs 5Gi</div>
              </div>

              {/* Matching Arrow */}
              <motion.div
                animate={{ x: [0, 10, 0] }}
                transition={{ duration: 1, repeat: Infinity }}
                className="flex flex-col items-center"
              >
                <div className="text-2xl">🔍</div>
                <div className="text-[8px] text-harbor-muted mt-1">Matching...</div>
              </motion.div>

              {/* Available PVs */}
              <div className="flex flex-col gap-2">
                <motion.div
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="border-2 border-green-400 dark:border-green-600 rounded-lg p-2 bg-green-50 dark:bg-green-950/30"
                >
                  <div className="text-xl">🏭</div>
                  <div className="text-[8px] text-green-700 dark:text-green-300">PV: 10Gi ✓</div>
                </motion.div>
                <div className="border-2 border-gray-300 dark:border-gray-700 rounded-lg p-2 bg-gray-50 dark:bg-gray-900/30 opacity-40">
                  <div className="text-xl">🏭</div>
                  <div className="text-[8px] text-gray-500">PV: 2Gi ✗</div>
                </div>
              </div>
            </motion.div>
          )}

          {(phase === 'binding' || phase === 'bound' || phase === 'mounting') && (
            <motion.div
              key="binding"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex items-center gap-6"
            >
              {/* PVC */}
              <motion.div
                animate={phase === 'binding' ? { scale: [1, 1.05, 1] } : {}}
                transition={{ duration: 0.5, repeat: phase === 'binding' ? Infinity : 0 }}
                className="border-4 border-purple-400 dark:border-purple-600 rounded-2xl p-4 bg-purple-50 dark:bg-purple-950/30 shadow-lg"
              >
                <div className="text-3xl mb-2">📋</div>
                <div className="text-[10px] font-bold text-purple-700 dark:text-purple-300">PVC</div>
                <div className="text-[9px] text-harbor-muted">data-claim</div>
              </motion.div>

              {/* Binding Line */}
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                className="relative"
              >
                <div className="w-32 h-2 bg-gradient-to-r from-purple-500 to-green-500 rounded-full" />
                {phase === 'binding' && (
                  <motion.div
                    animate={{ x: [0, 120, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="absolute top-1/2 left-0 transform -translate-y-1/2"
                  >
                    <div className="text-xl">⚡</div>
                  </motion.div>
                )}
                {(phase === 'bound' || phase === 'mounting') && (
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-orange-500 text-white px-2 py-0.5 rounded-full text-[8px] font-bold">
                    BOUND
                  </div>
                )}
              </motion.div>

              {/* PV */}
              <motion.div
                animate={phase === 'binding' ? { scale: [1, 1.05, 1] } : {}}
                transition={{ duration: 0.5, repeat: phase === 'binding' ? Infinity : 0 }}
                className="border-4 border-green-400 dark:border-green-600 rounded-2xl p-4 bg-green-50 dark:bg-green-950/30 shadow-lg"
              >
                <div className="text-3xl mb-2">🏭</div>
                <div className="text-[10px] font-bold text-green-700 dark:text-green-300">PV</div>
                <div className="text-[9px] text-harbor-muted">10Gi warehouse</div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Pod mounting */}
        <AnimatePresence>
          {podMounted && (
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="absolute bottom-0 left-1/2 transform -translate-x-1/2"
            >
              <div className="border-4 border-blue-400 dark:border-blue-600 rounded-xl p-3 bg-blue-50 dark:bg-blue-950/30 shadow-lg">
                <div className="flex items-center gap-3">
                  <div className="text-2xl">📦</div>
                  <div>
                    <div className="text-[10px] font-bold text-blue-700 dark:text-blue-300">Pod</div>
                    <div className="text-[8px] text-harbor-muted">Mounted PVC ✓</div>
                  </div>
                </div>
              </div>
              <motion.div
                initial={{ scaleY: 0 }}
                animate={{ scaleY: 1 }}
                className="absolute -top-10 left-1/2 transform -translate-x-1/2 w-1 h-10 bg-blue-400 dark:bg-blue-600"
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Status Display */}
      <div className="mt-6 text-center">
        <div className="text-[10px] font-mono text-harbor-muted mb-2">
          Phase: <span className="font-bold text-orange-600 dark:text-orange-400">{phase || 'idle'}</span>
        </div>
      </div>

      {/* Info */}
      <div className="mt-4 bg-purple-50 dark:bg-purple-950/30 border border-purple-200 dark:border-purple-800 rounded-lg p-3 max-w-lg">
        <div className="text-xs text-harbor-muted">
          <span className="font-semibold text-purple-700 dark:text-purple-300">PVC Flow:</span>
          {' '}Create claim → Match available PV → Bind 1:1 → Pod mounts the PVC. Claims abstract storage details from applications.
        </div>
      </div>
    </div>
  );
}
