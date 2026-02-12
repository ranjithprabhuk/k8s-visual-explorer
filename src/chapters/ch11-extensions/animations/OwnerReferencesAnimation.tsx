import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export function OwnerReferencesAnimation() {
  const [step, setStep] = useState(0);
  const timerRef = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => {
    const timer = setTimeout(() => {
      setStep((s) => (s + 1) % 4);
    }, 2500);
    timerRef.current = timer;
    return () => clearTimeout(timerRef.current);
  }, [step]);

  const showTree = step >= 0;
  const highlightRefs = step >= 1;
  const startDelete = step >= 2;
  const cascadeComplete = step >= 3;

  return (
    <div className="relative w-full h-full flex items-center justify-center bg-gradient-to-br from-indigo-50 to-green-50 p-8">
      <div className="relative">
        {/* Tree structure */}
        <AnimatePresence>
          {showTree && !cascadeComplete && (
            <motion.div
              className="space-y-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {/* Deployment (parent) */}
              <div className="flex flex-col items-center">
                <motion.div
                  className={`bg-gradient-to-br from-indigo-500 to-purple-600 text-white rounded-lg shadow-xl px-6 py-4 ${
                    startDelete ? 'ring-4 ring-red-400' : ''
                  }`}
                  animate={{
                    scale: startDelete ? 0.95 : 1,
                    opacity: startDelete ? 0.7 : 1,
                  }}
                  exit={{ scale: 0.5, opacity: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="flex items-center gap-3">
                    <div className="text-2xl">📦</div>
                    <div>
                      <div className="font-bold">Deployment</div>
                      <div className="text-xs opacity-80">web-app</div>
                    </div>
                    {startDelete && (
                      <motion.div
                        className="ml-2 text-red-300"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                      >
                        ❌
                      </motion.div>
                    )}
                  </div>
                </motion.div>

                {/* Connection lines */}
                <motion.div
                  className="w-0.5 h-8 bg-indigo-300"
                  animate={{ opacity: startDelete ? 0.3 : 1 }}
                />
                <div className="flex gap-12">
                  <motion.div
                    className="w-0.5 h-8 bg-indigo-300"
                    animate={{ opacity: startDelete ? 0.3 : 1 }}
                  />
                  <motion.div
                    className="w-0.5 h-8 bg-indigo-300"
                    animate={{ opacity: startDelete ? 0.3 : 1 }}
                  />
                </div>
              </div>

              {/* ReplicaSets (children) */}
              <div className="flex gap-12 justify-center">
                {[1, 2].map((idx) => (
                  <motion.div
                    key={idx}
                    className="flex flex-col items-center"
                    exit={{ scale: 0.5, opacity: 0, y: -20 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                  >
                    <motion.div
                      className={`bg-white rounded-lg shadow-lg px-4 py-3 border-2 ${
                        highlightRefs ? 'border-indigo-400' : 'border-gray-200'
                      }`}
                      animate={{
                        scale: startDelete ? 0.9 : 1,
                        opacity: startDelete ? 0.5 : 1,
                      }}
                    >
                      <div className="flex items-center gap-2">
                        <div className="text-xl">📋</div>
                        <div>
                          <div className="font-semibold text-sm">ReplicaSet</div>
                          <div className="text-xs text-gray-500">rs-{idx}</div>
                        </div>
                      </div>
                      {highlightRefs && (
                        <motion.div
                          className="mt-2 text-[10px] bg-indigo-50 rounded px-2 py-1 text-indigo-700"
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                        >
                          ownerRef: Deployment
                        </motion.div>
                      )}
                    </motion.div>

                    {/* Pod connections */}
                    <motion.div
                      className="w-0.5 h-6 bg-gray-300"
                      animate={{ opacity: startDelete ? 0.3 : 1 }}
                    />

                    {/* Pods (grandchildren) */}
                    <motion.div
                      className={`bg-white rounded-lg shadow px-3 py-2 border ${
                        highlightRefs ? 'border-indigo-300' : 'border-gray-200'
                      }`}
                      animate={{
                        scale: startDelete ? 0.85 : 1,
                        opacity: startDelete ? 0.4 : 1,
                      }}
                      exit={{ scale: 0.5, opacity: 0, y: -10 }}
                      transition={{ duration: 0.5, delay: 0.4 }}
                    >
                      <div className="flex items-center gap-2">
                        <div className="text-sm">🔵</div>
                        <div className="text-xs font-medium">Pod-{idx}</div>
                      </div>
                      {highlightRefs && (
                        <motion.div
                          className="mt-1 text-[9px] bg-indigo-50 rounded px-1 py-0.5 text-indigo-600"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                        >
                          ownerRef: RS
                        </motion.div>
                      )}
                    </motion.div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Deletion complete message */}
        {cascadeComplete && (
          <motion.div
            className="absolute inset-0 flex items-center justify-center"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <div className="bg-gradient-to-br from-green-500 to-emerald-600 text-white rounded-xl px-8 py-6 shadow-2xl text-center">
              <div className="text-4xl mb-3">🌳</div>
              <div className="font-bold text-xl mb-2">Cascading Deletion</div>
              <div className="text-sm opacity-90">All children removed automatically</div>
            </div>
          </motion.div>
        )}
      </div>

      {/* Orphan policy option */}
      {step === 1 && (
        <motion.div
          className="absolute bottom-8 right-8 bg-yellow-50 border-2 border-yellow-300 rounded-lg px-4 py-3 shadow-lg max-w-xs"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <div className="text-xs">
            <div className="font-semibold text-yellow-800 mb-1">Alternative: Orphan Policy</div>
            <div className="text-yellow-700">
              --cascade=orphan would leave children running
            </div>
          </div>
        </motion.div>
      )}

      {/* Annotation */}
      <div className="absolute top-4 left-4 text-xs text-gray-600 bg-white/80 rounded px-2 py-1">
        {step === 0 && 'Parent-child resource tree'}
        {step === 1 && 'Owner references link resources'}
        {step === 2 && 'Deleting parent Deployment...'}
        {step === 3 && 'Cascade deleted all children'}
      </div>
    </div>
  );
}
