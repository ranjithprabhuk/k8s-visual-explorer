import { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';

export function OperatorAnimation() {
  const [step, setStep] = useState(0);
  const timerRef = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => {
    const timer = setTimeout(() => {
      setStep((s) => (s + 1) % 5);
    }, 2000);
    timerRef.current = timer;
    return () => clearTimeout(timerRef.current);
  }, [step]);

  const operations = [
    { icon: '📦', label: 'Install', active: step === 1 },
    { icon: '💾', label: 'Backup', active: step === 2 },
    { icon: '📈', label: 'Scale', active: step === 3 },
  ];

  return (
    <div className="relative w-full h-full flex items-center justify-center bg-gradient-to-br from-indigo-50 to-cyan-50 p-8">
      <div className="flex flex-col items-center gap-6">
        {/* Operator robot */}
        <motion.div
          className="relative bg-gradient-to-br from-indigo-600 to-purple-700 text-white rounded-2xl shadow-2xl p-6"
          animate={{
            scale: step === 1 || step === 2 || step === 3 ? 1.05 : 1,
          }}
          transition={{ duration: 0.3 }}
        >
          <div className="text-center">
            <motion.div
              className="text-5xl mb-2"
              animate={{ rotate: step === 0 ? [0, -10, 10, 0] : 0 }}
              transition={{ duration: 0.5, repeat: step === 0 ? Infinity : 0, repeatDelay: 1 }}
            >
              🤖
            </motion.div>
            <div className="font-bold text-xl">Database Operator</div>
            <div className="text-xs opacity-80 mt-1">Autonomous Manager</div>
          </div>

          {/* Reconciliation loop indicator */}
          <motion.div
            className="mt-3 bg-white/20 rounded-lg px-3 py-2 text-xs"
            animate={{ opacity: step === 4 ? 1 : 0.6 }}
          >
            <div className="font-semibold mb-1">Reconciliation Loop</div>
            <div className="flex items-center justify-between text-[10px]">
              <span>Desired: 3 replicas</span>
              <span className="mx-1">→</span>
              <span className={step === 4 ? 'text-yellow-200' : ''}>
                Actual: {step === 4 ? '2' : '3'} replicas
              </span>
            </div>
          </motion.div>
        </motion.div>

        {/* Custom Resource being watched */}
        <motion.div
          className="bg-white rounded-lg shadow-lg p-4 w-64 border-2 border-indigo-200"
          animate={{
            borderColor: step === 0 ? '#c7d2fe' : '#6366f1',
          }}
        >
          <div className="flex items-center gap-2 mb-2">
            <div className="text-xl">🏗️</div>
            <div className="font-semibold text-sm">Database Resource</div>
          </div>
          <div className="text-xs space-y-1 bg-gray-50 rounded p-2">
            <div>name: my-postgres</div>
            <div>replicas: 3</div>
            <div>version: 15.2</div>
            <motion.div
              className="text-green-600 font-semibold mt-1 pt-1 border-t"
              animate={{ opacity: step === 4 ? 1 : 0 }}
            >
              {step === 4 ? '⚠ Drift detected!' : ''}
            </motion.div>
          </div>
        </motion.div>

        {/* Operations being performed */}
        <div className="flex gap-3">
          {operations.map((op) => (
            <motion.div
              key={op.label}
              className={`rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
                op.active
                  ? 'bg-green-500 text-white shadow-lg'
                  : 'bg-white text-gray-400 shadow'
              }`}
              animate={{
                scale: op.active ? 1.1 : 1,
                y: op.active ? -5 : 0,
              }}
              transition={{ duration: 0.3 }}
            >
              <div className="text-xl mb-1">{op.icon}</div>
              <div className="text-xs">{op.label}</div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Activity log */}
      <div className="absolute bottom-6 left-6 bg-white/90 rounded-lg shadow p-3 w-64 text-xs">
        <div className="font-semibold text-gray-700 mb-2">Activity Log:</div>
        <div className="space-y-1 text-gray-600 font-mono">
          {step >= 1 && <div className="text-green-600">✓ Installing database...</div>}
          {step >= 2 && <div className="text-blue-600">✓ Creating backup...</div>}
          {step >= 3 && <div className="text-purple-600">✓ Scaling to 3 replicas...</div>}
          {step >= 4 && <div className="text-yellow-600">⚠ Reconciling drift...</div>}
        </div>
      </div>

      {/* Annotation */}
      <div className="absolute top-4 right-4 text-xs text-gray-600 bg-white/80 rounded px-2 py-1">
        {step === 0 && 'Operator watching resource'}
        {step === 1 && 'Performing installation'}
        {step === 2 && 'Running backup task'}
        {step === 3 && 'Scaling replicas'}
        {step === 4 && 'Auto-healing detected drift'}
      </div>
    </div>
  );
}
