import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export function AdmissionWebhooksAnimation() {
  const [step, setStep] = useState(0);
  const timerRef = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => {
    const timer = setTimeout(() => {
      setStep((s) => (s + 1) % 5);
    }, 2200);
    timerRef.current = timer;
    return () => clearTimeout(timerRef.current);
  }, [step]);

  return (
    <div className="relative w-full h-full flex items-center justify-center bg-gradient-to-br from-indigo-50 to-teal-50 p-8">
      <div className="relative flex items-center gap-6">
        {/* Incoming request */}
        <AnimatePresence mode="wait">
          {step === 0 && (
            <motion.div
              className="bg-blue-500 text-white rounded-lg shadow-lg px-5 py-4"
              initial={{ x: -100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="text-2xl mb-2">📨</div>
              <div className="font-semibold text-sm">Create Pod</div>
              <div className="text-xs opacity-80 mt-1">Incoming request</div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mutating Webhook */}
        <motion.div
          className={`bg-white rounded-lg shadow-xl p-4 border-2 ${
            step === 1 ? 'border-purple-400 ring-4 ring-purple-200' : 'border-gray-200'
          }`}
          animate={{
            scale: step === 1 ? 1.05 : 1,
          }}
          transition={{ duration: 0.3 }}
        >
          <div className="flex items-center gap-2 mb-2">
            <div className="text-2xl">🔗</div>
            <div>
              <div className="font-bold text-sm">Mutating Webhook</div>
              <div className="text-xs text-gray-500">webhook-service</div>
            </div>
          </div>

          {step >= 1 && (
            <motion.div
              className="bg-purple-50 rounded p-2 text-xs space-y-1"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              transition={{ duration: 0.3 }}
            >
              <div className="text-purple-700 font-semibold">Adding defaults:</div>
              <div className="text-purple-600">+ sidecar container</div>
              <div className="text-purple-600">+ security labels</div>
            </motion.div>
          )}
        </motion.div>

        {/* Arrow */}
        {step >= 2 && (
          <motion.div
            className="text-2xl text-indigo-600"
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.4 }}
          >
            →
          </motion.div>
        )}

        {/* Validating Webhook */}
        {step >= 2 && (
          <motion.div
            className={`bg-white rounded-lg shadow-xl p-4 border-2 ${
              step === 2 || step === 3 ? 'border-green-400 ring-4 ring-green-200' : 'border-gray-200'
            }`}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0, scale: step === 2 || step === 3 ? 1.05 : 1 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex items-center gap-2 mb-2">
              <div className="text-2xl">✅</div>
              <div>
                <div className="font-bold text-sm">Validating Webhook</div>
                <div className="text-xs text-gray-500">policy-service</div>
              </div>
            </div>

            {step >= 3 && (
              <motion.div
                className="bg-green-50 rounded p-2 text-xs"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                transition={{ duration: 0.3 }}
              >
                <div className="text-green-700 font-semibold mb-1">Checks:</div>
                <div className="space-y-1 text-green-600">
                  <div>✓ Security context valid</div>
                  <div>✓ Resource limits set</div>
                  <div>✓ Image from allowed registry</div>
                </div>
              </motion.div>
            )}
          </motion.div>
        )}

        {/* API Server final approval */}
        {step >= 4 && (
          <motion.div
            className="absolute right-0 top-1/2 transform translate-x-full -translate-y-1/2 ml-6"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 20 }}
            transition={{ duration: 0.5 }}
          >
            <div className="bg-gradient-to-br from-indigo-600 to-purple-700 text-white rounded-xl shadow-2xl px-6 py-4">
              <div className="text-center">
                <div className="text-3xl mb-2">🎯</div>
                <div className="font-bold">Approved!</div>
                <div className="text-xs opacity-90 mt-1">Pod created</div>
              </div>
            </div>
          </motion.div>
        )}
      </div>

      {/* External webhook services diagram */}
      <motion.div
        className="absolute top-6 right-6 bg-white/90 rounded-lg shadow-lg p-3 text-xs max-w-xs"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <div className="font-semibold text-gray-700 mb-2">Webhook Services:</div>
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-purple-400"></div>
            <div className="text-gray-600">Mutating: Add defaults</div>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-400"></div>
            <div className="text-gray-600">Validating: Enforce policies</div>
          </div>
        </div>
      </motion.div>

      {/* Processing pipeline indicator */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 bg-white/80 rounded-full px-4 py-2 shadow text-xs font-semibold text-gray-700">
        {step === 0 && '1/4: Request received'}
        {step === 1 && '2/4: Mutating webhook'}
        {step === 2 && '3/4: Validating webhook'}
        {step === 3 && '3/4: Running validation...'}
        {step === 4 && '4/4: Request approved'}
      </div>

      {/* Rejection scenario hint */}
      {step === 3 && (
        <motion.div
          className="absolute bottom-20 left-6 bg-red-50 border border-red-300 rounded px-3 py-2 text-xs text-red-700 max-w-xs"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <div className="font-semibold mb-1">Note:</div>
          Webhook can return allowed: false to reject request
        </motion.div>
      )}
    </div>
  );
}
