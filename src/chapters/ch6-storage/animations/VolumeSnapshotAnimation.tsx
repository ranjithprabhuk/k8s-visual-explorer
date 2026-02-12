import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

type Phase = 'idle' | 'taking-snapshot' | 'snapshot-ready' | 'restoring' | 'restored';

export function VolumeSnapshotAnimation() {
  const [phase, setPhase] = useState<Phase>('idle');
  const [pvData] = useState(['app-data.db', 'config.json', 'logs.txt']);

  const handleTakeSnapshot = () => {
    setPhase('taking-snapshot');
    setTimeout(() => {
      setPhase('snapshot-ready');
    }, 2000);
  };

  const handleRestore = () => {
    setPhase('restoring');
    setTimeout(() => {
      setPhase('restored');
    }, 2000);
  };

  const handleReset = () => {
    setPhase('idle');
  };

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-8 bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-950/20 dark:to-orange-900/20 rounded-lg">
      <div className="flex gap-3 mb-6">
        <button
          onClick={handleTakeSnapshot}
          disabled={phase !== 'idle'}
          className="text-[10px] px-3 py-1 rounded-full bg-harbor-border/50 text-harbor-muted hover:bg-harbor-border transition-colors disabled:opacity-40"
        >
          Take Snapshot
        </button>
        <button
          onClick={handleRestore}
          disabled={phase !== 'snapshot-ready' && phase !== 'restored'}
          className="text-[10px] px-3 py-1 rounded-full bg-harbor-border/50 text-harbor-muted hover:bg-harbor-border transition-colors disabled:opacity-40"
        >
          Restore from Snapshot
        </button>
        <button
          onClick={handleReset}
          className="text-[10px] px-3 py-1 rounded-full bg-red-500/20 text-red-700 dark:text-red-300 hover:bg-red-500/30 transition-colors"
        >
          Reset
        </button>
      </div>

      <div className="relative min-h-[300px] w-full max-w-3xl flex items-center justify-center">
        {/* Original PV (always visible) */}
        <motion.div
          animate={
            phase === 'taking-snapshot'
              ? { scale: [1, 1.05, 1] }
              : {}
          }
          className="absolute left-0 top-1/2 transform -translate-y-1/2"
        >
          <div className="relative border-4 border-green-400 dark:border-green-600 rounded-2xl p-4 bg-green-50 dark:bg-green-950/30 shadow-lg">
            <div className="text-center mb-2">
              <div className="text-3xl mb-1">🏭</div>
              <div className="text-[10px] font-bold text-green-700 dark:text-green-300">Original PV</div>
            </div>
            <div className="space-y-1">
              {pvData.map((file) => (
                <div
                  key={file}
                  className="text-[8px] bg-white dark:bg-gray-800 px-2 py-1 rounded border border-green-300 dark:border-green-700"
                >
                  {file}
                </div>
              ))}
            </div>

            {phase === 'taking-snapshot' && (
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="absolute -top-12 left-1/2 transform -translate-x-1/2"
              >
                <motion.div
                  animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
                  transition={{ duration: 0.5, repeat: 3 }}
                  className="text-4xl"
                >
                  📸
                </motion.div>
              </motion.div>
            )}
          </div>
        </motion.div>

        {/* Snapshot */}
        <AnimatePresence>
          {(phase === 'snapshot-ready' || phase === 'restoring' || phase === 'restored') && (
            <motion.div
              initial={{ scale: 0, opacity: 0, x: -100 }}
              animate={{ scale: 1, opacity: 1, x: 0 }}
              exit={{ scale: 0, opacity: 0 }}
              className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10"
            >
              <div className="relative border-4 border-purple-400 dark:border-purple-600 rounded-2xl p-4 bg-purple-50 dark:bg-purple-950/30 shadow-xl">
                <div className="absolute -top-3 -right-3 bg-purple-500 text-white text-[10px] px-2 py-1 rounded-full font-bold">
                  Snapshot
                </div>
                <div className="text-center mb-2">
                  <motion.div
                    animate={phase === 'restoring' ? { rotate: [0, -10, 10, 0] } : {}}
                    transition={{ duration: 0.5, repeat: phase === 'restoring' ? Infinity : 0 }}
                    className="text-3xl mb-1"
                  >
                    📸
                  </motion.div>
                  <div className="text-[10px] font-bold text-purple-700 dark:text-purple-300">VolumeSnapshot</div>
                  <div className="text-[8px] text-harbor-muted">Point-in-time copy</div>
                </div>
                <div className="space-y-1 opacity-70">
                  {pvData.map((file) => (
                    <div
                      key={file}
                      className="text-[8px] bg-purple-100 dark:bg-purple-900/50 px-2 py-1 rounded border border-purple-300 dark:border-purple-700"
                    >
                      {file}
                    </div>
                  ))}
                </div>
                {phase === 'restoring' && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="absolute inset-0 flex items-center justify-center bg-purple-500/20 rounded-2xl"
                  >
                    <div className="text-2xl">⚡</div>
                  </motion.div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Restored PV */}
        <AnimatePresence>
          {(phase === 'restoring' || phase === 'restored') && (
            <motion.div
              initial={{ scale: 0, opacity: 0, x: 100 }}
              animate={{ scale: 1, opacity: 1, x: 0 }}
              exit={{ scale: 0, opacity: 0 }}
              className="absolute right-0 top-1/2 transform -translate-y-1/2"
            >
              <div className="relative border-4 border-blue-400 dark:border-blue-600 rounded-2xl p-4 bg-blue-50 dark:bg-blue-950/30 shadow-lg">
                <div className="absolute -top-3 -right-3 bg-blue-500 text-white text-[10px] px-2 py-1 rounded-full font-bold">
                  Restored
                </div>
                <div className="text-center mb-2">
                  <div className="text-3xl mb-1">🏭</div>
                  <div className="text-[10px] font-bold text-blue-700 dark:text-blue-300">New PV</div>
                  <div className="text-[8px] text-harbor-muted">From snapshot</div>
                </div>
                <div className="space-y-1">
                  {pvData.map((file) => (
                    <motion.div
                      key={file}
                      initial={{ x: -10, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: 0.1 }}
                      className="text-[8px] bg-white dark:bg-gray-800 px-2 py-1 rounded border border-blue-300 dark:border-blue-700"
                    >
                      {file}
                    </motion.div>
                  ))}
                </div>
                {phase === 'restored' && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.5 }}
                    className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 bg-green-500 text-white text-[10px] px-2 py-1 rounded-full"
                  >
                    ✓ Restored
                  </motion.div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Arrows */}
        {phase === 'taking-snapshot' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute left-1/4 top-1/4"
          >
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 0.8, repeat: Infinity }}
              className="text-2xl"
            >
              ⬆️
            </motion.div>
          </motion.div>
        )}

        {phase === 'restoring' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute right-1/4 top-1/4"
          >
            <motion.div
              animate={{ x: [0, 10, 0] }}
              transition={{ duration: 0.8, repeat: Infinity }}
              className="text-2xl"
            >
              ➡️
            </motion.div>
          </motion.div>
        )}
      </div>

      {/* Phase Indicator */}
      <div className="mt-6 text-center">
        <div className="text-[10px] font-mono text-harbor-muted mb-3">
          Phase: <span className="font-bold text-orange-600 dark:text-orange-400">{phase}</span>
        </div>
      </div>

      {/* Info Boxes */}
      <div className="mt-2 flex gap-4 max-w-3xl">
        <div className="flex-1 bg-purple-50 dark:bg-purple-950/30 border border-purple-200 dark:border-purple-800 rounded-lg p-3">
          <div className="flex items-center gap-2 mb-1">
            <div className="text-lg">📸</div>
            <div className="text-[10px] font-bold text-purple-700 dark:text-purple-300">Snapshot</div>
          </div>
          <div className="text-[9px] text-harbor-muted">
            Captures exact state of PV at a moment. Space-efficient copy-on-write. Perfect for backups before risky changes.
          </div>
        </div>

        <div className="flex-1 bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 rounded-lg p-3">
          <div className="flex items-center gap-2 mb-1">
            <div className="text-lg">🔄</div>
            <div className="text-[10px] font-bold text-blue-700 dark:text-blue-300">Restore</div>
          </div>
          <div className="text-[9px] text-harbor-muted">
            Creates new PV from snapshot. Use for disaster recovery, cloning environments, or creating test datasets.
          </div>
        </div>
      </div>
    </div>
  );
}
