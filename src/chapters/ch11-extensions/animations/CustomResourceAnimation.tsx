import { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';

export function CustomResourceAnimation() {
  const [step, setStep] = useState(0);
  const timerRef = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => {
    const timer = setTimeout(() => {
      setStep((s) => (s + 1) % 4);
    }, 2200);
    timerRef.current = timer;
    return () => clearTimeout(timerRef.current);
  }, [step]);

  return (
    <div className="relative w-full h-full flex items-center justify-center bg-gradient-to-br from-indigo-50 to-blue-50 p-8">
      <div className="flex items-center gap-8">
        {/* CRD Blueprint (left side) */}
        <motion.div
          className="bg-white rounded-lg shadow-lg p-4 w-64"
          animate={{ opacity: step >= 1 ? 0.4 : 1 }}
        >
          <div className="text-center mb-3">
            <div className="text-2xl mb-1">📐</div>
            <div className="text-sm font-bold text-gray-700">CRD: Database</div>
          </div>
          <div className="text-xs text-gray-500 space-y-1 bg-gray-50 rounded p-2">
            <div>• engine: string</div>
            <div>• version: string</div>
            <div>• replicas: integer</div>
          </div>
        </motion.div>

        {/* Arrow */}
        {step >= 1 && (
          <motion.div
            className="text-3xl text-indigo-600"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            →
          </motion.div>
        )}

        {/* Custom Resource Instance */}
        {step >= 1 && (
          <motion.div
            className="bg-gradient-to-br from-indigo-500 to-purple-600 text-white rounded-lg shadow-xl p-5 w-72"
            initial={{ scale: 0.5, opacity: 0, rotateY: -90 }}
            animate={{ scale: 1, opacity: 1, rotateY: 0 }}
            transition={{ duration: 0.6, type: 'spring' }}
          >
            <div className="text-center mb-3">
              <div className="text-3xl mb-2">🏗️</div>
              <div className="font-bold text-lg">Custom Resource</div>
            </div>

            <div className="bg-white/10 rounded p-3 space-y-2 text-sm">
              <div>
                <span className="opacity-70">kind:</span>{' '}
                <span className="font-semibold">Database</span>
              </div>
              <div>
                <span className="opacity-70">name:</span>{' '}
                <span className="font-semibold">my-postgres</span>
              </div>
              <div className="border-t border-white/20 pt-2 mt-2">
                <div className="opacity-70 text-xs mb-1">spec:</div>
                <div className="pl-2 space-y-1 text-xs">
                  <div>engine: postgres</div>
                  <div>version: 15.2</div>
                  <div>replicas: 3</div>
                </div>
              </div>
            </div>

            {step >= 2 && (
              <motion.div
                className="mt-3 bg-white/20 rounded px-2 py-1 text-xs text-center"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                ✓ Validated by CRD schema
              </motion.div>
            )}
          </motion.div>
        )}
      </div>

      {/* Cluster storage indicator */}
      {step >= 3 && (
        <motion.div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 bg-green-600 text-white rounded-lg px-4 py-2 shadow-lg"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-2">
            <div className="text-xl">💾</div>
            <div className="text-sm font-semibold">Stored in Cluster</div>
          </div>
          <div className="text-xs mt-1 opacity-90">kubectl get database my-postgres</div>
        </motion.div>
      )}

      {/* Annotation */}
      <div className="absolute top-4 left-4 text-xs text-gray-600 bg-white/80 rounded px-2 py-1">
        {step === 0 && 'CRD blueprint exists'}
        {step === 1 && 'Creating instance from blueprint'}
        {step === 2 && 'Validating against schema'}
        {step === 3 && 'Resource active in cluster'}
      </div>
    </div>
  );
}
