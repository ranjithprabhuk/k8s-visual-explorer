import { motion } from 'motion/react';
import { useState } from 'react';

const pods = [
  {
    name: 'web-1',
    labels: { app: 'web', tier: 'frontend', env: 'prod' },
    color: '#3B82F6',
  },
  {
    name: 'web-2',
    labels: { app: 'web', tier: 'frontend', env: 'prod' },
    color: '#3B82F6',
  },
  {
    name: 'api-1',
    labels: { app: 'api', tier: 'backend', env: 'prod' },
    color: '#10B981',
  },
  {
    name: 'db-1',
    labels: { app: 'db', tier: 'backend', env: 'prod' },
    color: '#F97316',
  },
  {
    name: 'web-dev',
    labels: { app: 'web', tier: 'frontend', env: 'dev' },
    color: '#8B5CF6',
  },
];

const filters = [
  { label: 'All', selector: '' },
  { label: 'app=web', selector: 'app:web' },
  { label: 'tier=backend', selector: 'tier:backend' },
  { label: 'env=prod', selector: 'env:prod' },
];

function matchesSelector(
  labels: Record<string, string>,
  selector: string
): boolean {
  if (!selector) return true;
  const [key, value] = selector.split(':');
  return labels[key] === value;
}

export function LabelSelectorAnimation() {
  const [activeFilter, setActiveFilter] = useState('');

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-4 gap-4">
      {/* Filter bar */}
      <motion.div
        className="flex gap-2"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <span className="text-[10px] text-harbor-muted self-center mr-1">
          🔍 Filter:
        </span>
        {filters.map((f) => (
          <button
            key={f.label}
            onClick={() => setActiveFilter(f.selector)}
            className={`text-[10px] px-2.5 py-1 rounded-full transition-all ${
              activeFilter === f.selector
                ? 'bg-k8s-blue text-white'
                : 'bg-harbor-border/50 text-harbor-muted hover:bg-harbor-border'
            }`}
          >
            {f.label}
          </button>
        ))}
      </motion.div>

      {/* Pod grid */}
      <div className="flex flex-wrap gap-3 justify-center max-w-md">
        {pods.map((pod, i) => {
          const matches = matchesSelector(pod.labels, activeFilter);
          return (
            <motion.div
              key={pod.name}
              className="w-36 rounded-lg border p-2"
              style={{
                borderColor: matches ? `${pod.color}60` : '#33415540',
                backgroundColor: matches ? `${pod.color}10` : '#1E293B40',
              }}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{
                opacity: matches ? 1 : 0.3,
                scale: matches ? 1 : 0.95,
              }}
              transition={{
                delay: i * 0.1 + 0.3,
                duration: 0.3,
              }}
            >
              <div className="text-[10px] font-semibold text-harbor-text mb-1.5">
                📦 {pod.name}
              </div>
              <div className="flex flex-wrap gap-1">
                {Object.entries(pod.labels).map(([k, v]) => {
                  const isHighlighted =
                    activeFilter && activeFilter === `${k}:${v}`;
                  return (
                    <span
                      key={k}
                      className={`text-[8px] px-1.5 py-0.5 rounded-full transition-colors ${
                        isHighlighted
                          ? 'bg-k8s-blue/30 text-k8s-light-blue font-bold'
                          : 'bg-harbor-border/50 text-harbor-muted'
                      }`}
                    >
                      {k}={v}
                    </span>
                  );
                })}
              </div>
            </motion.div>
          );
        })}
      </div>

      <motion.p
        className="text-[10px] text-harbor-muted"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        Click a filter to see matching pods glow
      </motion.p>
    </div>
  );
}
