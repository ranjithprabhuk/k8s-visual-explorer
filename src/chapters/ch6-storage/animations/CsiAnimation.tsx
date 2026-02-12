import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface Provider {
  id: string;
  name: string;
  icon: string;
  color: string;
}

const providers: Provider[] = [
  { id: 'aws', name: 'AWS EBS', icon: '☁️', color: '#FF9900' },
  { id: 'gcp', name: 'GCP PD', icon: '🔷', color: '#4285F4' },
  { id: 'azure', name: 'Azure Disk', icon: '🔵', color: '#0078D4' },
  { id: 'ceph', name: 'Ceph', icon: '🐙', color: '#EF5C55' },
  { id: 'netapp', name: 'NetApp', icon: '📦', color: '#0067C5' },
];

export function CsiAnimation() {
  const [selectedProvider, setSelectedProvider] = useState<string | null>(null);
  const [creating, setCreating] = useState(false);
  const [volumeCreated, setVolumeCreated] = useState(false);

  const handleSelectProvider = (id: string) => {
    setSelectedProvider(id);
    setVolumeCreated(false);
  };

  const handleCreateVolume = () => {
    if (!selectedProvider) return;
    setCreating(true);
    setVolumeCreated(false);

    setTimeout(() => {
      setCreating(false);
      setVolumeCreated(true);
    }, 2000);
  };

  const handleReset = () => {
    setSelectedProvider(null);
    setCreating(false);
    setVolumeCreated(false);
  };

  const provider = providers.find((p) => p.id === selectedProvider);

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-8 bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-950/20 dark:to-orange-900/20 rounded-lg">
      <div className="mb-6 text-center">
        <h3 className="text-sm font-bold text-harbor-text mb-1">CSI - Container Storage Interface</h3>
        <p className="text-xs text-harbor-muted">Universal plug standard for storage</p>
      </div>

      {/* Provider Selection */}
      <div className="flex flex-wrap gap-3 justify-center mb-6 max-w-2xl">
        {providers.map((p) => (
          <motion.div
            key={p.id}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleSelectProvider(p.id)}
            className={`cursor-pointer border-3 rounded-xl p-3 bg-white dark:bg-gray-800 shadow transition-all ${
              selectedProvider === p.id ? 'ring-4 ring-orange-400 dark:ring-orange-600' : 'hover:shadow-lg'
            }`}
            style={{ borderColor: selectedProvider === p.id ? p.color : '#e5e7eb' }}
          >
            <div className="text-center">
              <div className="text-2xl mb-1">{p.icon}</div>
              <div className="text-[9px] font-bold" style={{ color: p.color }}>
                {p.name}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Actions */}
      <div className="flex gap-4 mb-6">
        <button
          onClick={handleCreateVolume}
          disabled={!selectedProvider || creating || volumeCreated}
          className="text-[10px] px-3 py-1 rounded-full bg-harbor-border/50 text-harbor-muted hover:bg-harbor-border transition-colors disabled:opacity-40"
        >
          Create Volume via CSI
        </button>
        <button
          onClick={handleReset}
          className="text-[10px] px-3 py-1 rounded-full bg-red-500/20 text-red-700 dark:text-red-300 hover:bg-red-500/30 transition-colors"
        >
          Reset
        </button>
      </div>

      {/* Main Animation Area */}
      <div className="relative min-h-[250px] w-full max-w-3xl flex items-center justify-center">
        <AnimatePresence mode="wait">
          {!selectedProvider && (
            <motion.div
              key="no-selection"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center text-harbor-muted text-xs"
            >
              Select a storage provider above
            </motion.div>
          )}

          {selectedProvider && !creating && !volumeCreated && provider && (
            <motion.div
              key="selected"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-8"
            >
              {/* Kubernetes */}
              <div className="text-center">
                <div className="border-4 border-blue-400 dark:border-blue-600 rounded-2xl p-4 bg-blue-50 dark:bg-blue-950/30 shadow-lg">
                  <div className="text-3xl mb-2">☸️</div>
                  <div className="text-[10px] font-bold text-blue-700 dark:text-blue-300">Kubernetes</div>
                </div>
              </div>

              {/* CSI Interface */}
              <div className="flex flex-col items-center">
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="border-4 border-orange-400 dark:border-orange-600 rounded-2xl p-4 bg-orange-50 dark:bg-orange-950/30 shadow-lg"
                >
                  <div className="text-3xl mb-2">🔌</div>
                  <div className="text-[10px] font-bold text-orange-700 dark:text-orange-300">CSI Interface</div>
                  <div className="text-[8px] text-harbor-muted mt-1">Standard plug</div>
                </motion.div>
                <div className="mt-2 text-[8px] text-orange-600 dark:text-orange-400 font-semibold">
                  gRPC Protocol
                </div>
              </div>

              {/* Selected Provider */}
              <div className="text-center">
                <div className="border-4 rounded-2xl p-4 bg-white dark:bg-gray-800 shadow-lg" style={{ borderColor: provider.color }}>
                  <div className="text-3xl mb-2">{provider.icon}</div>
                  <div className="text-[10px] font-bold" style={{ color: provider.color }}>
                    {provider.name}
                  </div>
                  <div className="text-[8px] text-harbor-muted mt-1">CSI Driver</div>
                </div>
              </div>
            </motion.div>
          )}

          {creating && provider && (
            <motion.div
              key="creating"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center gap-4"
            >
              <div className="flex items-center gap-6">
                <div className="border-4 border-blue-400 dark:border-blue-600 rounded-2xl p-3 bg-blue-50 dark:bg-blue-950/30 shadow-lg">
                  <div className="text-2xl">☸️</div>
                </div>

                <motion.div
                  animate={{ x: [0, 10, 0] }}
                  transition={{ duration: 1, repeat: Infinity }}
                  className="flex flex-col items-center"
                >
                  <div className="text-2xl">🔌</div>
                  <motion.div
                    animate={{ opacity: [1, 0.3, 1] }}
                    transition={{ duration: 0.8, repeat: Infinity }}
                    className="text-[8px] text-orange-600 dark:text-orange-400 font-semibold mt-1"
                  >
                    CSI Call
                  </motion.div>
                </motion.div>

                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                  className="border-4 rounded-2xl p-3 bg-white dark:bg-gray-800 shadow-lg"
                  style={{ borderColor: provider.color }}
                >
                  <div className="text-2xl">{provider.icon}</div>
                </motion.div>
              </div>

              <div className="text-sm font-semibold" style={{ color: provider.color }}>
                {provider.name} creating volume...
              </div>
            </motion.div>
          )}

          {volumeCreated && provider && (
            <motion.div
              key="created"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center gap-6"
            >
              <div className="flex items-center gap-6">
                <div className="border-4 border-blue-400 dark:border-blue-600 rounded-2xl p-3 bg-blue-50 dark:bg-blue-950/30 shadow-lg">
                  <div className="text-2xl">☸️</div>
                </div>

                <div className="w-20 h-1 bg-gradient-to-r from-blue-500 via-orange-500 rounded-full" />

                <div className="border-4 rounded-2xl p-3 bg-white dark:bg-gray-800 shadow-lg" style={{ borderColor: provider.color }}>
                  <div className="text-2xl">{provider.icon}</div>
                </div>

                <motion.div
                  initial={{ x: 20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ type: 'spring' }}
                  className="relative"
                >
                  <div className="border-4 border-green-400 dark:border-green-600 rounded-2xl p-4 bg-green-50 dark:bg-green-950/30 shadow-lg">
                    <div className="text-3xl mb-1">💾</div>
                    <div className="text-[10px] font-bold text-green-700 dark:text-green-300">Volume Created!</div>
                  </div>
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.3 }}
                    className="absolute -top-2 -right-2 bg-green-500 text-white text-[10px] px-2 py-1 rounded-full"
                  >
                    ✓
                  </motion.div>
                </motion.div>
              </div>

              <div className="text-xs text-green-600 dark:text-green-400 font-semibold">
                Volume provisioned via {provider.name} CSI driver
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Info Box */}
      <div className="mt-6 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-950/30 dark:to-pink-950/30 border border-purple-200 dark:border-purple-800 rounded-lg p-4 max-w-lg">
        <div className="flex items-start gap-2">
          <div className="text-2xl">🔌</div>
          <div className="text-xs text-harbor-muted space-y-1">
            <p>
              <span className="font-semibold text-purple-700 dark:text-purple-300">CSI (Container Storage Interface)</span>
              {' '}is a standard that allows any storage vendor to plug into Kubernetes.
            </p>
            <p className="text-[10px]">
              All providers use the same interface. Kubernetes doesn't need custom code for each storage system.
              CSI drivers run as separate pods in the cluster.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
