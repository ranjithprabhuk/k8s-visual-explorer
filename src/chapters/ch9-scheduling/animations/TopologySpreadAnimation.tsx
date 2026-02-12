import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface Zone {
  id: string;
  name: string;
  podCount: number;
  targetCount: number;
}

export function TopologySpreadAnimation() {
  const [phase, setPhase] = useState<'initial' | 'spreading' | 'balanced'>('initial');
  const [maxSkew, setMaxSkew] = useState(1);
  const timerRef = useRef<ReturnType<typeof setTimeout>>();

  const [zones, setZones] = useState<Zone[]>([
    { id: 'a', name: 'Zone A', podCount: 5, targetCount: 3 },
    { id: 'b', name: 'Zone B', podCount: 2, targetCount: 3 },
    { id: 'c', name: 'Zone C', podCount: 1, targetCount: 2 },
  ]);

  useEffect(() => {
    startDemo();
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [maxSkew]);

  const startDemo = () => {
    // Reset to unbalanced state
    setZones([
      { id: 'a', name: 'Zone A', podCount: 5, targetCount: 3 },
      { id: 'b', name: 'Zone B', podCount: 2, targetCount: 3 },
      { id: 'c', name: 'Zone C', podCount: 1, targetCount: 2 },
    ]);
    setPhase('initial');

    // Apply constraint
    timerRef.current = setTimeout(() => {
      setPhase('spreading');

      // Animate to balanced state
      timerRef.current = setTimeout(() => {
        setZones([
          { id: 'a', name: 'Zone A', podCount: 3, targetCount: 3 },
          { id: 'b', name: 'Zone B', podCount: 3, targetCount: 3 },
          { id: 'c', name: 'Zone C', podCount: 2, targetCount: 2 },
        ]);
        setPhase('balanced');

        // Restart after delay
        timerRef.current = setTimeout(() => {
          startDemo();
        }, 3000);
      }, 1500);
    }, 2000);
  };

  const calculateSkew = (zones: Zone[]) => {
    const counts = zones.map((z) => z.podCount);
    return Math.max(...counts) - Math.min(...counts);
  };

  const currentSkew = calculateSkew(zones);
  const isViolating = currentSkew > maxSkew;

  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-harbor-bg to-harbor-surface p-8">
      {/* Title and maxSkew control */}
      <div className="absolute top-8 left-8">
        <div className="text-sm font-semibold text-[#84CC16] mb-2">Topology Spread Constraints</div>
        <div className="text-[10px] text-harbor-muted mb-3">
          Current skew: <span className={currentSkew > maxSkew ? 'text-red-400' : 'text-[#84CC16]'}>{currentSkew}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] text-harbor-muted">maxSkew:</span>
          <button
            onClick={() => setMaxSkew(1)}
            className={`text-[10px] px-2 py-1 rounded transition-colors ${
              maxSkew === 1
                ? 'bg-[#84CC16] text-black font-medium'
                : 'bg-harbor-border/50 text-harbor-muted hover:bg-harbor-border'
            }`}
          >
            1
          </button>
          <button
            onClick={() => setMaxSkew(2)}
            className={`text-[10px] px-2 py-1 rounded transition-colors ${
              maxSkew === 2
                ? 'bg-[#84CC16] text-black font-medium'
                : 'bg-harbor-border/50 text-harbor-muted hover:bg-harbor-border'
            }`}
          >
            2
          </button>
        </div>
      </div>

      {/* Restart button */}
      <button
        onClick={() => startDemo()}
        className="absolute top-8 right-8 text-[10px] px-3 py-1 rounded-full bg-harbor-border/50 text-harbor-muted hover:bg-harbor-border transition-colors"
      >
        Restart
      </button>

      {/* Zones */}
      <div className="flex gap-12 items-end">
        {zones.map((zone) => {
          const isOverloaded = phase === 'initial' && zone.podCount > zone.targetCount;
          const isUnderloaded = phase === 'initial' && zone.podCount < zone.targetCount;

          return (
            <motion.div
              key={zone.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="relative flex flex-col items-center"
            >
              {/* Zone label */}
              <div className="text-xs text-harbor-muted mb-2">{zone.name}</div>

              {/* Zone container */}
              <div
                className={`w-32 h-64 rounded-lg border-2 p-2 flex flex-col-reverse items-center gap-1 transition-all ${
                  phase === 'balanced'
                    ? 'bg-[#84CC16]/10 border-[#84CC16]'
                    : isOverloaded
                      ? 'bg-red-500/10 border-red-500/50'
                      : isUnderloaded
                        ? 'bg-yellow-500/10 border-yellow-500/50'
                        : 'bg-harbor-surface border-harbor-border'
                }`}
              >
                <AnimatePresence mode="popLayout">
                  {Array.from({ length: zone.podCount }).map((_, index) => (
                    <motion.div
                      key={`${zone.id}-${index}`}
                      initial={{ opacity: 0, scale: 0, y: -20 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0, x: 20 }}
                      transition={{
                        type: 'spring',
                        stiffness: 300,
                        damping: 25,
                      }}
                      className="w-10 h-10 bg-[#84CC16]/30 border-2 border-[#84CC16] rounded flex items-center justify-center text-lg"
                    >
                      📦
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              {/* Pod count */}
              <motion.div
                key={zone.podCount}
                initial={{ scale: 1.2 }}
                animate={{ scale: 1 }}
                className="text-sm font-medium mt-2"
              >
                {zone.podCount} pods
              </motion.div>

              {/* Status indicator */}
              {phase === 'initial' && isOverloaded && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="absolute -right-8 top-1/2 transform -translate-y-1/2 text-red-500 text-xl"
                >
                  ↓
                </motion.div>
              )}
              {phase === 'initial' && isUnderloaded && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="absolute -right-8 top-1/2 transform -translate-y-1/2 text-yellow-500 text-xl"
                >
                  ↑
                </motion.div>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Constraint visualization */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="absolute bottom-24 left-1/2 transform -translate-x-1/2 bg-harbor-surface border border-harbor-border rounded-lg px-4 py-2"
      >
        <div className="text-[10px] text-center">
          <div className="text-harbor-muted mb-1">topologySpreadConstraints:</div>
          <div className="text-[#84CC16] font-mono">
            maxSkew: {maxSkew}
          </div>
          <div className="text-harbor-muted font-mono text-[9px]">
            topologyKey: topology.kubernetes.io/zone
          </div>
        </div>
      </motion.div>

      {/* Status message */}
      <div className="absolute bottom-8 left-0 right-0 text-center">
        <AnimatePresence mode="wait">
          {phase === 'initial' && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="text-sm text-harbor-muted"
            >
              Unbalanced distribution{' '}
              <span className={isViolating ? 'text-red-400' : 'text-yellow-400'}>
                (skew: {currentSkew}, max: {maxSkew})
              </span>
            </motion.div>
          )}
          {phase === 'spreading' && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="text-sm text-[#84CC16]"
            >
              Applying topology spread constraint...
            </motion.div>
          )}
          {phase === 'balanced' && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="text-sm text-[#84CC16] font-medium"
            >
              ✓ Pods evenly distributed across zones (skew ≤ {maxSkew})
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
