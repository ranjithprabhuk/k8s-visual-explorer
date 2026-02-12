import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface DataFile {
  id: number;
  name: string;
  from: 'writer' | 'reader';
}

export function VolumeAnimation() {
  const [podActive, setPodActive] = useState(true);
  const [files, setFiles] = useState<DataFile[]>([]);
  const [readerAccess, setReaderAccess] = useState(false);
  const [containerRestart, setContainerRestart] = useState(false);
  const fileIdRef = useRef(0);

  const handleWriteData = () => {
    if (!podActive) return;
    fileIdRef.current += 1;
    setFiles((prev) => [...prev, { id: fileIdRef.current, name: `file-${fileIdRef.current}.txt`, from: 'writer' }]);
  };

  const handleReadData = () => {
    if (!podActive || files.length === 0) return;
    setReaderAccess(true);
    setTimeout(() => setReaderAccess(false), 1000);
  };

  const handleRestartContainer = () => {
    setContainerRestart(true);
    setTimeout(() => setContainerRestart(false), 1000);
  };

  const handleDeletePod = () => {
    setPodActive(false);
    setFiles([]);
  };

  const handleRecreatePod = () => {
    setPodActive(true);
    setFiles([]);
    fileIdRef.current = 0;
  };

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-8 bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-950/20 dark:to-orange-900/20 rounded-lg">
      <div className="flex gap-6 mb-6">
        <button
          onClick={handleWriteData}
          disabled={!podActive}
          className="text-[10px] px-3 py-1 rounded-full bg-harbor-border/50 text-harbor-muted hover:bg-harbor-border transition-colors disabled:opacity-40"
        >
          Write Data
        </button>
        <button
          onClick={handleReadData}
          disabled={!podActive || files.length === 0}
          className="text-[10px] px-3 py-1 rounded-full bg-harbor-border/50 text-harbor-muted hover:bg-harbor-border transition-colors disabled:opacity-40"
        >
          Read Data
        </button>
        <button
          onClick={handleRestartContainer}
          disabled={!podActive}
          className="text-[10px] px-3 py-1 rounded-full bg-harbor-border/50 text-harbor-muted hover:bg-harbor-border transition-colors disabled:opacity-40"
        >
          Restart Container
        </button>
        {podActive ? (
          <button
            onClick={handleDeletePod}
            className="text-[10px] px-3 py-1 rounded-full bg-red-500/20 text-red-700 dark:text-red-300 hover:bg-red-500/30 transition-colors"
          >
            Delete Pod
          </button>
        ) : (
          <button
            onClick={handleRecreatePod}
            className="text-[10px] px-3 py-1 rounded-full bg-green-500/20 text-green-700 dark:text-green-300 hover:bg-green-500/30 transition-colors"
          >
            Recreate Pod
          </button>
        )}
      </div>

      <AnimatePresence mode="wait">
        {podActive && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            className="relative"
          >
            {/* Pod container */}
            <div className="relative border-4 border-blue-400 dark:border-blue-600 rounded-2xl p-6 bg-blue-50 dark:bg-blue-950/30 shadow-lg">
              <div className="absolute -top-3 left-4 px-2 bg-blue-400 dark:bg-blue-600 text-white text-[10px] font-bold rounded">
                POD
              </div>

              <div className="flex gap-8">
                {/* Writer Container */}
                <motion.div
                  animate={containerRestart ? { scale: [1, 0.8, 1], opacity: [1, 0.5, 1] } : {}}
                  transition={{ duration: 0.5 }}
                  className="border-2 border-purple-400 dark:border-purple-600 rounded-lg p-4 bg-purple-50 dark:bg-purple-950/30"
                >
                  <div className="text-[10px] font-bold text-purple-700 dark:text-purple-300 mb-2">Writer Container</div>
                  <div className="text-2xl">✍️</div>
                  <div className="text-[9px] text-harbor-muted mt-1">Writes files</div>
                </motion.div>

                {/* Volume (shared shelf) */}
                <motion.div
                  className="relative border-2 border-orange-400 dark:border-orange-600 rounded-lg p-4 bg-orange-50 dark:bg-orange-950/30 min-w-[120px]"
                  animate={containerRestart ? {} : {}}
                >
                  <div className="text-[10px] font-bold text-orange-700 dark:text-orange-300 mb-2">Volume (shared)</div>
                  <div className="text-2xl mb-2">📁</div>
                  <div className="space-y-1">
                    <AnimatePresence>
                      {files.map((file) => (
                        <motion.div
                          key={file.id}
                          initial={{ scale: 0, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          exit={{ scale: 0, opacity: 0 }}
                          className="text-[8px] bg-white dark:bg-gray-800 px-2 py-1 rounded border border-orange-300 dark:border-orange-700"
                        >
                          {file.name}
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>
                </motion.div>

                {/* Reader Container */}
                <motion.div
                  animate={
                    containerRestart
                      ? { scale: [1, 0.8, 1], opacity: [1, 0.5, 1] }
                      : readerAccess
                        ? { scale: [1, 1.1, 1] }
                        : {}
                  }
                  transition={{ duration: 0.5 }}
                  className="border-2 border-green-400 dark:border-green-600 rounded-lg p-4 bg-green-50 dark:bg-green-950/30"
                >
                  <div className="text-[10px] font-bold text-green-700 dark:text-green-300 mb-2">Reader Container</div>
                  <div className="text-2xl">👁️</div>
                  <div className="text-[9px] text-harbor-muted mt-1">Reads files</div>
                  {readerAccess && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                      className="absolute -top-2 -right-2 text-xs bg-green-500 text-white px-2 py-1 rounded-full"
                    >
                      Reading!
                    </motion.div>
                  )}
                </motion.div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {!podActive && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <div className="text-4xl mb-2">💨</div>
          <div className="text-sm text-harbor-muted">Pod deleted - Volume and data are gone!</div>
          <div className="text-xs text-red-600 dark:text-red-400 mt-1">Click "Recreate Pod" to start fresh</div>
        </motion.div>
      )}

      <div className="mt-6 text-center max-w-md">
        <p className="text-xs text-harbor-muted">
          The volume is a <span className="font-semibold text-orange-600 dark:text-orange-400">shared shelf</span> inside
          the pod. Both containers access the same files. Data survives container restarts but vanishes when the pod is
          deleted.
        </p>
      </div>
    </div>
  );
}
