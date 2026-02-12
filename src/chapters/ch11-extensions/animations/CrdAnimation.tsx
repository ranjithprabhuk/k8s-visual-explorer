import { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';

export function CrdAnimation() {
  const [step, setStep] = useState(0);
  const timerRef = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => {
    const timer = setTimeout(() => {
      setStep((s) => (s + 1) % 4);
    }, 2500);
    timerRef.current = timer;
    return () => clearTimeout(timerRef.current);
  }, [step]);

  const blueprintFields = [
    { name: 'engine', type: 'string', visible: step >= 1 },
    { name: 'version', type: 'string', visible: step >= 1 },
    { name: 'replicas', type: 'integer', visible: step >= 1 },
  ];

  return (
    <div className="relative w-full h-full flex items-center justify-center bg-gradient-to-br from-indigo-50 to-purple-50 p-8">
      {/* Blueprint document */}
      <motion.div
        className="relative bg-white rounded-lg shadow-xl p-6 w-80"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="text-center mb-4">
          <div className="text-3xl mb-2">📐</div>
          <div className="font-bold text-indigo-600">Custom Resource Definition</div>
          <div className="text-sm text-gray-500 mt-1">kind: Database</div>
        </div>

        {/* Schema fields */}
        <div className="space-y-2 bg-gray-50 rounded p-3">
          <div className="text-xs font-semibold text-gray-600 mb-2">Schema:</div>
          {blueprintFields.map((field) => (
            <motion.div
              key={field.name}
              className="bg-white rounded px-2 py-1 text-xs border border-gray-200"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: field.visible ? 1 : 0, x: field.visible ? 0 : -20 }}
              transition={{ duration: 0.3 }}
            >
              <span className="font-mono text-indigo-600">{field.name}</span>
              <span className="text-gray-400 mx-1">:</span>
              <span className="text-gray-600">{field.type}</span>
            </motion.div>
          ))}
        </div>

        {/* Validation rules */}
        {step >= 2 && (
          <motion.div
            className="mt-3 bg-green-50 rounded p-2 border border-green-200"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="text-xs text-green-700">
              <div className="font-semibold mb-1">✓ Validation Rules</div>
              <div>• replicas: minimum 1</div>
              <div>• engine: postgres | mysql</div>
            </div>
          </motion.div>
        )}
      </motion.div>

      {/* API Server learning */}
      {step >= 3 && (
        <motion.div
          className="absolute bottom-8 right-8 bg-indigo-600 text-white rounded-lg px-4 py-2 shadow-lg"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
        >
          <div className="flex items-center gap-2">
            <div className="text-xl">🎓</div>
            <div className="text-sm font-semibold">API Server Registered!</div>
          </div>
          <div className="text-xs mt-1 opacity-90">Now accepts Database resources</div>
        </motion.div>
      )}

      {/* Annotation */}
      <div className="absolute bottom-4 left-4 text-xs text-gray-600 bg-white/80 rounded px-2 py-1">
        Step {step + 1}/4: {['Creating CRD', 'Defining schema', 'Adding validation', 'Registering with API'][step]}
      </div>
    </div>
  );
}
