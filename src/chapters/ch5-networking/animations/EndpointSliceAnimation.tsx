import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';

type Pod = {
  id: number;
  ip: string;
  slice: number;
};

export function EndpointSliceAnimation() {
  const [pods, setPods] = useState<Pod[]>([
    { id: 1, ip: '10.244.0.5', slice: 0 },
    { id: 2, ip: '10.244.0.6', slice: 0 },
    { id: 3, ip: '10.244.0.7', slice: 0 },
    { id: 4, ip: '10.244.0.8', slice: 1 },
    { id: 5, ip: '10.244.0.9', slice: 1 },
  ]);
  const [scaling, setScaling] = useState<'up' | 'down' | null>(null);
  const [nextId, setNextId] = useState(6);

  useEffect(() => {
    const interval = setInterval(() => {
      const action = Math.random() > 0.5 ? 'up' : 'down';
      setScaling(action);

      if (action === 'up') {
        // Scale up - add new pods
        const newPods: Pod[] = [];
        const sliceToAdd = Math.floor(pods.length / 3);
        for (let i = 0; i < 2; i++) {
          newPods.push({
            id: nextId + i,
            ip: `10.244.0.${10 + nextId + i}`,
            slice: sliceToAdd,
          });
        }
        setPods((prev) => [...prev, ...newPods]);
        setNextId((prev) => prev + 2);
      } else {
        // Scale down - remove some pods
        setPods((prev) => {
          if (prev.length > 3) {
            return prev.slice(0, -2);
          }
          return prev;
        });
      }

      setTimeout(() => setScaling(null), 2000);
    }, 5000);

    return () => clearInterval(interval);
  }, [pods.length, nextId]);

  // Group pods by slice
  const slices = pods.reduce((acc, pod) => {
    if (!acc[pod.slice]) acc[pod.slice] = [];
    acc[pod.slice].push(pod);
    return acc;
  }, {} as Record<number, Pod[]>);

  const totalSlices = Object.keys(slices).length;

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-4 gap-6">
      <div className="flex items-start gap-8">
        {/* Service */}
        <div className="flex flex-col items-center gap-3">
          <motion.div
            className="w-20 h-20 rounded-lg bg-pink-500/20 border-2 border-pink-500 flex flex-col items-center justify-center"
            animate={{
              borderColor: scaling ? ['#EC4899', '#F472B6', '#EC4899'] : '#EC4899',
            }}
            transition={{ duration: 1, repeat: scaling ? Infinity : 0 }}
          >
            <span className="text-2xl">🚌</span>
            <span className="text-[7px] text-pink-400 font-mono">Service</span>
          </motion.div>
          <div className="text-[8px] text-center text-harbor-muted">
            <div className="font-mono text-harbor-text">my-service</div>
            <div>Port: 80</div>
          </div>

          {/* Stats */}
          <div className="bg-harbor-border/20 border border-harbor-border rounded p-2 text-[8px] space-y-1">
            <div className="text-harbor-muted">Total Pods: {pods.length}</div>
            <div className="text-pink-400">Slices: {totalSlices}</div>
            <div className="text-harbor-muted">Max/slice: 3</div>
          </div>
        </div>

        {/* Arrow */}
        <motion.div
          className="text-2xl text-pink-500 mt-8"
          animate={{ x: [0, 5, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          →
        </motion.div>

        {/* EndpointSlices */}
        <div className="flex flex-col gap-4">
          <div className="text-[9px] text-harbor-muted mb-1">📊 EndpointSlices</div>

          <div className="flex flex-wrap gap-3 max-w-md">
            <AnimatePresence mode="popLayout">
              {Object.entries(slices).map(([sliceIndex, slicePods]) => (
                <motion.div
                  key={sliceIndex}
                  className="bg-harbor-border/20 border border-pink-500 rounded-lg p-3 min-w-[140px]"
                  initial={{ opacity: 0, scale: 0.8, y: -20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.8, y: 20 }}
                  layout
                >
                  <div className="text-[8px] text-pink-400 mb-2 font-mono">
                    slice-{sliceIndex}
                  </div>
                  <div className="space-y-1">
                    <AnimatePresence mode="popLayout">
                      {slicePods.map((pod) => (
                        <motion.div
                          key={pod.id}
                          className="flex items-center gap-2 bg-harbor-border/30 rounded p-1"
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: 10 }}
                          layout
                        >
                          <span className="text-[10px]">📦</span>
                          <span className="text-[7px] text-harbor-text font-mono">
                            {pod.ip}
                          </span>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>
                  <div className="text-[7px] text-harbor-muted mt-2">
                    {slicePods.length} endpoint{slicePods.length !== 1 ? 's' : ''}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Scaling Indicator */}
      <AnimatePresence>
        {scaling && (
          <motion.div
            className={`flex items-center gap-2 px-3 py-2 rounded-full ${
              scaling === 'up'
                ? 'bg-green-500/20 border border-green-500'
                : 'bg-orange-500/20 border border-orange-500'
            }`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
          >
            <span className="text-lg">
              {scaling === 'up' ? '📈' : '📉'}
            </span>
            <span
              className={`text-[9px] ${
                scaling === 'up' ? 'text-green-400' : 'text-orange-400'
              }`}
            >
              {scaling === 'up' ? 'Scaling up...' : 'Scaling down...'}
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Comparison Box */}
      <motion.div
        className="bg-harbor-border/20 border border-harbor-border rounded-lg p-3 max-w-md"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
      >
        <div className="text-[8px] text-harbor-muted mb-2">💡 EndpointSlice vs Endpoints:</div>
        <div className="grid grid-cols-2 gap-3 text-[8px]">
          <div>
            <div className="text-red-400 mb-1">❌ Old Endpoints API</div>
            <div className="text-harbor-muted">• Single object</div>
            <div className="text-harbor-muted">• Large services = huge object</div>
            <div className="text-harbor-muted">• Update = full sync</div>
          </div>
          <div>
            <div className="text-green-400 mb-1">✅ EndpointSlice</div>
            <div className="text-harbor-muted">• Multiple slices</div>
            <div className="text-harbor-muted">• ~100 endpoints/slice</div>
            <div className="text-harbor-muted">• Update = one slice</div>
          </div>
        </div>
      </motion.div>

      {/* Status */}
      <div className="flex items-center gap-2 text-[9px]">
        <motion.div
          className="w-2 h-2 rounded-full"
          animate={{
            backgroundColor: scaling
              ? scaling === 'up'
                ? '#10B981'
                : '#F59E0B'
              : '#64748b',
          }}
        />
        <span className="text-harbor-muted">
          {scaling
            ? scaling === 'up'
              ? 'Adding endpoints to slice'
              : 'Removing endpoints from slice'
            : 'Stable'}
        </span>
      </div>

      <motion.p
        className="text-[10px] text-harbor-muted text-center max-w-md"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        EndpointSlices split large endpoint lists into smaller chunks (~100 endpoints/slice). This improves scalability and reduces API server load for large services.
      </motion.p>
    </div>
  );
}
