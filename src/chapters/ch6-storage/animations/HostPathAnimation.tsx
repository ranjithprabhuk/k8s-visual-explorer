import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export function HostPathAnimation() {
  const [mounted, setMounted] = useState(false);
  const [writing, setWriting] = useState(false);
  const [nodeDown, setNodeDown] = useState(false);
  const [files, setFiles] = useState<string[]>(['system.log', 'app.log']);

  const handleMount = () => {
    setMounted(true);
    setNodeDown(false);
  };

  const handleUnmount = () => {
    setMounted(false);
  };

  const handleWrite = () => {
    if (!mounted || nodeDown) return;
    setWriting(true);
    const newFile = `data-${Date.now()}.txt`;
    setFiles((prev) => [...prev, newFile]);
    setTimeout(() => setWriting(false), 1000);
  };

  const handleNodeDown = () => {
    setNodeDown(true);
    setMounted(false);
  };

  const handleNodeRecover = () => {
    setNodeDown(false);
  };

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-8 bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-950/20 dark:to-orange-900/20 rounded-lg">
      <div className="flex gap-3 mb-6 flex-wrap justify-center">
        <button
          onClick={handleMount}
          disabled={mounted || nodeDown}
          className="text-[10px] px-3 py-1 rounded-full bg-harbor-border/50 text-harbor-muted hover:bg-harbor-border transition-colors disabled:opacity-40"
        >
          Mount hostPath
        </button>
        <button
          onClick={handleUnmount}
          disabled={!mounted || nodeDown}
          className="text-[10px] px-3 py-1 rounded-full bg-harbor-border/50 text-harbor-muted hover:bg-harbor-border transition-colors disabled:opacity-40"
        >
          Unmount
        </button>
        <button
          onClick={handleWrite}
          disabled={!mounted || nodeDown}
          className="text-[10px] px-3 py-1 rounded-full bg-harbor-border/50 text-harbor-muted hover:bg-harbor-border transition-colors disabled:opacity-40"
        >
          Write File
        </button>
        <button
          onClick={nodeDown ? handleNodeRecover : handleNodeDown}
          className="text-[10px] px-3 py-1 rounded-full bg-red-500/20 text-red-700 dark:text-red-300 hover:bg-red-500/30 transition-colors"
        >
          {nodeDown ? 'Recover Node' : 'Node Down'}
        </button>
      </div>

      <div className="flex gap-8 items-start">
        {/* Container/Pod */}
        <motion.div
          animate={nodeDown ? { opacity: 0.3, y: 20 } : { opacity: 1, y: 0 }}
          className="relative"
        >
          <div className="border-4 border-blue-400 dark:border-blue-600 rounded-2xl p-4 bg-blue-50 dark:bg-blue-950/30 shadow-lg">
            <div className="absolute -top-3 left-3 px-2 bg-blue-400 dark:bg-blue-600 text-white text-[10px] font-bold rounded">
              POD
            </div>
            <div className="border-2 border-purple-400 dark:border-purple-600 rounded-lg p-3 bg-purple-50 dark:bg-purple-950/30">
              <div className="text-[10px] font-bold text-purple-700 dark:text-purple-300 mb-1">Container</div>
              <div className="text-2xl">📦</div>
              <motion.div
                animate={writing ? { scale: [1, 1.2, 1] } : {}}
                className="text-[9px] text-harbor-muted mt-1"
              >
                {writing ? 'Writing...' : 'App'}
              </motion.div>
            </div>
          </div>

          {nodeDown && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 text-xs text-red-600 dark:text-red-400 font-semibold whitespace-nowrap"
            >
              Pod lost access!
            </motion.div>
          )}
        </motion.div>

        {/* Connection Bridge */}
        <div className="flex flex-col items-center justify-center pt-12">
          <AnimatePresence>
            {mounted && !nodeDown && (
              <motion.div
                initial={{ scaleX: 0, opacity: 0 }}
                animate={{ scaleX: 1, opacity: 1 }}
                exit={{ scaleX: 0, opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="relative"
              >
                <div className="w-24 h-1 bg-gradient-to-r from-orange-400 to-orange-600 dark:from-orange-600 dark:to-orange-400 rounded-full shadow-lg" />
                <motion.div
                  animate={{ x: [0, 20, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-xs"
                >
                  🔗
                </motion.div>
                <div className="absolute -bottom-5 left-1/2 transform -translate-x-1/2 whitespace-nowrap text-[8px] text-orange-600 dark:text-orange-400 font-semibold">
                  Rope Bridge
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {!mounted && !nodeDown && (
            <div className="text-[8px] text-harbor-muted/50">Not connected</div>
          )}
        </div>

        {/* Node Storage */}
        <motion.div
          animate={nodeDown ? { opacity: 0.3, scale: 0.95 } : { opacity: 1, scale: 1 }}
          className="relative border-4 border-gray-400 dark:border-gray-600 rounded-2xl p-4 bg-gray-100 dark:bg-gray-900/50 shadow-lg min-w-[140px]"
        >
          <div className="absolute -top-3 left-3 px-2 bg-gray-400 dark:bg-gray-600 text-white text-[10px] font-bold rounded">
            NODE
          </div>
          <div className="border-2 border-orange-400 dark:border-orange-600 rounded-lg p-3 bg-orange-50 dark:bg-orange-950/30">
            <div className="text-[10px] font-bold text-orange-700 dark:text-orange-300 mb-1">/var/data</div>
            <div className="text-2xl mb-2">💾</div>
            <div className="space-y-1 max-h-24 overflow-y-auto">
              {files.map((file, idx) => (
                <motion.div
                  key={file}
                  initial={idx >= 2 ? { x: 20, opacity: 0 } : {}}
                  animate={{ x: 0, opacity: 1 }}
                  className="text-[8px] bg-white dark:bg-gray-800 px-2 py-1 rounded border border-orange-300 dark:border-orange-700"
                >
                  {file}
                </motion.div>
              ))}
            </div>
          </div>

          {nodeDown && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute inset-0 flex items-center justify-center bg-red-500/20 rounded-2xl"
            >
              <div className="text-center">
                <div className="text-3xl">❌</div>
                <div className="text-[10px] text-red-600 dark:text-red-400 font-bold">NODE DOWN</div>
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>

      {/* Warning */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="mt-6 flex items-start gap-2 bg-yellow-100 dark:bg-yellow-900/30 border border-yellow-400 dark:border-yellow-700 rounded-lg p-3 max-w-md"
      >
        <div className="text-lg">⚠️</div>
        <div>
          <div className="text-xs font-semibold text-yellow-800 dark:text-yellow-300 mb-1">Portability Warning</div>
          <div className="text-[10px] text-yellow-700 dark:text-yellow-400">
            hostPath creates tight coupling to the node. If the pod moves to another node, the data won't be there.
            Files remain on the node even if the pod is deleted.
          </div>
        </div>
      </motion.div>

      <div className="mt-4 text-center max-w-md">
        <p className="text-xs text-harbor-muted">
          <span className="font-semibold text-orange-600 dark:text-orange-400">hostPath</span> directly accesses node
          storage. Fast but non-portable. Use only for system-level pods or development.
        </p>
      </div>
    </div>
  );
}
