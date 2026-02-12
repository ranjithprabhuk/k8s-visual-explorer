import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

type Environment = 'blue' | 'green';

export function BlueGreenDeploymentAnimation() {
  const [activeEnv, setActiveEnv] = useState<Environment>('blue');
  const [switching, setSwitching] = useState(false);

  const switchToGreen = () => {
    setSwitching(true);
    setTimeout(() => {
      setActiveEnv('green');
      setSwitching(false);
    }, 800);
  };

  const switchToBlue = () => {
    setSwitching(true);
    setTimeout(() => {
      setActiveEnv('blue');
      setSwitching(false);
    }, 800);
  };

  const reset = () => {
    setActiveEnv('blue');
    setSwitching(false);
  };

  const bluePods = [1, 2, 3, 4];
  const greenPods = [5, 6, 7, 8];

  return (
    <div className="w-full h-full flex flex-col items-center justify-center gap-6 p-8">
      <div className="text-center space-y-2">
        <h3 className="text-lg font-semibold text-harbor-text">
          Blue-Green Deployment
        </h3>
        <p className="text-sm text-harbor-muted">
          Instant traffic switch between environments
        </p>
      </div>

      <div className="flex gap-12 items-start">
        <div className="space-y-3">
          <div className="text-center space-y-1">
            <div className="text-sm font-semibold text-blue-500">Blue Environment</div>
            <div className="text-xs text-harbor-muted">Version v1</div>
            {activeEnv === 'blue' && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="inline-block px-2 py-0.5 rounded-full bg-[#10B981] text-white text-[10px] font-semibold"
              >
                ACTIVE
              </motion.div>
            )}
          </div>

          <div
            className={`w-48 p-4 rounded-lg border-2 transition-all ${
              activeEnv === 'blue'
                ? 'border-[#10B981] bg-[#10B981]/5'
                : 'border-harbor-border bg-harbor-card/30'
            }`}
          >
            <div className="text-center text-3xl mb-3">🖥️</div>
            <div className="grid grid-cols-2 gap-2">
              {bluePods.map((id) => (
                <div
                  key={id}
                  className="w-full h-12 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center shadow-sm"
                >
                  <div className="text-lg">📦</div>
                </div>
              ))}
            </div>
            <div className="text-center text-[10px] text-harbor-muted mt-3">
              4 replicas running
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-center space-y-3">
          <div className="text-xs text-harbor-muted">Service Selector</div>
          <AnimatePresence mode="wait">
            {switching ? (
              <motion.div
                key="switching"
                initial={{ scale: 0, rotate: 0 }}
                animate={{ scale: 1, rotate: 360 }}
                exit={{ scale: 0 }}
                transition={{ duration: 0.8 }}
                className="text-4xl"
              >
                🔄
              </motion.div>
            ) : (
              <motion.div
                key={activeEnv}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0, opacity: 0 }}
                className="text-center space-y-2"
              >
                <div className="text-3xl">→</div>
                <div className="text-xs font-mono text-harbor-text bg-harbor-card px-3 py-1 rounded border border-harbor-border">
                  env: {activeEnv}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          <div className="text-[10px] text-harbor-subtle">
            All traffic {switching ? 'switching...' : `→ ${activeEnv}`}
          </div>
        </div>

        <div className="space-y-3">
          <div className="text-center space-y-1">
            <div className="text-sm font-semibold text-[#10B981]">Green Environment</div>
            <div className="text-xs text-harbor-muted">Version v2</div>
            {activeEnv === 'green' && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="inline-block px-2 py-0.5 rounded-full bg-[#10B981] text-white text-[10px] font-semibold"
              >
                ACTIVE
              </motion.div>
            )}
          </div>

          <div
            className={`w-48 p-4 rounded-lg border-2 transition-all ${
              activeEnv === 'green'
                ? 'border-[#10B981] bg-[#10B981]/5'
                : 'border-harbor-border bg-harbor-card/30'
            }`}
          >
            <div className="text-center text-3xl mb-3">🖥️</div>
            <div className="grid grid-cols-2 gap-2">
              {greenPods.map((id) => (
                <div
                  key={id}
                  className="w-full h-12 rounded-lg bg-gradient-to-br from-[#10B981] to-[#059669] flex items-center justify-center shadow-sm"
                >
                  <div className="text-lg">📦</div>
                </div>
              ))}
            </div>
            <div className="text-center text-[10px] text-harbor-muted mt-3">
              4 replicas running
            </div>
          </div>
        </div>
      </div>

      <div className="flex gap-3">
        <button
          onClick={switchToGreen}
          disabled={switching || activeEnv === 'green'}
          className="text-[10px] px-3 py-1 rounded-full bg-harbor-border/50 text-harbor-muted hover:bg-harbor-border transition-colors disabled:opacity-40"
        >
          Switch to Green
        </button>
        <button
          onClick={switchToBlue}
          disabled={switching || activeEnv === 'blue'}
          className="text-[10px] px-3 py-1 rounded-full bg-harbor-border/50 text-harbor-muted hover:bg-harbor-border transition-colors disabled:opacity-40"
        >
          Switch to Blue
        </button>
        <button
          onClick={reset}
          className="text-[10px] px-3 py-1 rounded-full bg-harbor-border/50 text-harbor-muted hover:bg-harbor-border transition-colors disabled:opacity-40"
        >
          Reset
        </button>
      </div>

      <div className="bg-harbor-card border border-harbor-border rounded-lg p-4 max-w-lg">
        <div className="text-xs space-y-2">
          <div className="font-semibold text-[#06B6D4]">Deployment Strategy</div>
          <div className="text-harbor-muted">
            1. Deploy new version to inactive environment (Green)
          </div>
          <div className="text-harbor-muted">
            2. Test Green environment thoroughly
          </div>
          <div className="text-harbor-muted">
            3. Switch Service selector from Blue to Green
          </div>
          <div className="text-harbor-muted">
            4. All traffic instantly redirected - zero downtime
          </div>
        </div>
      </div>

      <div className="text-xs text-center text-harbor-subtle">
        {switching
          ? '⚡ Switching traffic instantly...'
          : activeEnv === 'blue'
          ? '🔵 Blue environment active'
          : '🟢 Green environment active'}
      </div>
    </div>
  );
}
