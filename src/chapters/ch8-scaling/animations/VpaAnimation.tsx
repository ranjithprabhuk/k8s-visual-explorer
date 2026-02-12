import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

type Stage = 'initial' | 'analyzing' | 'recommending' | 'recreating' | 'complete';

export function VpaAnimation() {
  const [stage, setStage] = useState<Stage>('initial');

  const startSimulation = () => {
    setStage('analyzing');
    setTimeout(() => setStage('recommending'), 2000);
    setTimeout(() => setStage('recreating'), 4000);
    setTimeout(() => setStage('complete'), 6000);
  };

  const reset = () => setStage('initial');

  const oldResources = { cpu: 100, memory: 128 };
  const newResources = { cpu: 500, memory: 512 };

  const showOld = stage === 'initial' || stage === 'analyzing' || stage === 'recommending';
  const showNew = stage === 'complete';

  return (
    <div className="w-full h-full flex flex-col items-center justify-center gap-6 p-8">
      <div className="text-center space-y-2">
        <h3 className="text-lg font-semibold text-harbor-text">
          Vertical Pod Autoscaler
        </h3>
        <p className="text-sm text-harbor-muted">
          Automatically resize pod resources
        </p>
      </div>

      <div className="flex gap-12 items-center">
        <AnimatePresence mode="wait">
          {showOld && (
            <motion.div
              key="old"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-4"
            >
              <div className="text-center text-xs text-harbor-muted mb-2">
                Current Resources
              </div>
              <div className="w-32 h-40 rounded-lg bg-harbor-card border border-harbor-border p-4 space-y-3">
                <div className="text-2xl text-center">📦</div>
                <div className="space-y-2">
                  <div>
                    <div className="text-[10px] text-harbor-muted mb-1">CPU</div>
                    <div className="h-2 bg-harbor-border/30 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#06B6D4]"
                        style={{ width: `${(oldResources.cpu / 500) * 100}%` }}
                      />
                    </div>
                    <div className="text-[10px] text-harbor-subtle mt-1">{oldResources.cpu}m</div>
                  </div>
                  <div>
                    <div className="text-[10px] text-harbor-muted mb-1">Memory</div>
                    <div className="h-2 bg-harbor-border/30 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#06B6D4]"
                        style={{ width: `${(oldResources.memory / 512) * 100}%` }}
                      />
                    </div>
                    <div className="text-[10px] text-harbor-subtle mt-1">{oldResources.memory}Mi</div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {stage === 'recreating' && (
            <motion.div
              key="recreating"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              className="text-center space-y-2"
            >
              <div className="text-4xl animate-spin">🔄</div>
              <div className="text-xs text-harbor-muted">Recreating pod...</div>
            </motion.div>
          )}

          {showNew && (
            <motion.div
              key="new"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="space-y-4"
            >
              <div className="text-center text-xs text-harbor-muted mb-2">
                New Resources
              </div>
              <div className="w-32 h-40 rounded-lg bg-harbor-card border-2 border-[#06B6D4] p-4 space-y-3">
                <div className="text-2xl text-center">📦</div>
                <div className="space-y-2">
                  <div>
                    <div className="text-[10px] text-harbor-muted mb-1">CPU</div>
                    <div className="h-2 bg-harbor-border/30 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#10B981]"
                        style={{ width: `${(newResources.cpu / 500) * 100}%` }}
                      />
                    </div>
                    <div className="text-[10px] text-[#10B981] mt-1">{newResources.cpu}m</div>
                  </div>
                  <div>
                    <div className="text-[10px] text-harbor-muted mb-1">Memory</div>
                    <div className="h-2 bg-harbor-border/30 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#10B981]"
                        style={{ width: `${(newResources.memory / 512) * 100}%` }}
                      />
                    </div>
                    <div className="text-[10px] text-[#10B981] mt-1">{newResources.memory}Mi</div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {stage === 'recommending' && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-harbor-card border border-[#06B6D4] rounded-lg p-4 max-w-sm"
        >
          <div className="text-xs space-y-2">
            <div className="font-semibold text-[#06B6D4]">VPA Recommendation</div>
            <div className="text-harbor-muted">
              CPU: {oldResources.cpu}m → {newResources.cpu}m (+{newResources.cpu - oldResources.cpu}m)
            </div>
            <div className="text-harbor-muted">
              Memory: {oldResources.memory}Mi → {newResources.memory}Mi (+{newResources.memory - oldResources.memory}Mi)
            </div>
          </div>
        </motion.div>
      )}

      <div className="flex gap-3">
        <button
          onClick={startSimulation}
          disabled={stage !== 'initial' && stage !== 'complete'}
          className="text-[10px] px-3 py-1 rounded-full bg-harbor-border/50 text-harbor-muted hover:bg-harbor-border transition-colors disabled:opacity-40"
        >
          Start Simulation
        </button>
        <button
          onClick={reset}
          className="text-[10px] px-3 py-1 rounded-full bg-harbor-border/50 text-harbor-muted hover:bg-harbor-border transition-colors disabled:opacity-40"
        >
          Reset
        </button>
      </div>

      <div className="text-xs text-center text-harbor-subtle">
        {stage === 'initial' && 'VPA monitors resource usage'}
        {stage === 'analyzing' && '📊 Analyzing usage patterns...'}
        {stage === 'recommending' && '💡 Recommendation ready'}
        {stage === 'recreating' && '🔄 Applying new resources...'}
        {stage === 'complete' && '✓ Pod resized successfully'}
      </div>
    </div>
  );
}
