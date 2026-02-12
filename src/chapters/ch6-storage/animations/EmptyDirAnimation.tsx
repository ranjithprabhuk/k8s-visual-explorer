import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';

type Phase = 'empty' | 'pod-creating' | 'pod-active' | 'writing' | 'reading' | 'pod-deleting' | 'deleted';

export function EmptyDirAnimation() {
  const [phase, setPhase] = useState<Phase>('empty');
  const [files, setFiles] = useState<string[]>([]);
  const timerRef = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const startLifecycle = () => {
    setPhase('pod-creating');
    setFiles([]);

    timerRef.current = setTimeout(() => {
      setPhase('pod-active');

      timerRef.current = setTimeout(() => {
        setPhase('writing');
        setFiles(['config.json', 'data.txt']);

        timerRef.current = setTimeout(() => {
          setPhase('reading');

          timerRef.current = setTimeout(() => {
            setPhase('pod-deleting');

            timerRef.current = setTimeout(() => {
              setPhase('deleted');
              setFiles([]);

              timerRef.current = setTimeout(() => {
                setPhase('empty');
              }, 1500);
            }, 1000);
          }, 1500);
        }, 1500);
      }, 1000);
    }, 1000);
  };

  const reset = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setPhase('empty');
    setFiles([]);
  };

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-8 bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-950/20 dark:to-orange-900/20 rounded-lg">
      <div className="flex gap-4 mb-6">
        <button
          onClick={startLifecycle}
          disabled={phase !== 'empty'}
          className="text-[10px] px-3 py-1 rounded-full bg-harbor-border/50 text-harbor-muted hover:bg-harbor-border transition-colors disabled:opacity-40"
        >
          Start Lifecycle
        </button>
        <button
          onClick={reset}
          disabled={phase === 'empty'}
          className="text-[10px] px-3 py-1 rounded-full bg-red-500/20 text-red-700 dark:text-red-300 hover:bg-red-500/30 transition-colors disabled:opacity-40"
        >
          Reset
        </button>
      </div>

      <div className="relative min-h-[300px] flex items-center justify-center">
        <AnimatePresence mode="wait">
          {phase === 'empty' && (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center"
            >
              <div className="text-4xl mb-2">⚪</div>
              <div className="text-sm text-harbor-muted">No pod exists yet</div>
            </motion.div>
          )}

          {phase === 'pod-creating' && (
            <motion.div
              key="creating"
              initial={{ scale: 0, opacity: 0, rotate: 0 }}
              animate={{ scale: 1, opacity: 1, rotate: 360 }}
              exit={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1 }}
              className="border-4 border-dashed border-blue-400 dark:border-blue-600 rounded-2xl p-6 bg-blue-50/50 dark:bg-blue-950/20"
            >
              <div className="text-center">
                <div className="text-3xl mb-2">🔄</div>
                <div className="text-sm text-blue-600 dark:text-blue-400 font-semibold">Creating Pod...</div>
              </div>
            </motion.div>
          )}

          {(phase === 'pod-active' || phase === 'writing' || phase === 'reading') && (
            <motion.div
              key="active"
              initial={{ scale: 1, opacity: 1 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              className="relative border-4 border-blue-400 dark:border-blue-600 rounded-2xl p-6 bg-blue-50 dark:bg-blue-950/30 shadow-lg"
            >
              <div className="absolute -top-3 left-4 px-2 bg-blue-400 dark:bg-blue-600 text-white text-[10px] font-bold rounded">
                POD
              </div>

              <div className="flex gap-8 items-start">
                {/* Container 1 */}
                <motion.div
                  animate={phase === 'writing' ? { scale: [1, 1.1, 1] } : {}}
                  transition={{ duration: 0.5, repeat: phase === 'writing' ? 2 : 0 }}
                  className="border-2 border-purple-400 dark:border-purple-600 rounded-lg p-3 bg-purple-50 dark:bg-purple-950/30"
                >
                  <div className="text-[10px] font-bold text-purple-700 dark:text-purple-300 mb-1">Container 1</div>
                  <div className="text-2xl">📝</div>
                  {phase === 'writing' && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="text-[8px] text-purple-600 dark:text-purple-400 mt-1"
                    >
                      Writing...
                    </motion.div>
                  )}
                </motion.div>

                {/* emptyDir Volume */}
                <motion.div
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="relative border-2 border-orange-400 dark:border-orange-600 rounded-lg p-3 bg-orange-50 dark:bg-orange-950/30 min-w-[100px]"
                >
                  <div className="text-[10px] font-bold text-orange-700 dark:text-orange-300 mb-1">emptyDir</div>
                  <div className="text-2xl mb-2">📂</div>
                  {phase === 'pod-active' && (
                    <div className="text-[8px] text-harbor-muted italic">Empty shelf</div>
                  )}
                  <div className="space-y-1">
                    <AnimatePresence>
                      {files.map((file) => (
                        <motion.div
                          key={file}
                          initial={{ x: -20, opacity: 0 }}
                          animate={{ x: 0, opacity: 1 }}
                          exit={{ x: 20, opacity: 0 }}
                          className="text-[8px] bg-white dark:bg-gray-800 px-2 py-1 rounded border border-orange-300 dark:border-orange-700"
                        >
                          {file}
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>
                </motion.div>

                {/* Container 2 */}
                <motion.div
                  animate={phase === 'reading' ? { scale: [1, 1.1, 1] } : {}}
                  transition={{ duration: 0.5, repeat: phase === 'reading' ? 2 : 0 }}
                  className="border-2 border-green-400 dark:border-green-600 rounded-lg p-3 bg-green-50 dark:bg-green-950/30"
                >
                  <div className="text-[10px] font-bold text-green-700 dark:text-green-300 mb-1">Container 2</div>
                  <div className="text-2xl">📖</div>
                  {phase === 'reading' && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="text-[8px] text-green-600 dark:text-green-400 mt-1"
                    >
                      Reading...
                    </motion.div>
                  )}
                </motion.div>
              </div>
            </motion.div>
          )}

          {phase === 'pod-deleting' && (
            <motion.div
              key="deleting"
              initial={{ scale: 1, opacity: 1 }}
              animate={{ scale: 0.8, opacity: 0.3, rotate: -10 }}
              exit={{ scale: 0, opacity: 0 }}
              className="border-4 border-red-400 dark:border-red-600 rounded-2xl p-6 bg-red-50 dark:bg-red-950/30"
            >
              <div className="text-center">
                <div className="text-3xl mb-2">🗑️</div>
                <div className="text-sm text-red-600 dark:text-red-400 font-semibold">Deleting Pod...</div>
              </div>
            </motion.div>
          )}

          {phase === 'deleted' && (
            <motion.div
              key="deleted"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center"
            >
              <div className="text-4xl mb-2">💨</div>
              <div className="text-sm text-red-600 dark:text-red-400 font-semibold">Pod deleted!</div>
              <div className="text-xs text-harbor-muted mt-1">emptyDir and all data vanished</div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="mt-6 text-center max-w-md">
        <div className="text-xs text-harbor-muted mb-2">
          <span className="font-semibold text-orange-600 dark:text-orange-400">emptyDir</span> lifecycle: Created empty
          with pod → containers share temp data → destroyed with pod deletion
        </div>
        <div className="text-[10px] text-harbor-muted/70">
          Phase: <span className="font-mono font-semibold">{phase}</span>
        </div>
      </div>
    </div>
  );
}
