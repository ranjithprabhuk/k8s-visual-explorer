import { motion } from 'motion/react';

const nodes = [
  { name: 'worker-1', cpu: 75, memory: 60, pods: 8, delay: 0.3 },
  { name: 'worker-2', cpu: 45, memory: 80, pods: 12, delay: 0.6 },
  { name: 'worker-3', cpu: 30, memory: 25, pods: 3, delay: 0.9 },
];

function GaugeBar({
  label,
  value,
  color,
  delay,
}: {
  label: string;
  value: number;
  color: string;
  delay: number;
}) {
  return (
    <div className="flex items-center gap-2 text-[10px]">
      <span className="w-8 text-harbor-muted">{label}</span>
      <div className="flex-1 h-2 bg-harbor-bg rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{ backgroundColor: color }}
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ delay, duration: 0.8, ease: 'easeOut' as const }}
        />
      </div>
      <span className="w-8 text-right text-harbor-muted">{value}%</span>
    </div>
  );
}

export function NodeAnimation() {
  return (
    <div className="w-full h-full flex items-center justify-center p-4">
      <div className="flex gap-4">
        {nodes.map((node) => (
          <motion.div
            key={node.name}
            className="w-44 rounded-xl border border-amber-500/30 bg-amber-500/5 p-3"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: node.delay, duration: 0.5 }}
          >
            {/* Dock header */}
            <div className="flex items-center gap-2 mb-3">
              <motion.div
                className="w-2.5 h-2.5 rounded-full bg-state-running"
                animate={{ scale: [1, 1.3, 1] }}
                transition={{
                  delay: node.delay + 1,
                  duration: 1.5,
                  repeat: Infinity,
                }}
              />
              <span className="text-xs font-semibold text-harbor-text">
                {node.name}
              </span>
            </div>

            {/* Crane icon */}
            <motion.div
              className="text-center text-2xl mb-3"
              initial={{ opacity: 0, rotate: -15 }}
              animate={{ opacity: 1, rotate: 0 }}
              transition={{ delay: node.delay + 0.3 }}
            >
              <span role="img" aria-label="crane">
                &#9875;
              </span>
            </motion.div>

            {/* Resource gauges */}
            <div className="space-y-2">
              <GaugeBar
                label="CPU"
                value={node.cpu}
                color={node.cpu > 70 ? '#EF4444' : '#10B981'}
                delay={node.delay + 0.5}
              />
              <GaugeBar
                label="RAM"
                value={node.memory}
                color={node.memory > 70 ? '#EF4444' : '#3B82F6'}
                delay={node.delay + 0.7}
              />
            </div>

            {/* Pod count */}
            <motion.div
              className="mt-3 text-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: node.delay + 1 }}
            >
              <span className="text-xs text-harbor-muted">
                {node.pods} pods running
              </span>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
