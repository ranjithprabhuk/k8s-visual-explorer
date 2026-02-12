import { motion } from 'motion/react';
import { useState, useEffect } from 'react';

const pods = [
  { name: 'mysql-0', color: '#F59E0B', storage: 'data-mysql-0' },
  { name: 'mysql-1', color: '#F59E0B', storage: 'data-mysql-1' },
  { name: 'mysql-2', color: '#F59E0B', storage: 'data-mysql-2' },
];

export function StatefulSetAnimation() {
  const [visibleCount, setVisibleCount] = useState(0);

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];
    pods.forEach((_, i) => {
      timers.push(setTimeout(() => setVisibleCount(i + 1), 800 + i * 1200));
    });
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-4 gap-4">
      <motion.div
        className="text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <div className="text-xs font-bold text-amber-400">
          StatefulSet: mysql
        </div>
        <div className="text-[10px] text-harbor-muted">
          Ordered creation: 0 → 1 → 2
        </div>
      </motion.div>

      {/* Pods with storage */}
      <div className="flex items-end gap-4">
        {pods.map((pod, i) => {
          const isVisible = i < visibleCount;
          return (
            <motion.div
              key={pod.name}
              className="flex flex-col items-center gap-1.5"
              initial={{ opacity: 0, y: 20 }}
              animate={{
                opacity: isVisible ? 1 : 0.15,
                y: isVisible ? 0 : 20,
              }}
              transition={{
                duration: 0.5,
                type: 'spring' as const,
              }}
            >
              {/* Pod */}
              <div
                className="w-20 h-16 rounded-lg border flex flex-col items-center justify-center"
                style={{
                  borderColor: isVisible
                    ? `${pod.color}80`
                    : '#33415530',
                  backgroundColor: isVisible
                    ? `${pod.color}15`
                    : 'transparent',
                }}
              >
                <span className="text-lg">📦</span>
                <span
                  className="text-[9px] font-bold"
                  style={{ color: pod.color }}
                >
                  {pod.name}
                </span>
              </div>

              {/* Connection line */}
              <div className="w-px h-3 bg-harbor-border/50" />

              {/* PVC */}
              <div
                className="w-20 rounded border px-1.5 py-1 text-center"
                style={{
                  borderColor: isVisible ? '#F9731650' : '#33415530',
                  backgroundColor: isVisible
                    ? 'rgba(249, 115, 22, 0.08)'
                    : 'transparent',
                }}
              >
                <div className="text-[8px] text-harbor-muted">💾 PVC</div>
                <div className="text-[7px] font-mono text-orange-400 truncate">
                  {pod.storage}
                </div>
              </div>

              {/* Order number */}
              {isVisible && (
                <motion.div
                  className="text-[8px] font-bold text-harbor-muted"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  #{i} created
                </motion.div>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Key properties */}
      <motion.div
        className="flex flex-wrap items-center gap-2 justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
      >
        {[
          '🔢 Stable identity',
          '📐 Ordered ops',
          '💾 Persistent storage',
        ].map((prop) => (
          <span
            key={prop}
            className="text-[9px] px-2 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400"
          >
            {prop}
          </span>
        ))}
      </motion.div>

      <motion.p
        className="text-[10px] text-harbor-muted"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5 }}
      >
        StatefulSets give pods stable names, ordered operations, and persistent
        storage
      </motion.p>
    </div>
  );
}
