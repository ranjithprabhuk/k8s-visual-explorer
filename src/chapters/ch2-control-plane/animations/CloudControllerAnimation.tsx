import { motion } from 'motion/react';

const cloudTasks = [
  {
    name: 'Node Controller',
    description: 'Verify nodes exist in cloud',
    icon: '🖥️',
    color: '#F59E0B',
  },
  {
    name: 'Route Controller',
    description: 'Configure cloud network routes',
    icon: '🛤️',
    color: '#10B981',
  },
  {
    name: 'Service Controller',
    description: 'Create cloud load balancers',
    icon: '⚖️',
    color: '#3B82F6',
  },
];

const cloudProviders = [
  { name: 'AWS', icon: '☁️', color: '#FF9900' },
  { name: 'GCP', icon: '☁️', color: '#4285F4' },
  { name: 'Azure', icon: '☁️', color: '#0078D4' },
];

export function CloudControllerAnimation() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-4 gap-5">
      {/* Embassy building */}
      <motion.div
        className="text-center"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="text-2xl mb-1">🏢</div>
        <div className="text-xs font-bold text-cyan-400">
          cloud-controller-manager
        </div>
        <div className="text-[10px] text-harbor-muted">
          Embassy / Cloud Liaison
        </div>
      </motion.div>

      {/* Cloud provider flags */}
      <motion.div
        className="flex items-center gap-3"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        {cloudProviders.map((provider, i) => (
          <motion.div
            key={provider.name}
            className="flex items-center gap-1 px-2 py-1 rounded-full text-[9px] font-bold"
            style={{
              backgroundColor: `${provider.color}15`,
              border: `1px solid ${provider.color}40`,
              color: provider.color,
            }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 + i * 0.15 }}
          >
            {provider.icon} {provider.name}
          </motion.div>
        ))}
      </motion.div>

      {/* Cloud-specific controllers */}
      <div className="flex flex-col gap-2 w-full max-w-xs">
        {cloudTasks.map((task, i) => (
          <motion.div
            key={task.name}
            className="flex items-center gap-3 rounded-lg border border-harbor-border/50 bg-harbor-surface/30 p-2.5"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8 + i * 0.3 }}
          >
            <motion.span
              className="text-lg"
              animate={{ y: [0, -2, 0] }}
              transition={{
                delay: 1 + i * 0.3,
                duration: 1.5,
                repeat: Infinity,
                repeatDelay: 2,
              }}
            >
              {task.icon}
            </motion.span>
            <div className="flex-1">
              <div
                className="text-[10px] font-bold"
                style={{ color: task.color }}
              >
                {task.name}
              </div>
              <div className="text-[9px] text-harbor-muted">
                {task.description}
              </div>
            </div>
            <motion.div
              className="flex items-center gap-0.5"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5 + i * 0.3 }}
            >
              <span className="text-[9px] text-harbor-muted">→</span>
              <span className="text-[9px]">☁️</span>
            </motion.div>
          </motion.div>
        ))}
      </div>

      <motion.p
        className="text-[10px] text-harbor-muted text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5 }}
      >
        Bridges Kubernetes with cloud APIs — only needed in cloud environments
      </motion.p>
    </div>
  );
}
