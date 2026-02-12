import { useState } from 'react';
import { motion } from 'motion/react';

type PVStatus = 'available' | 'bound' | 'released';
type ReclaimPolicy = 'Retain' | 'Delete';

export function PersistentVolumeAnimation() {
  const [status, setStatus] = useState<PVStatus>('available');
  const [reclaimPolicy, setReclaimPolicy] = useState<ReclaimPolicy>('Retain');
  const [capacity] = useState('10Gi');
  const [accessMode] = useState('ReadWriteOnce');

  const handleBind = () => {
    setStatus('bound');
  };

  const handleRelease = () => {
    setStatus('released');
  };

  const handleReclaim = () => {
    if (reclaimPolicy === 'Delete') {
      setStatus('available');
      setTimeout(() => {
        alert('PV would be deleted with Delete policy');
      }, 500);
    } else {
      // Retain - stays in released state
    }
  };

  const handleReset = () => {
    setStatus('available');
  };

  const toggleReclaimPolicy = () => {
    setReclaimPolicy((prev) => (prev === 'Retain' ? 'Delete' : 'Retain'));
  };

  const getStatusColor = () => {
    switch (status) {
      case 'available':
        return 'green';
      case 'bound':
        return 'blue';
      case 'released':
        return 'orange';
      default:
        return 'gray';
    }
  };

  const getStatusText = () => {
    switch (status) {
      case 'available':
        return 'Available for claims';
      case 'bound':
        return 'Bound to a claim';
      case 'released':
        return 'Released (data retained)';
      default:
        return '';
    }
  };

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-8 bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-950/20 dark:to-orange-900/20 rounded-lg">
      <div className="flex gap-3 mb-6 flex-wrap justify-center">
        <button
          onClick={handleBind}
          disabled={status !== 'available'}
          className="text-[10px] px-3 py-1 rounded-full bg-harbor-border/50 text-harbor-muted hover:bg-harbor-border transition-colors disabled:opacity-40"
        >
          Bind to Claim
        </button>
        <button
          onClick={handleRelease}
          disabled={status !== 'bound'}
          className="text-[10px] px-3 py-1 rounded-full bg-harbor-border/50 text-harbor-muted hover:bg-harbor-border transition-colors disabled:opacity-40"
        >
          Release Claim
        </button>
        <button
          onClick={handleReclaim}
          disabled={status !== 'released'}
          className="text-[10px] px-3 py-1 rounded-full bg-harbor-border/50 text-harbor-muted hover:bg-harbor-border transition-colors disabled:opacity-40"
        >
          Reclaim
        </button>
        <button
          onClick={handleReset}
          className="text-[10px] px-3 py-1 rounded-full bg-blue-500/20 text-blue-700 dark:text-blue-300 hover:bg-blue-500/30 transition-colors"
        >
          Reset
        </button>
        <button
          onClick={toggleReclaimPolicy}
          className="text-[10px] px-3 py-1 rounded-full bg-purple-500/20 text-purple-700 dark:text-purple-300 hover:bg-purple-500/30 transition-colors"
        >
          Policy: {reclaimPolicy}
        </button>
      </div>

      <motion.div
        animate={{
          scale: status === 'bound' ? 1.05 : 1,
          borderColor:
            status === 'available'
              ? '#22c55e'
              : status === 'bound'
                ? '#3b82f6'
                : '#f97316',
        }}
        className="relative border-4 rounded-3xl p-8 bg-white dark:bg-gray-800 shadow-2xl"
        style={{ borderColor: getStatusColor() }}
      >
        {/* Warehouse Icon */}
        <div className="text-center mb-4">
          <motion.div
            animate={{
              rotate: status === 'bound' ? [0, -5, 5, 0] : 0,
            }}
            transition={{ duration: 0.5 }}
            className="text-6xl mb-2"
          >
            🏭
          </motion.div>
          <div className="text-sm font-bold text-harbor-text">PersistentVolume</div>
          <div className="text-[10px] text-harbor-muted italic">Independent warehouse</div>
        </div>

        {/* Status Badge */}
        <motion.div
          key={status}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className={`absolute -top-3 -right-3 px-3 py-1 rounded-full text-[10px] font-bold text-white shadow-lg ${
            status === 'available'
              ? 'bg-green-500'
              : status === 'bound'
                ? 'bg-blue-500'
                : 'bg-orange-500'
          }`}
        >
          {status.toUpperCase()}
        </motion.div>

        {/* Specifications */}
        <div className="space-y-3 bg-gray-50 dark:bg-gray-900/50 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
          {/* Capacity */}
          <div className="flex items-center justify-between">
            <div className="text-xs text-harbor-muted">Capacity:</div>
            <div className="flex items-center gap-2">
              <div className="text-2xl">📊</div>
              <div className="text-sm font-bold text-orange-600 dark:text-orange-400">{capacity}</div>
            </div>
          </div>

          {/* Access Mode */}
          <div className="flex items-center justify-between">
            <div className="text-xs text-harbor-muted">Access Mode:</div>
            <div className="flex items-center gap-2">
              <div className="text-2xl">🔑</div>
              <div className="text-[10px] font-mono bg-blue-100 dark:bg-blue-900/30 px-2 py-1 rounded text-blue-700 dark:text-blue-300">
                {accessMode}
              </div>
            </div>
          </div>

          {/* Reclaim Policy */}
          <div className="flex items-center justify-between">
            <div className="text-xs text-harbor-muted">Reclaim Policy:</div>
            <div className="flex items-center gap-2">
              <div className="text-2xl">{reclaimPolicy === 'Retain' ? '💾' : '🗑️'}</div>
              <div
                className={`text-[10px] font-mono px-2 py-1 rounded ${
                  reclaimPolicy === 'Retain'
                    ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300'
                    : 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300'
                }`}
              >
                {reclaimPolicy}
              </div>
            </div>
          </div>
        </div>

        {/* Status Description */}
        <motion.div
          key={status}
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 text-center text-xs text-harbor-muted"
        >
          {getStatusText()}
        </motion.div>

        {/* Binding Indicator */}
        {status === 'bound' && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="absolute -bottom-4 left-1/2 transform -translate-x-1/2"
          >
            <div className="bg-blue-500 text-white px-3 py-1 rounded-full text-[10px] font-bold shadow-lg flex items-center gap-1">
              🔗 Claim Bound
            </div>
          </motion.div>
        )}
      </motion.div>

      {/* Info Box */}
      <div className="mt-8 bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 rounded-lg p-4 max-w-md">
        <div className="text-xs text-harbor-muted space-y-2">
          <p>
            <span className="font-semibold text-orange-600 dark:text-orange-400">PersistentVolume</span> exists
            independently of pods. It's a cluster-level resource representing actual storage.
          </p>
          <div className="text-[10px] space-y-1">
            <div>
              <span className="font-semibold">Retain:</span> Keeps data after claim release (manual cleanup)
            </div>
            <div>
              <span className="font-semibold">Delete:</span> Removes storage automatically when claim is deleted
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
