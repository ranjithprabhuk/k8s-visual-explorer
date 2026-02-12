import { motion } from 'motion/react';

const buildings = [
  { width: 48, height: 90, delay: 0.2, label: 'City Hall', color: '#8B5CF6' },
  { width: 64, height: 56, delay: 0.5, label: 'Dock 1', color: '#F59E0B' },
  { width: 64, height: 56, delay: 0.8, label: 'Dock 2', color: '#F59E0B' },
  { width: 64, height: 56, delay: 1.1, label: 'Dock 3', color: '#F59E0B' },
  { width: 52, height: 40, delay: 1.4, label: 'Warehouse', color: '#F97316' },
  { width: 44, height: 70, delay: 1.7, label: 'Gateway', color: '#EC4899' },
];

export function ClusterAnimation() {
  return (
    <div className="relative w-full h-full flex flex-col items-center justify-end p-6 overflow-hidden">
      {/* Title banner */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2.2, duration: 0.5 }}
        className="absolute top-6"
      >
        <span className="text-sm font-bold text-k8s-blue bg-harbor-bg/80 px-4 py-1.5 rounded-full border border-k8s-blue/30">
          K8s Harbor City (Cluster)
        </span>
      </motion.div>

      {/* Stars */}
      {[...Array(12)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-white rounded-full"
          style={{
            left: `${10 + (i * 7.5)}%`,
            top: `${15 + (i % 3) * 12}%`,
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0.8, 0.3, 0.8] }}
          transition={{ delay: 0.5 + i * 0.15, duration: 2, repeat: Infinity }}
        />
      ))}

      {/* Buildings */}
      <div className="relative flex items-end gap-3 mb-14">
        {buildings.map((b, i) => (
          <motion.div
            key={i}
            className="relative flex flex-col items-center"
            initial={{ opacity: 0, scaleY: 0 }}
            animate={{ opacity: 1, scaleY: 1 }}
            transition={{ delay: b.delay, duration: 0.6, ease: 'easeOut' }}
            style={{ originY: 1 }}
          >
            <div
              className="rounded-t-md border border-harbor-border relative overflow-hidden"
              style={{
                width: b.width,
                height: b.height,
                backgroundColor: `${b.color}20`,
                borderColor: `${b.color}60`,
              }}
            >
              {/* Windows */}
              <div className="absolute inset-2 grid grid-cols-2 gap-1">
                {[...Array(Math.floor(b.height / 20) * 2)].map((_, wi) => (
                  <motion.div
                    key={wi}
                    className="rounded-sm"
                    style={{ backgroundColor: `${b.color}80` }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: [0, 1, 0.6, 1] }}
                    transition={{
                      delay: b.delay + 0.5 + wi * 0.1,
                      duration: 0.3,
                    }}
                  />
                ))}
              </div>
            </div>
            <motion.span
              className="absolute -bottom-6 text-[10px] text-harbor-muted whitespace-nowrap font-medium"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: b.delay + 0.8 }}
            >
              {b.label}
            </motion.span>
          </motion.div>
        ))}
      </div>

      {/* Water */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <div className="w-full h-full bg-gradient-to-t from-blue-900/50 to-blue-800/20" />
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-400/10 to-transparent"
          animate={{ x: [-200, 200] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
        />
      </motion.div>
    </div>
  );
}
