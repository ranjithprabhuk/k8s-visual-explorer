import { motion } from 'motion/react';
import { useState } from 'react';

const initialNodes = [
  { name: 'node-1', hasPod: true },
  { name: 'node-2', hasPod: true },
  { name: 'node-3', hasPod: true },
];

export function DaemonSetAnimation() {
  const [nodes, setNodes] = useState(initialNodes);
  const [added, setAdded] = useState(false);

  const addNode = () => {
    if (!added) {
      setNodes((prev) => [...prev, { name: 'node-4', hasPod: true }]);
      setAdded(true);
    }
  };

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-4 gap-4">
      <motion.div
        className="text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <div className="text-xs font-bold text-pink-400">
          DaemonSet: log-collector
        </div>
        <div className="text-[10px] text-harbor-muted">
          Exactly one pod per node — guaranteed
        </div>
      </motion.div>

      {/* Nodes with daemon pods */}
      <div className="flex flex-wrap items-center gap-3 justify-center">
        {nodes.map((node, i) => (
          <motion.div
            key={node.name}
            className="border border-harbor-border/50 bg-harbor-surface/30 rounded-xl p-2.5 w-24"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.2, type: 'spring' as const }}
          >
            <div className="text-[9px] font-bold text-harbor-text text-center mb-2">
              🖥️ {node.name}
            </div>
            {node.hasPod && (
              <motion.div
                className="border border-pink-500/40 bg-pink-500/10 rounded-lg p-1.5 flex items-center gap-1 justify-center"
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.2 + 0.3 }}
              >
                <span className="text-xs">📊</span>
                <span className="text-[8px] text-pink-400 font-bold">
                  logger
                </span>
              </motion.div>
            )}
          </motion.div>
        ))}
      </div>

      {/* Add node button */}
      <button
        onClick={addNode}
        disabled={added}
        className="text-[10px] px-3 py-1 rounded-full bg-harbor-border/50 text-harbor-muted hover:bg-harbor-border transition-colors disabled:opacity-40"
      >
        {added ? '✅ node-4 added with daemon pod' : '➕ Add New Node'}
      </button>

      {/* Use cases */}
      <motion.div
        className="flex flex-wrap items-center gap-2 justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        {['📊 Monitoring', '📝 Log collection', '🌐 CNI plugins'].map(
          (use) => (
            <span
              key={use}
              className="text-[9px] px-2 py-0.5 rounded-full bg-pink-500/10 border border-pink-500/20 text-pink-400"
            >
              {use}
            </span>
          )
        )}
      </motion.div>

      <motion.p
        className="text-[10px] text-harbor-muted"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        New node added → DaemonSet pod automatically created
      </motion.p>
    </div>
  );
}
