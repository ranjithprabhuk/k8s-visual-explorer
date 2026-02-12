import { motion } from 'motion/react';

const districts = [
  {
    name: 'default',
    color: '#3B82F6',
    pods: ['web-app', 'api-server'],
    delay: 0.3,
  },
  {
    name: 'kube-system',
    color: '#8B5CF6',
    pods: ['coredns', 'kube-proxy'],
    delay: 0.6,
  },
  {
    name: 'production',
    color: '#10B981',
    pods: ['frontend', 'backend', 'worker'],
    delay: 0.9,
  },
];

export function NamespaceAnimation() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-6 gap-4">
      <motion.p
        className="text-xs text-harbor-muted"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        City districts isolate resources by team or environment
      </motion.p>

      <div className="flex gap-4">
        {districts.map((d) => (
          <motion.div
            key={d.name}
            className="w-44 rounded-xl p-3"
            style={{
              border: `2px solid ${d.color}40`,
              backgroundColor: `${d.color}08`,
            }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: d.delay, duration: 0.5, type: 'spring' as const }}
          >
            {/* District gate */}
            <motion.div
              className="flex items-center gap-2 mb-3 pb-2"
              style={{ borderBottom: `1px solid ${d.color}30` }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: d.delay + 0.2 }}
            >
              <div
                className="w-3 h-3 rounded-sm"
                style={{ backgroundColor: d.color }}
              />
              <span
                className="text-xs font-bold"
                style={{ color: d.color }}
              >
                {d.name}
              </span>
            </motion.div>

            {/* Pods in district */}
            <div className="space-y-1.5">
              {d.pods.map((pod, i) => (
                <motion.div
                  key={pod}
                  className="flex items-center gap-2 text-[10px] px-2 py-1 rounded-md"
                  style={{ backgroundColor: `${d.color}15` }}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: d.delay + 0.4 + i * 0.15 }}
                >
                  <span className="text-xs">📦</span>
                  <span className="text-harbor-text">{pod}</span>
                </motion.div>
              ))}
            </div>

            {/* Resource quote */}
            <motion.div
              className="mt-2 text-[9px] text-harbor-muted text-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: d.delay + 0.8 }}
            >
              {d.pods.length} pods
            </motion.div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
