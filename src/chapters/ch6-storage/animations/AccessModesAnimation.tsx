import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

type AccessMode = 'RWO' | 'ROX' | 'RWX';

interface ModeInfo {
  name: string;
  fullName: string;
  description: string;
  icon: string;
  nodeCount: number;
  canRead: boolean;
  canWrite: boolean;
  color: string;
}

const modes: Record<AccessMode, ModeInfo> = {
  RWO: {
    name: 'RWO',
    fullName: 'ReadWriteOnce',
    description: 'Single node can mount read-write',
    icon: '🔑',
    nodeCount: 1,
    canRead: true,
    canWrite: true,
    color: '#3b82f6', // blue
  },
  ROX: {
    name: 'ROX',
    fullName: 'ReadOnlyMany',
    description: 'Many nodes can mount read-only',
    icon: '👁️',
    nodeCount: 3,
    canRead: true,
    canWrite: false,
    color: '#8b5cf6', // purple
  },
  RWX: {
    name: 'RWX',
    fullName: 'ReadWriteMany',
    description: 'Many nodes can mount read-write',
    icon: '🔓',
    nodeCount: 3,
    canRead: true,
    canWrite: true,
    color: '#10b981', // green
  },
};

export function AccessModesAnimation() {
  const [selectedMode, setSelectedMode] = useState<AccessMode>('RWO');
  const [highlightAccess, setHighlightAccess] = useState(false);

  const mode = modes[selectedMode];

  const handleModeChange = (newMode: AccessMode) => {
    setSelectedMode(newMode);
    setHighlightAccess(true);
    setTimeout(() => setHighlightAccess(false), 1000);
  };

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-8 bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-950/20 dark:to-orange-900/20 rounded-lg">
      <div className="mb-6 text-center">
        <h3 className="text-sm font-bold text-harbor-text mb-1">Volume Access Modes</h3>
        <p className="text-xs text-harbor-muted">How many nodes can access a volume and what they can do</p>
      </div>

      {/* Mode Selector */}
      <div className="flex gap-3 mb-6">
        {(Object.keys(modes) as AccessMode[]).map((m) => (
          <button
            key={m}
            onClick={() => handleModeChange(m)}
            className={`px-4 py-2 rounded-lg border-2 transition-all ${
              selectedMode === m
                ? 'border-orange-500 bg-orange-100 dark:bg-orange-900/30 shadow-lg scale-105'
                : 'border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 hover:border-orange-300 dark:hover:border-orange-700'
            }`}
          >
            <div className="text-xl mb-1">{modes[m].icon}</div>
            <div className="text-[10px] font-bold" style={{ color: modes[m].color }}>
              {m}
            </div>
          </button>
        ))}
      </div>

      {/* Visualization */}
      <AnimatePresence mode="wait">
        <motion.div
          key={selectedMode}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          className="relative min-h-[250px] w-full max-w-2xl flex items-center justify-center"
        >
          <div className="flex items-center gap-8">
            {/* Nodes */}
            <div className="flex flex-col gap-4">
              {Array.from({ length: mode.nodeCount }).map((_, idx) => (
                <motion.div
                  key={idx}
                  initial={{ x: -50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: idx * 0.15 }}
                  className="relative border-3 border-gray-400 dark:border-gray-600 rounded-xl p-3 bg-gray-100 dark:bg-gray-900/50 shadow"
                >
                  <div className="flex items-center gap-2">
                    <div className="text-2xl">🖥️</div>
                    <div>
                      <div className="text-[10px] font-bold text-harbor-text">Node {idx + 1}</div>
                      <div className="flex gap-1 mt-1">
                        {mode.canRead && (
                          <motion.div
                            animate={highlightAccess ? { scale: [1, 1.3, 1] } : {}}
                            className="text-[8px] bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300 px-1.5 py-0.5 rounded"
                          >
                            Read
                          </motion.div>
                        )}
                        {mode.canWrite && selectedMode !== 'ROX' && (
                          <motion.div
                            animate={highlightAccess ? { scale: [1, 1.3, 1] } : {}}
                            transition={{ delay: 0.1 }}
                            className="text-[8px] bg-green-100 dark:bg-green-900/50 text-green-700 dark:text-green-300 px-1.5 py-0.5 rounded"
                          >
                            Write
                          </motion.div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Access Line */}
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ delay: idx * 0.15 + 0.3 }}
                    className="absolute top-1/2 -right-8 transform -translate-y-1/2 h-0.5 w-8 origin-left"
                    style={{ backgroundColor: mode.color }}
                  />

                  {/* Key/Window Icon on connection */}
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: idx * 0.15 + 0.5 }}
                    className="absolute top-1/2 -right-4 transform -translate-y-1/2 text-sm"
                  >
                    {selectedMode === 'RWX' ? '🔑' : selectedMode === 'ROX' ? '👁️' : idx === 0 ? '🔑' : '❌'}
                  </motion.div>
                </motion.div>
              ))}

              {selectedMode === 'RWO' && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="text-[9px] text-red-600 dark:text-red-400 text-center"
                >
                  Other nodes blocked
                </motion.div>
              )}
            </div>

            {/* Volume */}
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: 'spring', delay: 0.3 }}
              className="relative border-4 rounded-2xl p-6 bg-white dark:bg-gray-800 shadow-2xl"
              style={{ borderColor: mode.color }}
            >
              <div className="text-center">
                <motion.div
                  animate={highlightAccess ? { scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] } : {}}
                  className="text-4xl mb-2"
                >
                  💾
                </motion.div>
                <div className="text-sm font-bold text-harbor-text mb-1">PersistentVolume</div>
                <div
                  className="text-xs font-mono px-2 py-1 rounded mb-2"
                  style={{ backgroundColor: `${mode.color}20`, color: mode.color }}
                >
                  {mode.name}
                </div>
                <div className="text-[9px] text-harbor-muted">{mode.fullName}</div>
              </div>

              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.6 }}
                className="absolute -top-3 -right-3 text-3xl"
              >
                {mode.icon}
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Mode Description */}
      <motion.div
        key={selectedMode + '-desc'}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-6 border-2 rounded-lg p-4 max-w-2xl"
        style={{ borderColor: mode.color, backgroundColor: `${mode.color}10` }}
      >
        <div className="text-center">
          <div className="text-xs font-bold mb-1" style={{ color: mode.color }}>
            {mode.fullName}
          </div>
          <div className="text-[10px] text-harbor-muted">{mode.description}</div>
        </div>
      </motion.div>

      {/* Use Cases */}
      <div className="mt-4 grid grid-cols-3 gap-3 max-w-2xl">
        <div className="bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 rounded-lg p-3">
          <div className="text-[10px] font-bold text-blue-700 dark:text-blue-300 mb-1">RWO Use Case</div>
          <div className="text-[9px] text-harbor-muted">
            Most common. Block storage (AWS EBS, GCP PD). Perfect for databases where only one instance should write.
          </div>
        </div>

        <div className="bg-purple-50 dark:bg-purple-950/30 border border-purple-200 dark:border-purple-800 rounded-lg p-3">
          <div className="text-[10px] font-bold text-purple-700 dark:text-purple-300 mb-1">ROX Use Case</div>
          <div className="text-[9px] text-harbor-muted">
            Static assets. Multiple web servers reading the same content. No modifications allowed.
          </div>
        </div>

        <div className="bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800 rounded-lg p-3">
          <div className="text-[10px] font-bold text-green-700 dark:text-green-300 mb-1">RWX Use Case</div>
          <div className="text-[9px] text-harbor-muted">
            Shared filesystems (NFS, CephFS). Multiple apps writing to same storage. Requires special storage backend.
          </div>
        </div>
      </div>
    </div>
  );
}
