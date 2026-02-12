import { motion } from 'motion/react';

const containers = [
  { name: 'nginx', color: '#10B981', size: 'large' },
  { name: 'sidecar', color: '#06B6D4', size: 'small' },
];

export function PodAnimation() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-6 gap-6">
      {/* Crane arm */}
      <motion.div
        className="relative"
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut' as const }}
      >
        {/* Cable */}
        <motion.div
          className="w-0.5 h-8 bg-harbor-muted/50 mx-auto"
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ delay: 0.3, duration: 0.4 }}
          style={{ originY: 0 }}
        />

        {/* Pod container */}
        <motion.div
          className="relative border-2 border-emerald-500/50 rounded-xl bg-emerald-500/10 p-4 min-w-[220px]"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.5, type: 'spring' as const }}
        >
          {/* Pod label */}
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-emerald-400">
              Pod: nginx-pod
            </span>
            <motion.span
              className="text-[9px] px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5 }}
            >
              Running
            </motion.span>
          </div>

          {/* Containers inside pod */}
          <div className="flex gap-2">
            {containers.map((c, i) => (
              <motion.div
                key={c.name}
                className="rounded-lg border p-2 flex-1"
                style={{
                  borderColor: `${c.color}60`,
                  backgroundColor: `${c.color}15`,
                }}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                  delay: 0.8 + i * 0.3,
                  duration: 0.4,
                  type: 'spring' as const,
                }}
              >
                <div
                  className="text-[10px] font-semibold mb-1"
                  style={{ color: c.color }}
                >
                  {c.name}
                </div>
                <div className="w-6 h-6 rounded bg-harbor-bg/50 flex items-center justify-center text-xs">
                  📦
                </div>
              </motion.div>
            ))}
          </div>

          {/* IP Address */}
          <motion.div
            className="mt-3 flex items-center gap-1.5"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.8, duration: 0.4 }}
          >
            <span className="text-[10px] text-harbor-muted">IP:</span>
            <span className="text-[10px] font-mono text-k8s-light-blue bg-k8s-blue/10 px-1.5 py-0.5 rounded">
              10.244.1.15
            </span>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Dock surface */}
      <motion.div
        className="w-64 h-3 bg-amber-900/30 rounded-full border border-amber-500/20"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      />

      {/* Legend */}
      <motion.p
        className="text-[10px] text-harbor-muted text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2 }}
      >
        Pod = group of containers sharing network & storage
      </motion.p>
    </div>
  );
}
