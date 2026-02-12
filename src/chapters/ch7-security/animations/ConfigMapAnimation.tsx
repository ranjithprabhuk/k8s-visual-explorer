import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface ConfigData {
  key: string;
  value: string;
}

type MountType = 'none' | 'env' | 'volume';

export function ConfigMapAnimation() {
  const [configData, setConfigData] = useState<ConfigData[]>([
    { key: 'database_url', value: 'postgres://db:5432' },
    { key: 'max_connections', value: '100' },
    { key: 'feature_flags', value: 'beta=true' },
  ]);
  const [mountType, setMountType] = useState<MountType>('none');
  const [podConfig, setPodConfig] = useState<ConfigData[]>([]);
  const [isUpdating, setIsUpdating] = useState(false);

  const updateConfig = () => {
    setIsUpdating(true);
    const newData = [...configData];
    newData[1] = { key: 'max_connections', value: '200' };
    setConfigData(newData);

    setTimeout(() => {
      if (mountType !== 'none') {
        setPodConfig(newData);
      }
      setIsUpdating(false);
    }, 1000);
  };

  const handleMount = (type: MountType) => {
    setMountType(type);
    if (type !== 'none') {
      setPodConfig([...configData]);
    } else {
      setPodConfig([]);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex gap-2 mb-4">
        <button
          onClick={() => handleMount('env')}
          disabled={mountType === 'env'}
          className="text-[10px] px-3 py-1 rounded-full bg-harbor-border/50 text-harbor-muted hover:bg-harbor-border transition-colors disabled:opacity-40"
        >
          Mount as Env Vars
        </button>
        <button
          onClick={() => handleMount('volume')}
          disabled={mountType === 'volume'}
          className="text-[10px] px-3 py-1 rounded-full bg-harbor-border/50 text-harbor-muted hover:bg-harbor-border transition-colors disabled:opacity-40"
        >
          Mount as Volume
        </button>
        <button
          onClick={updateConfig}
          disabled={mountType === 'none' || isUpdating}
          className="text-[10px] px-3 py-1 rounded-full bg-harbor-border/50 text-harbor-muted hover:bg-harbor-border transition-colors disabled:opacity-40"
        >
          Update ConfigMap
        </button>
        <button
          onClick={() => handleMount('none')}
          disabled={mountType === 'none'}
          className="text-[10px] px-3 py-1 rounded-full bg-harbor-border/50 text-harbor-muted hover:bg-harbor-border transition-colors disabled:opacity-40"
        >
          Reset
        </button>
      </div>

      <div className="grid grid-cols-2 gap-8">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-3"
        >
          <div className="flex items-center gap-2 mb-3">
            <span className="text-2xl">📌</span>
            <h3 className="font-semibold text-harbor-text">ConfigMap (Bulletin Board)</h3>
          </div>

          <motion.div
            className="bg-harbor-bg/50 border border-harbor-border rounded-lg p-4 space-y-2"
            animate={isUpdating ? { scale: [1, 1.05, 1] } : {}}
            transition={{ duration: 0.5 }}
          >
            <div className="text-[10px] font-mono text-harbor-muted mb-2">name: app-config</div>
            {configData.map((item, idx) => (
              <motion.div
                key={item.key}
                className="bg-[#EF4444]/10 border border-[#EF4444]/30 rounded p-2"
                animate={
                  isUpdating && idx === 1
                    ? { backgroundColor: ['rgba(239, 68, 68, 0.1)', 'rgba(239, 68, 68, 0.3)', 'rgba(239, 68, 68, 0.1)'] }
                    : {}
                }
                transition={{ duration: 1 }}
              >
                <div className="text-[10px] font-mono text-harbor-text">
                  <span className="text-[#EF4444]">{item.key}:</span> {item.value}
                </div>
              </motion.div>
            ))}
          </motion.div>

          <div className="text-[9px] text-harbor-muted italic">
            Public bulletin board with configuration notices
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-3"
        >
          <div className="flex items-center gap-2 mb-3">
            <span className="text-2xl">📦</span>
            <h3 className="font-semibold text-harbor-text">Pod</h3>
          </div>

          <div className="bg-harbor-bg/50 border border-harbor-border rounded-lg p-4 space-y-3">
            <div className="text-[10px] font-mono text-harbor-muted">name: app-pod</div>

            <AnimatePresence mode="wait">
              {mountType === 'none' && (
                <motion.div
                  key="none"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-[10px] text-harbor-muted italic text-center py-8"
                >
                  No ConfigMap mounted
                </motion.div>
              )}

              {mountType === 'env' && (
                <motion.div
                  key="env"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-2"
                >
                  <div className="text-[9px] text-[#EF4444] font-semibold mb-1">Environment Variables:</div>
                  {podConfig.map((item) => (
                    <div key={item.key} className="bg-harbor-surface/50 border border-harbor-border rounded p-2">
                      <div className="text-[10px] font-mono text-harbor-text">
                        {item.key.toUpperCase()}={item.value}
                      </div>
                    </div>
                  ))}
                </motion.div>
              )}

              {mountType === 'volume' && (
                <motion.div
                  key="volume"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-2"
                >
                  <div className="text-[9px] text-[#EF4444] font-semibold mb-1">Volume Mount: /etc/config/</div>
                  {podConfig.map((item) => (
                    <div key={item.key} className="bg-harbor-surface/50 border border-harbor-border rounded p-2">
                      <div className="text-[10px] font-mono text-harbor-muted">{item.key}</div>
                      <div className="text-[10px] font-mono text-harbor-text mt-1">{item.value}</div>
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {mountType !== 'none' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-[9px] text-harbor-muted italic"
            >
              {mountType === 'env' ? 'Config loaded as environment variables' : 'Config files mounted at /etc/config'}
            </motion.div>
          )}
        </motion.div>
      </div>

      {mountType !== 'none' && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-[#EF4444]/5 border border-[#EF4444]/20 rounded-lg p-3"
        >
          <div className="text-[10px] text-harbor-muted">
            <strong className="text-[#EF4444]">Connection Active:</strong> Pod reads configuration from ConfigMap via{' '}
            {mountType === 'env' ? 'environment variables' : 'volume mount'}. Update the ConfigMap to see changes propagate.
          </div>
        </motion.div>
      )}
    </div>
  );
}
