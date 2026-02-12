import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';

type Phase = 'idle' | 'pvc-created' | 'referencing-class' | 'provisioner-called' | 'pv-creating' | 'pv-created' | 'binding' | 'bound';

export function DynamicProvisioningAnimation() {
  const [phase, setPhase] = useState<Phase>('idle');
  const timerRef = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const startAutoSequence = () => {
    setPhase('pvc-created');

    timerRef.current = setTimeout(() => {
      setPhase('referencing-class');

      timerRef.current = setTimeout(() => {
        setPhase('provisioner-called');

        timerRef.current = setTimeout(() => {
          setPhase('pv-creating');

          timerRef.current = setTimeout(() => {
            setPhase('pv-created');

            timerRef.current = setTimeout(() => {
              setPhase('binding');

              timerRef.current = setTimeout(() => {
                setPhase('bound');
              }, 1000);
            }, 800);
          }, 1500);
        }, 1000);
      }, 1000);
    }, 1000);
  };

  const reset = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setPhase('idle');
  };

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-8 bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-950/20 dark:to-orange-900/20 rounded-lg">
      <div className="flex gap-4 mb-6">
        <button
          onClick={startAutoSequence}
          disabled={phase !== 'idle'}
          className="text-[10px] px-3 py-1 rounded-full bg-harbor-border/50 text-harbor-muted hover:bg-harbor-border transition-colors disabled:opacity-40"
        >
          Start Dynamic Provisioning
        </button>
        <button
          onClick={reset}
          disabled={phase === 'idle'}
          className="text-[10px] px-3 py-1 rounded-full bg-red-500/20 text-red-700 dark:text-red-300 hover:bg-red-500/30 transition-colors disabled:opacity-40"
        >
          Reset
        </button>
      </div>

      <div className="relative min-h-[300px] w-full max-w-3xl flex items-center justify-center">
        {/* Storage Class (always visible after start) */}
        <AnimatePresence>
          {phase !== 'idle' && (
            <motion.div
              initial={{ x: -100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              className="absolute left-0 top-1/2 transform -translate-y-1/2"
            >
              <div
                className={`border-4 rounded-2xl p-4 bg-yellow-50 dark:bg-yellow-950/30 shadow-lg ${
                  phase === 'referencing-class' ? 'border-yellow-500 ring-4 ring-yellow-400' : 'border-yellow-400 dark:border-yellow-600'
                }`}
              >
                <div className="text-center">
                  <div className="text-2xl mb-1">🏷️</div>
                  <div className="text-[10px] font-bold text-yellow-700 dark:text-yellow-300">StorageClass</div>
                  <div className="text-[8px] font-mono bg-yellow-100 dark:bg-yellow-900/50 px-2 py-0.5 rounded mt-1">
                    fast-ssd
                  </div>
                  <div className="text-[8px] text-harbor-muted mt-1">aws-ebs provisioner</div>
                </div>
                {phase === 'referencing-class' && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-2 -right-2 bg-yellow-500 text-white text-[8px] px-2 py-0.5 rounded-full"
                  >
                    Referenced!
                  </motion.div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Flow Area */}
        <div className="relative flex flex-col items-center justify-center gap-6">
          <AnimatePresence mode="wait">
            {phase === 'idle' && (
              <motion.div
                key="idle"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-center"
              >
                <div className="text-4xl mb-2">🔄</div>
                <div className="text-sm text-harbor-muted">Click to start auto-provisioning</div>
              </motion.div>
            )}

            {phase === 'pvc-created' && (
              <motion.div
                key="pvc"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                className="text-center"
              >
                <div className="border-4 border-purple-400 dark:border-purple-600 rounded-2xl p-6 bg-purple-50 dark:bg-purple-950/30 shadow-lg">
                  <div className="text-4xl mb-2">📋</div>
                  <div className="text-sm font-bold text-purple-700 dark:text-purple-300">PVC Created</div>
                  <div className="text-xs text-harbor-muted mt-2">Requesting 10Gi from fast-ssd class</div>
                  <div className="text-[10px] bg-purple-100 dark:bg-purple-900/50 px-3 py-1 rounded mt-2 inline-block">
                    storageClassName: fast-ssd
                  </div>
                </div>
              </motion.div>
            )}

            {(phase === 'referencing-class' || phase === 'provisioner-called') && (
              <motion.div
                key="reference"
                initial={{ opacity: 1 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex items-center gap-6"
              >
                <div className="border-4 border-purple-400 dark:border-purple-600 rounded-2xl p-4 bg-purple-50 dark:bg-purple-950/30 shadow-lg">
                  <div className="text-2xl">📋</div>
                  <div className="text-[10px] font-bold text-purple-700 dark:text-purple-300">PVC</div>
                </div>

                <motion.div
                  animate={{ x: [-5, 5, -5] }}
                  transition={{ duration: 0.5, repeat: Infinity }}
                  className="flex flex-col items-center"
                >
                  <div className="text-2xl">➡️</div>
                  <div className="text-[8px] text-harbor-muted mt-1">
                    {phase === 'referencing-class' ? 'Looking up...' : 'Calling...'}
                  </div>
                </motion.div>

                {phase === 'provisioner-called' && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1, rotate: 360 }}
                    className="text-4xl"
                  >
                    ⚙️
                  </motion.div>
                )}
              </motion.div>
            )}

            {phase === 'pv-creating' && (
              <motion.div
                key="creating"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-center"
              >
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                  className="text-5xl mb-3"
                >
                  🏗️
                </motion.div>
                <div className="text-sm font-bold text-orange-600 dark:text-orange-400">Provisioner Building PV</div>
                <div className="text-xs text-harbor-muted mt-2">Creating AWS EBS volume...</div>
              </motion.div>
            )}

            {(phase === 'pv-created' || phase === 'binding' || phase === 'bound') && (
              <motion.div
                key="complete"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex items-center gap-6"
              >
                <div className="border-4 border-purple-400 dark:border-purple-600 rounded-2xl p-4 bg-purple-50 dark:bg-purple-950/30 shadow-lg">
                  <div className="text-2xl">📋</div>
                  <div className="text-[10px] font-bold text-purple-700 dark:text-purple-300">PVC</div>
                </div>

                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  className="relative"
                >
                  <div className="w-24 h-2 bg-gradient-to-r from-purple-500 to-green-500 rounded-full" />
                  {phase === 'binding' && (
                    <motion.div
                      animate={{ x: [0, 90, 0] }}
                      transition={{ duration: 0.8, repeat: Infinity }}
                      className="absolute top-1/2 left-0 transform -translate-y-1/2"
                    >
                      <div className="text-xl">⚡</div>
                    </motion.div>
                  )}
                  {phase === 'bound' && (
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-green-500 text-white px-2 py-0.5 rounded-full text-[8px] font-bold">
                      BOUND
                    </div>
                  )}
                </motion.div>

                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: 'spring' }}
                  className="relative border-4 border-green-400 dark:border-green-600 rounded-2xl p-4 bg-green-50 dark:bg-green-950/30 shadow-lg"
                >
                  <div className="text-2xl mb-1">🏭</div>
                  <div className="text-[10px] font-bold text-green-700 dark:text-green-300">PV</div>
                  <div className="text-[8px] text-harbor-muted">Auto-created!</div>
                  {phase === 'bound' && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute -top-2 -right-2 bg-green-500 text-white text-[10px] px-2 py-1 rounded-full"
                    >
                      ✓
                    </motion.div>
                  )}
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Phase Indicator */}
      <div className="mt-6 text-center">
        <div className="text-[10px] font-mono text-harbor-muted">
          Phase: <span className="font-bold text-orange-600 dark:text-orange-400">{phase}</span>
        </div>
      </div>

      {/* Info */}
      <div className="mt-4 bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-950/30 dark:to-cyan-950/30 border border-blue-200 dark:border-blue-800 rounded-lg p-3 max-w-lg">
        <div className="text-xs text-harbor-muted space-y-1">
          <p>
            <span className="font-semibold text-blue-700 dark:text-blue-300">Dynamic Provisioning:</span>
            {' '}No pre-existing PV needed! The provisioner automatically creates storage when a PVC is submitted.
          </p>
          <p className="text-[10px]">
            This eliminates manual work and ensures storage matches requirements exactly. The modern way to handle Kubernetes storage.
          </p>
        </div>
      </div>
    </div>
  );
}
