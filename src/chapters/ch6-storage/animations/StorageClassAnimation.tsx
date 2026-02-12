import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

type Tier = 'bronze' | 'silver' | 'gold';

interface StorageClass {
  name: string;
  tier: Tier;
  type: string;
  speed: string;
  cost: string;
  icon: string;
  color: string;
}

const storageClasses: StorageClass[] = [
  { name: 'slow-hdd', tier: 'bronze', type: 'HDD', speed: 'Slow', cost: '$', icon: '🐢', color: '#cd7f32' },
  { name: 'standard-ssd', tier: 'silver', type: 'SSD', speed: 'Medium', cost: '$$', icon: '🚗', color: '#c0c0c0' },
  { name: 'fast-nvme', tier: 'gold', type: 'NVMe', speed: 'Fast', cost: '$$$', icon: '🚀', color: '#ffd700' },
];

export function StorageClassAnimation() {
  const [selectedTier, setSelectedTier] = useState<Tier | null>(null);
  const [provisioning, setProvisioning] = useState(false);
  const [pvCreated, setPvCreated] = useState(false);

  const handleSelectTier = (tier: Tier) => {
    setSelectedTier(tier);
    setPvCreated(false);
  };

  const handleProvision = () => {
    if (!selectedTier) return;
    setProvisioning(true);
    setPvCreated(false);

    setTimeout(() => {
      setProvisioning(false);
      setPvCreated(true);
    }, 2000);
  };

  const handleReset = () => {
    setSelectedTier(null);
    setProvisioning(false);
    setPvCreated(false);
  };

  const selectedClass = storageClasses.find((sc) => sc.tier === selectedTier);

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-8 bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-950/20 dark:to-orange-900/20 rounded-lg">
      <div className="mb-6 text-center">
        <h3 className="text-sm font-bold text-harbor-text mb-1">Storage Class Tiers</h3>
        <p className="text-xs text-harbor-muted">Select a tier to provision storage</p>
      </div>

      {/* Storage Class Tiers */}
      <div className="flex gap-4 mb-6">
        {storageClasses.map((sc) => (
          <motion.div
            key={sc.tier}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleSelectTier(sc.tier)}
            className={`cursor-pointer border-4 rounded-2xl p-4 bg-white dark:bg-gray-800 shadow-lg transition-all ${
              selectedTier === sc.tier
                ? 'ring-4 ring-orange-400 dark:ring-orange-600'
                : 'hover:shadow-xl'
            }`}
            style={{ borderColor: sc.color }}
          >
            <div className="text-center">
              <div className="text-3xl mb-2">{sc.icon}</div>
              <div className="text-xs font-bold uppercase mb-1" style={{ color: sc.color }}>
                {sc.tier}
              </div>
              <div className="text-[10px] font-mono bg-gray-100 dark:bg-gray-900 px-2 py-0.5 rounded mb-2">
                {sc.name}
              </div>
              <div className="space-y-1 text-[9px] text-harbor-muted">
                <div>Type: {sc.type}</div>
                <div>Speed: {sc.speed}</div>
                <div>Cost: {sc.cost}</div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Actions */}
      <div className="flex gap-4 mb-6">
        <button
          onClick={handleProvision}
          disabled={!selectedTier || provisioning || pvCreated}
          className="text-[10px] px-3 py-1 rounded-full bg-harbor-border/50 text-harbor-muted hover:bg-harbor-border transition-colors disabled:opacity-40"
        >
          Provision PV
        </button>
        <button
          onClick={handleReset}
          className="text-[10px] px-3 py-1 rounded-full bg-red-500/20 text-red-700 dark:text-red-300 hover:bg-red-500/30 transition-colors"
        >
          Reset
        </button>
      </div>

      {/* Provisioning Area */}
      <div className="relative min-h-[200px] w-full max-w-2xl flex items-center justify-center">
        <AnimatePresence mode="wait">
          {!selectedTier && (
            <motion.div
              key="no-selection"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center text-harbor-muted text-xs"
            >
              Select a storage class tier above
            </motion.div>
          )}

          {selectedTier && !provisioning && !pvCreated && (
            <motion.div
              key="selected"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="text-center"
            >
              <div className="border-4 border-purple-400 dark:border-purple-600 rounded-2xl p-6 bg-purple-50 dark:bg-purple-950/30 shadow-lg">
                <div className="text-3xl mb-2">📋</div>
                <div className="text-sm font-bold text-purple-700 dark:text-purple-300">PVC Request</div>
                <div className="text-xs text-harbor-muted mt-2 mb-4">Requesting storage class: {selectedClass?.name}</div>
                <div className="text-[10px] text-purple-600 dark:text-purple-400">
                  Click "Provision PV" to create storage
                </div>
              </div>
            </motion.div>
          )}

          {provisioning && selectedClass && (
            <motion.div
              key="provisioning"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-6"
            >
              <div className="border-4 border-purple-400 dark:border-purple-600 rounded-2xl p-4 bg-purple-50 dark:bg-purple-950/30 shadow-lg">
                <div className="text-2xl">📋</div>
                <div className="text-[10px] font-bold text-purple-700 dark:text-purple-300">PVC</div>
              </div>

              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                className="text-center"
              >
                <div className="text-4xl">⚙️</div>
                <div className="text-[10px] text-harbor-muted mt-1">Provisioner</div>
                <div className="text-[9px] font-semibold mt-1" style={{ color: selectedClass.color }}>
                  Building {selectedClass.type}...
                </div>
              </motion.div>

              <motion.div
                animate={{ scale: [0.8, 1.2, 0.8] }}
                transition={{ duration: 1, repeat: Infinity }}
                className="text-5xl opacity-50"
              >
                🏗️
              </motion.div>
            </motion.div>
          )}

          {pvCreated && selectedClass && (
            <motion.div
              key="created"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-6"
            >
              <div className="border-4 border-purple-400 dark:border-purple-600 rounded-2xl p-4 bg-purple-50 dark:bg-purple-950/30 shadow-lg">
                <div className="text-2xl">📋</div>
                <div className="text-[10px] font-bold text-purple-700 dark:text-purple-300">PVC</div>
              </div>

              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                className="w-20 h-2 bg-gradient-to-r from-purple-500 to-green-500 rounded-full"
              />

              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 200 }}
                className="border-4 rounded-2xl p-4 bg-white dark:bg-gray-800 shadow-lg"
                style={{ borderColor: selectedClass.color }}
              >
                <div className="text-center">
                  <div className="text-3xl mb-2">{selectedClass.icon}</div>
                  <div className="text-xs font-bold" style={{ color: selectedClass.color }}>
                    PV Created!
                  </div>
                  <div className="text-[9px] text-harbor-muted mt-1">{selectedClass.type} Storage</div>
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.3 }}
                    className="absolute -top-2 -right-2 bg-green-500 text-white text-[10px] px-2 py-0.5 rounded-full"
                  >
                    ✓ Bound
                  </motion.div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Info */}
      <div className="mt-6 bg-gradient-to-r from-amber-50 to-yellow-50 dark:from-amber-950/30 dark:to-yellow-950/30 border border-amber-200 dark:border-amber-800 rounded-lg p-3 max-w-lg">
        <div className="text-xs text-harbor-muted space-y-1">
          <p>
            <span className="font-semibold text-amber-700 dark:text-amber-300">StorageClass</span> defines storage tiers
            with different performance and cost characteristics.
          </p>
          <p className="text-[10px]">
            When a PVC references a StorageClass, the provisioner automatically creates a PV matching those specs.
          </p>
        </div>
      </div>
    </div>
  );
}
