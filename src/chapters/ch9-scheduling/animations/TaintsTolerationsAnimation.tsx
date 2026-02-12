import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';

type TaintEffect = 'NoSchedule' | 'PreferNoSchedule' | 'NoExecute';

interface Pod {
  id: string;
  hasToleration: boolean;
  status: 'incoming' | 'accepted' | 'rejected' | 'evicted';
}

export function TaintsTolerationsAnimation() {
  const [taintEffect, setTaintEffect] = useState<TaintEffect>('NoSchedule');
  const [pods, setPods] = useState<Pod[]>([]);
  const [podCounter, setPodCounter] = useState(0);
  const timerRef = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => {
    startDemo();
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [taintEffect]);

  const startDemo = () => {
    setPods([]);
    setPodCounter(0);
    spawnPod();
  };

  const spawnPod = () => {
    const hasToleration = Math.random() > 0.5;
    const newPod: Pod = {
      id: `pod-${Date.now()}`,
      hasToleration,
      status: 'incoming',
    };

    setPodCounter((prev) => prev + 1);
    setPods((prev) => [...prev, newPod]);

    // Determine outcome based on taint effect
    timerRef.current = setTimeout(() => {
      setPods((prev) =>
        prev.map((p) => {
          if (p.id === newPod.id) {
            if (taintEffect === 'NoSchedule') {
              return { ...p, status: hasToleration ? 'accepted' : 'rejected' };
            } else if (taintEffect === 'PreferNoSchedule') {
              // Soft preference - most without toleration rejected, but some accepted
              const accepted = hasToleration || Math.random() > 0.7;
              return { ...p, status: accepted ? 'accepted' : 'rejected' };
            } else {
              // NoExecute - all can schedule initially
              return { ...p, status: 'accepted' };
            }
          }
          return p;
        })
      );

      // For NoExecute, evict pods without toleration after a moment
      if (taintEffect === 'NoExecute' && !hasToleration) {
        timerRef.current = setTimeout(() => {
          setPods((prev) =>
            prev.map((p) => (p.id === newPod.id ? { ...p, status: 'evicted' } : p))
          );
        }, 1500);
      }

      // Clean up and spawn next pod
      timerRef.current = setTimeout(() => {
        setPods((prev) => prev.filter((p) => p.id !== newPod.id));
        if (podCounter < 6) {
          spawnPod();
        } else {
          timerRef.current = setTimeout(() => {
            startDemo();
          }, 2000);
        }
      }, 2000);
    }, 1000);
  };

  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-harbor-bg to-harbor-surface p-8">
      {/* Taint effect selector */}
      <div className="absolute top-8 right-8 flex flex-col gap-2">
        {(['NoSchedule', 'PreferNoSchedule', 'NoExecute'] as TaintEffect[]).map((effect) => (
          <button
            key={effect}
            onClick={() => setTaintEffect(effect)}
            className={`text-[10px] px-3 py-1 rounded-full transition-colors ${
              taintEffect === effect
                ? 'bg-[#84CC16] text-black font-medium'
                : 'bg-harbor-border/50 text-harbor-muted hover:bg-harbor-border'
            }`}
          >
            {effect}
          </button>
        ))}
      </div>

      {/* Tainted node */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative"
      >
        <div className="w-48 h-48 bg-harbor-surface border-2 border-yellow-500/50 rounded-lg flex flex-col items-center justify-center">
          <div className="text-5xl mb-2">🖥️</div>
          <div className="text-sm font-medium text-harbor-text">GPU Node</div>
          <div className="text-[10px] text-harbor-muted mt-1">Tainted Node</div>

          {/* Accepted pods inside */}
          <div className="absolute bottom-2 left-2 right-2 flex flex-wrap gap-1 justify-center">
            <AnimatePresence>
              {pods
                .filter((p) => p.status === 'accepted')
                .slice(0, 4)
                .map((pod) => (
                  <motion.div
                    key={pod.id}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0 }}
                    className="w-8 h-8 bg-[#84CC16]/30 border border-[#84CC16] rounded flex items-center justify-center text-sm"
                  >
                    📦
                  </motion.div>
                ))}
            </AnimatePresence>
          </div>
        </div>

        {/* Taint warning sign */}
        <motion.div
          initial={{ opacity: 0, rotate: -90 }}
          animate={{ opacity: 1, rotate: 0 }}
          className="absolute -top-4 -right-4 w-16 h-16 bg-yellow-500/20 border-2 border-yellow-500 rounded-full flex items-center justify-center"
        >
          <div className="text-3xl">⚠️</div>
        </motion.div>

        {/* Taint details */}
        <motion.div
          key={taintEffect}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute -bottom-12 left-1/2 transform -translate-x-1/2 whitespace-nowrap text-[9px] bg-yellow-500/20 border border-yellow-500 rounded px-3 py-1"
        >
          gpu-only={taintEffect}
        </motion.div>
      </motion.div>

      {/* Animated pods */}
      <AnimatePresence>
        {pods.map((pod) => {
          if (pod.status === 'incoming') {
            return (
              <motion.div
                key={pod.id}
                initial={{ x: -200, y: 0, opacity: 0 }}
                animate={{ x: -100, y: 0, opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute left-1/2 top-1/2 transform -translate-y-1/2"
              >
                <div className="relative">
                  <div className="w-14 h-14 bg-harbor-surface border-2 border-harbor-border rounded-lg flex items-center justify-center text-2xl">
                    📦
                  </div>
                  {pod.hasToleration && (
                    <div className="absolute -top-1 -right-1 w-6 h-6 bg-[#84CC16] rounded-full flex items-center justify-center text-xs">
                      🎫
                    </div>
                  )}
                </div>
              </motion.div>
            );
          }

          if (pod.status === 'rejected') {
            return (
              <motion.div
                key={pod.id}
                initial={{ x: -100, y: 0 }}
                animate={{
                  x: -80,
                  y: -60,
                  rotate: -45,
                  opacity: 0,
                }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8 }}
                className="absolute left-1/2 top-1/2 transform -translate-y-1/2"
              >
                <div className="w-14 h-14 bg-red-500/20 border-2 border-red-500 rounded-lg flex items-center justify-center text-2xl relative">
                  📦
                  <div className="absolute inset-0 flex items-center justify-center text-4xl text-red-500">
                    ✗
                  </div>
                </div>
              </motion.div>
            );
          }

          if (pod.status === 'evicted') {
            return (
              <motion.div
                key={pod.id}
                initial={{ x: 0, y: 0 }}
                animate={{
                  x: 100,
                  y: -80,
                  rotate: 45,
                  opacity: 0,
                }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8 }}
                className="absolute left-1/2 top-1/2 transform -translate-y-1/2"
              >
                <div className="w-14 h-14 bg-red-500/20 border-2 border-red-500 rounded-lg flex items-center justify-center text-2xl relative">
                  📦
                  <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 text-[8px] text-red-400 whitespace-nowrap">
                    Evicted!
                  </div>
                </div>
              </motion.div>
            );
          }

          return null;
        })}
      </AnimatePresence>

      {/* Legend */}
      <div className="absolute bottom-8 left-0 right-0 flex justify-center gap-6 text-xs">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-[#84CC16] rounded-full flex items-center justify-center text-xs">
            🎫
          </div>
          <span className="text-harbor-muted">Has Toleration (accepted)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-red-500/30 rounded-full flex items-center justify-center text-xs text-red-500">
            ✗
          </div>
          <span className="text-harbor-muted">No Toleration (blocked)</span>
        </div>
      </div>

      {/* Effect description */}
      <div className="absolute top-8 left-8 max-w-[200px]">
        <div className="text-xs text-harbor-muted">
          {taintEffect === 'NoSchedule' && 'Hard block: pods without toleration cannot schedule'}
          {taintEffect === 'PreferNoSchedule' && 'Soft preference: scheduler avoids node when possible'}
          {taintEffect === 'NoExecute' && 'Evicts running pods without toleration after grace period'}
        </div>
      </div>
    </div>
  );
}
