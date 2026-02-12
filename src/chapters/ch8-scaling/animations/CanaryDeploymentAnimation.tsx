import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';

type Stage = 'stable' | 'canary-deployed' | 'monitoring' | 'increasing' | 'promoted' | 'rolledback';

export function CanaryDeploymentAnimation() {
  const [stage, setStage] = useState<Stage>('stable');
  const [v1Pods, setV1Pods] = useState(4);
  const [v2Pods, setV2Pods] = useState(0);
  const [trafficPercent, setTrafficPercent] = useState({ v1: 100, v2: 0 });
  const [healthStatus, setHealthStatus] = useState<'good' | 'bad'>('good');
  const timerRef = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const deployCanary = () => {
    setStage('canary-deployed');
    setV2Pods(1);
    setTrafficPercent({ v1: 80, v2: 20 });

    timerRef.current = setTimeout(() => {
      setStage('monitoring');
    }, 2000);
  };

  const increaseTraffic = () => {
    setStage('increasing');

    setTimeout(() => {
      setV1Pods(2);
      setV2Pods(3);
      setTrafficPercent({ v1: 40, v2: 60 });
    }, 500);

    timerRef.current = setTimeout(() => {
      setStage('monitoring');
    }, 2000);
  };

  const promote = () => {
    setStage('promoted');
    setV1Pods(0);
    setV2Pods(4);
    setTrafficPercent({ v1: 0, v2: 100 });
  };

  const rollback = () => {
    setStage('rolledback');
    setV1Pods(4);
    setV2Pods(0);
    setTrafficPercent({ v1: 100, v2: 0 });

    timerRef.current = setTimeout(() => {
      setStage('stable');
    }, 2000);
  };

  const reset = () => {
    setStage('stable');
    setV1Pods(4);
    setV2Pods(0);
    setTrafficPercent({ v1: 100, v2: 0 });
    setHealthStatus('good');
  };

  const allPods = [
    ...Array.from({ length: v1Pods }, (_, i) => ({ id: `v1-${i}`, version: 'v1' })),
    ...Array.from({ length: v2Pods }, (_, i) => ({ id: `v2-${i}`, version: 'v2' })),
  ];

  return (
    <div className="w-full h-full flex flex-col items-center justify-center gap-6 p-8">
      <div className="text-center space-y-2">
        <h3 className="text-lg font-semibold text-harbor-text">
          Canary Deployment
        </h3>
        <p className="text-sm text-harbor-muted">
          Gradual traffic shift with monitoring
        </p>
      </div>

      <div className="flex gap-8 items-start">
        <div className="space-y-4">
          <div className="text-xs text-center text-harbor-muted mb-2">Traffic Distribution</div>

          <div className="w-48 space-y-3">
            <div className="flex gap-2">
              <div
                className="h-12 bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg flex items-center justify-center text-white text-xs font-semibold transition-all duration-500"
                style={{ width: `${trafficPercent.v1}%` }}
              >
                {trafficPercent.v1}%
              </div>
              {trafficPercent.v2 > 0 && (
                <div
                  className="h-12 bg-gradient-to-r from-[#10B981] to-[#059669] rounded-lg flex items-center justify-center text-white text-xs font-semibold transition-all duration-500"
                  style={{ width: `${trafficPercent.v2}%` }}
                >
                  {trafficPercent.v2}%
                </div>
              )}
            </div>

            <div className="flex justify-between text-[10px]">
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 rounded bg-blue-500"></div>
                <span className="text-harbor-muted">v1 Stable</span>
              </div>
              {trafficPercent.v2 > 0 && (
                <div className="flex items-center gap-1">
                  <div className="w-3 h-3 rounded bg-[#10B981]"></div>
                  <span className="text-harbor-muted">v2 Canary</span>
                </div>
              )}
            </div>
          </div>

          {stage === 'monitoring' && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`p-3 rounded-lg border ${
                healthStatus === 'good'
                  ? 'border-[#10B981] bg-[#10B981]/10'
                  : 'border-red-500 bg-red-500/10'
              }`}
            >
              <div className="text-xs font-semibold mb-1">
                {healthStatus === 'good' ? '✓ Health Check' : '⚠️ Health Check'}
              </div>
              <div className="text-[10px] text-harbor-muted">
                Error Rate: {healthStatus === 'good' ? '0.1%' : '5.2%'}
              </div>
              <div className="text-[10px] text-harbor-muted">
                Latency: {healthStatus === 'good' ? '42ms' : '340ms'}
              </div>
            </motion.div>
          )}
        </div>

        <div className="space-y-4">
          <div className="text-xs text-center text-harbor-muted mb-2">Pod Replicas</div>
          <div className="flex flex-wrap gap-3 justify-center items-center w-56 min-h-[120px]">
            <AnimatePresence mode="popLayout">
              {allPods.map((pod) => (
                <motion.div
                  key={pod.id}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="relative"
                >
                  <div
                    className={`w-12 h-12 rounded-lg flex items-center justify-center shadow-lg ${
                      pod.version === 'v1'
                        ? 'bg-gradient-to-br from-blue-500 to-blue-600'
                        : 'bg-gradient-to-br from-[#10B981] to-[#059669]'
                    }`}
                  >
                    <div className="text-lg">📦</div>
                  </div>
                  <div className="absolute -bottom-5 left-0 right-0 text-center text-[10px] text-harbor-subtle">
                    {pod.version}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          <div className="flex justify-center gap-4 text-xs text-harbor-muted">
            <span>v1: {v1Pods}</span>
            <span>v2: {v2Pods}</span>
          </div>
        </div>
      </div>

      <div className="flex gap-3">
        <button
          onClick={deployCanary}
          disabled={stage !== 'stable' && stage !== 'promoted'}
          className="text-[10px] px-3 py-1 rounded-full bg-harbor-border/50 text-harbor-muted hover:bg-harbor-border transition-colors disabled:opacity-40"
        >
          Deploy Canary
        </button>
        <button
          onClick={increaseTraffic}
          disabled={stage !== 'monitoring' || trafficPercent.v2 >= 60}
          className="text-[10px] px-3 py-1 rounded-full bg-harbor-border/50 text-harbor-muted hover:bg-harbor-border transition-colors disabled:opacity-40"
        >
          Increase Traffic
        </button>
        <button
          onClick={promote}
          disabled={stage !== 'monitoring'}
          className="text-[10px] px-3 py-1 rounded-full bg-harbor-border/50 text-harbor-muted hover:bg-harbor-border transition-colors disabled:opacity-40"
        >
          Promote
        </button>
        <button
          onClick={rollback}
          disabled={stage === 'stable' || stage === 'rolledback' || stage === 'promoted'}
          className="text-[10px] px-3 py-1 rounded-full bg-harbor-border/50 text-harbor-muted hover:bg-harbor-border transition-colors disabled:opacity-40"
        >
          Rollback
        </button>
        <button
          onClick={reset}
          className="text-[10px] px-3 py-1 rounded-full bg-harbor-border/50 text-harbor-muted hover:bg-harbor-border transition-colors disabled:opacity-40"
        >
          Reset
        </button>
      </div>

      <div className="text-xs text-center text-harbor-subtle">
        {stage === 'stable' && 'All traffic routed to stable version'}
        {stage === 'canary-deployed' && '🐤 Canary deployed with 20% traffic'}
        {stage === 'monitoring' && '📊 Monitoring canary health metrics...'}
        {stage === 'increasing' && '📈 Increasing canary traffic...'}
        {stage === 'promoted' && '✓ Canary promoted to stable'}
        {stage === 'rolledback' && '⏪ Rolled back to stable version'}
      </div>
    </div>
  );
}
