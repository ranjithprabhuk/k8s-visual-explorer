import { motion } from 'motion/react';

const annotations = [
  {
    key: 'build/git-commit',
    value: 'a1b2c3d',
    color: '#3B82F6',
    icon: '🔗',
    delay: 0.5,
    rotation: -3,
  },
  {
    key: 'build/timestamp',
    value: '2024-01-15T10:30Z',
    color: '#10B981',
    icon: '⏰',
    delay: 0.8,
    rotation: 2,
  },
  {
    key: 'prometheus.io/scrape',
    value: 'true',
    color: '#F97316',
    icon: '📊',
    delay: 1.1,
    rotation: -1,
  },
  {
    key: 'contact',
    value: 'team@company.com',
    color: '#EC4899',
    icon: '📧',
    delay: 1.4,
    rotation: 3,
  },
  {
    key: 'description',
    value: 'Main web server',
    color: '#8B5CF6',
    icon: '📝',
    delay: 1.7,
    rotation: -2,
  },
];

export function AnnotationAnimation() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-6 gap-4">
      {/* Container */}
      <motion.div
        className="relative border-2 border-emerald-500/30 rounded-xl bg-emerald-500/5 w-48 h-24 flex items-center justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <span className="text-sm font-semibold text-emerald-400">
          📦 web-server
        </span>
      </motion.div>

      {/* Post-it notes */}
      <div className="flex flex-wrap gap-2 justify-center max-w-md">
        {annotations.map((a) => (
          <motion.div
            key={a.key}
            className="w-40 p-2 rounded-lg shadow-lg"
            style={{
              backgroundColor: `${a.color}15`,
              border: `1px solid ${a.color}30`,
            }}
            initial={{ opacity: 0, y: 20, rotate: a.rotation * 2 }}
            animate={{ opacity: 1, y: 0, rotate: a.rotation }}
            whileHover={{ scale: 1.05, rotate: 0 }}
            transition={{
              delay: a.delay,
              duration: 0.4,
              type: 'spring' as const,
            }}
          >
            <div className="flex items-center gap-1 mb-1">
              <span className="text-xs">{a.icon}</span>
              <span
                className="text-[9px] font-bold truncate"
                style={{ color: a.color }}
              >
                {a.key}
              </span>
            </div>
            <div className="text-[9px] text-harbor-muted font-mono truncate">
              {a.value}
            </div>
          </motion.div>
        ))}
      </div>

      <motion.p
        className="text-[10px] text-harbor-muted"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2 }}
      >
        Annotations store non-identifying metadata for tools and humans
      </motion.p>
    </div>
  );
}
