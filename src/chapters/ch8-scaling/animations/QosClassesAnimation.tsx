import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

type QoSClass = 'guaranteed' | 'burstable' | 'besteffort';

type Pod = {
  id: number;
  qos: QoSClass;
  evicted: boolean;
};

export function QosClassesAnimation() {
  const [pods, setPods] = useState<Pod[]>([
    { id: 1, qos: 'guaranteed', evicted: false },
    { id: 2, qos: 'burstable', evicted: false },
    { id: 3, qos: 'besteffort', evicted: false },
  ]);
  const [pressure, setPressure] = useState(false);

  const simulatePressure = () => {
    setPressure(true);

    setTimeout(() => {
      setPods((prev) =>
        prev.map((p) => (p.qos === 'besteffort' ? { ...p, evicted: true } : p))
      );
    }, 1000);

    setTimeout(() => {
      setPods((prev) =>
        prev.map((p) => (p.qos === 'burstable' ? { ...p, evicted: true } : p))
      );
    }, 2500);

    setTimeout(() => {
      setPressure(false);
    }, 4000);
  };

  const reset = () => {
    setPods([
      { id: 1, qos: 'guaranteed', evicted: false },
      { id: 2, qos: 'burstable', evicted: false },
      { id: 3, qos: 'besteffort', evicted: false },
    ]);
    setPressure(false);
  };

  const qosInfo = {
    guaranteed: {
      icon: '🏆',
      label: 'Guaranteed',
      color: '#10B981',
      desc: 'request = limit',
      priority: '1st (VIP)',
    },
    burstable: {
      icon: '📊',
      label: 'Burstable',
      color: '#06B6D4',
      desc: 'request < limit',
      priority: '2nd',
    },
    besteffort: {
      icon: '💨',
      label: 'BestEffort',
      color: '#64748B',
      desc: 'no limits',
      priority: '3rd (Economy)',
    },
  };

  return (
    <div className="w-full h-full flex flex-col items-center justify-center gap-8 p-8">
      <div className="text-center space-y-2">
        <h3 className="text-lg font-semibold text-harbor-text">
          QoS Classes
        </h3>
        <p className="text-sm text-harbor-muted">
          Quality of Service and eviction priority
        </p>
      </div>

      {pressure && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center p-3 bg-red-500/20 border border-red-500 rounded-lg"
        >
          <div className="text-sm text-red-500 font-semibold">
            ⚠️ Node Resource Pressure
          </div>
          <div className="text-xs text-harbor-muted mt-1">
            Evicting pods by priority...
          </div>
        </motion.div>
      )}

      <div className="flex gap-8 items-start">
        {Object.entries(qosInfo).map(([qos, info]) => {
          const pod = pods.find((p) => p.qos === qos);
          return (
            <div key={qos} className="space-y-3 w-40">
              <div className="text-center space-y-1">
                <div className="text-xs text-harbor-muted">{info.priority}</div>
                <div className="text-sm font-semibold text-harbor-text">
                  {info.label}
                </div>
              </div>

              <div className="h-48 flex items-center justify-center">
                <AnimatePresence mode="wait">
                  {pod && !pod.evicted ? (
                    <motion.div
                      key="pod"
                      initial={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0, opacity: 0 }}
                      className="relative"
                    >
                      <div
                        className="w-24 h-24 rounded-lg flex items-center justify-center shadow-lg"
                        style={{
                          background: `linear-gradient(135deg, ${info.color}, ${info.color}DD)`,
                        }}
                      >
                        <div className="text-3xl">{info.icon}</div>
                      </div>
                      <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-harbor-bg border border-harbor-border flex items-center justify-center text-xs">
                        ✓
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="evicted"
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="text-center space-y-2"
                    >
                      <div className="text-4xl">❌</div>
                      <div className="text-xs text-red-500">Evicted</div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="text-center space-y-1">
                <div className="text-[10px] text-harbor-muted">{info.desc}</div>
                <div className="text-[10px] text-harbor-subtle">
                  {pod?.evicted ? 'Removed' : 'Running'}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex gap-3">
        <button
          onClick={simulatePressure}
          disabled={pressure || pods.some((p) => p.evicted)}
          className="text-[10px] px-3 py-1 rounded-full bg-harbor-border/50 text-harbor-muted hover:bg-harbor-border transition-colors disabled:opacity-40"
        >
          Simulate Pressure
        </button>
        <button
          onClick={reset}
          className="text-[10px] px-3 py-1 rounded-full bg-harbor-border/50 text-harbor-muted hover:bg-harbor-border transition-colors disabled:opacity-40"
        >
          Reset
        </button>
      </div>

      <div className="text-xs text-center text-harbor-subtle max-w-md">
        Under resource pressure, pods are evicted in order: BestEffort → Burstable → Guaranteed
      </div>
    </div>
  );
}
