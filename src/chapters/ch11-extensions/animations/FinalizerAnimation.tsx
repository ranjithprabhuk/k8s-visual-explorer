import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export function FinalizerAnimation() {
  const [step, setStep] = useState(0);
  const timerRef = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => {
    const timer = setTimeout(() => {
      setStep((s) => (s + 1) % 5);
    }, 2300);
    timerRef.current = timer;
    return () => clearTimeout(timerRef.current);
  }, [step]);

  const finalizers = [
    { name: 'cleanup', removed: step >= 2 },
    { name: 'backup', removed: step >= 3 },
  ];

  return (
    <div className="relative w-full h-full flex items-center justify-center bg-gradient-to-br from-indigo-50 to-red-50 p-8">
      <div className="flex items-center gap-8">
        {/* Resource with finalizers */}
        <div className="relative">
          <motion.div
            className={`bg-white rounded-lg shadow-xl p-5 w-72 border-2 ${
              step >= 1 ? 'border-red-300' : 'border-gray-200'
            }`}
            animate={{
              opacity: step >= 4 ? 0 : 1,
              scale: step >= 4 ? 0.8 : 1,
            }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center justify-between mb-3">
              <div>
                <div className="font-bold text-gray-700">Database Resource</div>
                <div className="text-xs text-gray-500">my-postgres</div>
              </div>
              <div className="text-2xl">🏗️</div>
            </div>

            {step >= 1 && (
              <motion.div
                className="bg-red-50 border border-red-200 rounded px-2 py-1 text-xs text-red-700 mb-3"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                ⏱ Deletion requested
              </motion.div>
            )}

            <div className="bg-gray-50 rounded p-3">
              <div className="text-xs font-semibold text-gray-600 mb-2">Finalizers:</div>
              <div className="space-y-1">
                {finalizers.map((finalizer) => (
                  <motion.div
                    key={finalizer.name}
                    className={`text-xs px-2 py-1 rounded flex items-center gap-2 ${
                      finalizer.removed
                        ? 'bg-gray-200 text-gray-400 line-through'
                        : 'bg-indigo-100 text-indigo-700 font-semibold'
                    }`}
                    animate={{
                      opacity: finalizer.removed ? 0.5 : 1,
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    {finalizer.removed ? '✓' : '🧹'}
                    <span>{finalizer.name}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Stop sign overlay */}
          <AnimatePresence>
            {step >= 1 && step < 4 && (
              <motion.div
                className="absolute -top-4 -right-4 bg-red-500 text-white rounded-full w-16 h-16 flex items-center justify-center shadow-lg"
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                exit={{ scale: 0, opacity: 0 }}
                transition={{ type: 'spring', stiffness: 200 }}
              >
                <div className="text-2xl">🛑</div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Cleanup tasks */}
        <div className="space-y-3">
          {step >= 2 && (
            <motion.div
              className="bg-blue-500 text-white rounded-lg px-4 py-3 shadow-lg w-56"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="flex items-center gap-2 mb-1">
                <div className="text-xl">🗑️</div>
                <div className="font-semibold text-sm">Cleanup Task</div>
              </div>
              <div className="text-xs opacity-90">Deleting external resources...</div>
              <motion.div
                className="mt-2 bg-white/20 rounded-full h-1"
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 1 }}
              />
            </motion.div>
          )}

          {step >= 3 && (
            <motion.div
              className="bg-green-500 text-white rounded-lg px-4 py-3 shadow-lg w-56"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="flex items-center gap-2 mb-1">
                <div className="text-xl">💾</div>
                <div className="font-semibold text-sm">Final Backup</div>
              </div>
              <div className="text-xs opacity-90">Creating snapshot...</div>
              <motion.div
                className="mt-2 bg-white/20 rounded-full h-1"
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 1 }}
              />
            </motion.div>
          )}
        </div>
      </div>

      {/* Deletion complete */}
      {step >= 4 && (
        <motion.div
          className="absolute inset-0 flex items-center justify-center bg-black/10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <motion.div
            className="bg-green-600 text-white rounded-xl px-8 py-6 shadow-2xl"
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 200 }}
          >
            <div className="text-center">
              <div className="text-5xl mb-3">✓</div>
              <div className="font-bold text-xl">Deletion Complete</div>
              <div className="text-sm opacity-90 mt-1">All finalizers removed</div>
            </div>
          </motion.div>
        </motion.div>
      )}

      {/* Annotation */}
      <div className="absolute bottom-4 left-4 text-xs text-gray-600 bg-white/80 rounded px-2 py-1 max-w-xs">
        {step === 0 && 'Resource has finalizers'}
        {step === 1 && 'Deletion blocked by finalizers'}
        {step === 2 && 'Running cleanup finalizer...'}
        {step === 3 && 'Running backup finalizer...'}
        {step === 4 && 'All finalizers cleared, resource deleted'}
      </div>
    </div>
  );
}
