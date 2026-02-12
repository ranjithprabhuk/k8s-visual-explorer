import { motion } from 'motion/react';
import { useState, useEffect } from 'react';

type Phase = 'idle' | 'pulling' | 'creating' | 'running';

const steps: { phase: Phase; label: string; icon: string }[] = [
  { phase: 'pulling', label: 'Pulling image: nginx:1.25', icon: '📥' },
  { phase: 'creating', label: 'Setting up namespaces & cgroups', icon: '🔧' },
  { phase: 'running', label: 'Container started!', icon: '✅' },
];

export function ContainerRuntimeAnimation() {
  const [currentStep, setCurrentStep] = useState(-1);

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];
    steps.forEach((_, i) => {
      timers.push(
        setTimeout(() => setCurrentStep(i), 1200 + i * 1500)
      );
    });
    // Reset cycle
    timers.push(
      setTimeout(() => setCurrentStep(-1), 1200 + steps.length * 1500 + 2000)
    );
    return () => timers.forEach(clearTimeout);
  }, [currentStep === -1 ? 'reset' : undefined]);

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-4 gap-4">
      {/* Crane operator */}
      <motion.div
        className="text-center"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <motion.div
          className="text-3xl mb-1"
          animate={{
            rotate: currentStep === 1 ? [0, -5, 5, 0] : 0,
          }}
          transition={{ duration: 0.5, repeat: currentStep === 1 ? Infinity : 0 }}
        >
          🏗️
        </motion.div>
        <div className="text-xs font-bold text-emerald-400">
          Container Runtime
        </div>
        <div className="text-[10px] text-harbor-muted">Crane Operator</div>
      </motion.div>

      {/* Runtime options */}
      <motion.div
        className="flex items-center gap-3"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        {[
          { name: 'containerd', active: true },
          { name: 'CRI-O', active: false },
        ].map((rt) => (
          <div
            key={rt.name}
            className="px-2.5 py-1 rounded-full text-[9px] font-bold"
            style={{
              backgroundColor: rt.active
                ? 'rgba(16, 185, 129, 0.15)'
                : '#33415530',
              border: `1px solid ${
                rt.active ? '#10B98140' : '#33415540'
              }`,
              color: rt.active ? '#10B981' : '#94A3B8',
            }}
          >
            {rt.active ? '● ' : '○ '}
            {rt.name}
          </div>
        ))}
      </motion.div>

      {/* Steps */}
      <div className="flex flex-col gap-2 w-full max-w-xs">
        {steps.map((step, i) => (
          <motion.div
            key={step.phase}
            className="flex items-center gap-2 px-3 py-2 rounded-lg"
            style={{
              backgroundColor:
                currentStep === i
                  ? 'rgba(16, 185, 129, 0.12)'
                  : currentStep > i
                    ? 'rgba(16, 185, 129, 0.05)'
                    : 'transparent',
              border: `1px solid ${
                currentStep >= i ? '#10B98140' : '#33415530'
              }`,
            }}
            initial={{ opacity: 0.3 }}
            animate={{
              opacity: currentStep >= i ? 1 : 0.3,
              x: currentStep === i ? 4 : 0,
            }}
          >
            <span className="text-sm">{step.icon}</span>
            <span
              className="text-[10px]"
              style={{
                color: currentStep >= i ? '#10B981' : '#94A3B8',
                fontWeight: currentStep === i ? 600 : 400,
              }}
            >
              {step.label}
            </span>
            {currentStep === i && (
              <motion.div
                className="ml-auto w-3 h-3 rounded-full border-2 border-emerald-400 border-t-transparent"
                animate={{ rotate: 360 }}
                transition={{
                  duration: 0.8,
                  repeat: Infinity,
                  ease: 'linear' as const,
                }}
              />
            )}
          </motion.div>
        ))}
      </div>

      {/* Container result */}
      {currentStep === 2 && (
        <motion.div
          className="flex items-center gap-2 border border-emerald-500/40 bg-emerald-500/10 rounded-lg px-3 py-2"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <span className="text-lg">📦</span>
          <div>
            <div className="text-[10px] font-bold text-emerald-400">
              nginx:1.25
            </div>
            <div className="text-[9px] text-harbor-muted">
              PID 1 · Running · 128Mi limit
            </div>
          </div>
        </motion.div>
      )}

      <motion.p
        className="text-[10px] text-harbor-muted"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        The runtime pulls images, creates isolated environments, and starts
        processes
      </motion.p>
    </div>
  );
}
