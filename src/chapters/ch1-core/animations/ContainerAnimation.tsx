import { motion } from 'motion/react';

const appContainers = [
  {
    name: 'web-app',
    image: 'myapp:v2.1',
    cpu: '250m / 500m',
    memory: '128Mi / 256Mi',
    icon: '🌐',
    delay: 0.3,
  },
  {
    name: 'log-shipper',
    image: 'fluentd:v1.16',
    cpu: '100m / 200m',
    memory: '64Mi / 128Mi',
    icon: '📋',
    delay: 0.6,
  },
];

function ResourceMeter({
  label,
  used,
  limit,
  color,
  delay,
}: {
  label: string;
  used: number;
  limit: number;
  color: string;
  delay: number;
}) {
  const pct = (used / limit) * 100;
  return (
    <div className="space-y-0.5">
      <div className="flex justify-between text-[9px] text-harbor-muted">
        <span>{label}</span>
        <span>
          {used}/{limit}
        </span>
      </div>
      <div className="h-1.5 bg-harbor-bg rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{ backgroundColor: color }}
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ delay, duration: 0.6 }}
        />
      </div>
    </div>
  );
}

export function ContainerAnimation() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-6 gap-4">
      {/* Zoom label */}
      <motion.div
        className="flex items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
      >
        <span className="text-xs text-harbor-muted">🔍 Inside a Pod</span>
      </motion.div>

      {/* Pod wrapper with zoom effect */}
      <motion.div
        className="border border-harbor-border rounded-xl p-4 bg-harbor-surface/50"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex gap-4">
          {appContainers.map((c) => (
            <motion.div
              key={c.name}
              className="w-48 border border-cyan-500/30 rounded-lg bg-cyan-500/5 p-3"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: c.delay, duration: 0.5 }}
            >
              {/* Container header */}
              <div className="flex items-center gap-2 mb-2">
                <span className="text-lg">{c.icon}</span>
                <div>
                  <div className="text-xs font-semibold text-cyan-300">
                    {c.name}
                  </div>
                  <div className="text-[9px] text-harbor-muted font-mono">
                    {c.image}
                  </div>
                </div>
              </div>

              {/* Process visualization */}
              <motion.div
                className="mb-3 flex items-center gap-1"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: c.delay + 0.3 }}
              >
                <motion.div
                  className="w-2 h-2 rounded-full bg-state-running"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{
                    duration: 1,
                    repeat: Infinity,
                    delay: c.delay + 0.5,
                  }}
                />
                <span className="text-[9px] text-state-running">
                  Process running
                </span>
              </motion.div>

              {/* Resource meters */}
              <div className="space-y-2">
                <ResourceMeter
                  label="CPU"
                  used={60}
                  limit={100}
                  color="#10B981"
                  delay={c.delay + 0.4}
                />
                <ResourceMeter
                  label="Memory"
                  used={45}
                  limit={100}
                  color="#3B82F6"
                  delay={c.delay + 0.6}
                />
              </div>

              {/* Resource text */}
              <motion.div
                className="mt-2 text-[8px] text-harbor-muted space-y-0.5"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: c.delay + 0.8 }}
              >
                <div>CPU: {c.cpu}</div>
                <div>Mem: {c.memory}</div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <motion.p
        className="text-[10px] text-harbor-muted"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        Each container has its own filesystem, CPU, and memory limits
      </motion.p>
    </div>
  );
}
