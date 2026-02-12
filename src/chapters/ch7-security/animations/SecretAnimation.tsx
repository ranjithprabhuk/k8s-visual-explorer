import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface SecretData {
  key: string;
  encoded: string;
  decoded: string;
}

export function SecretAnimation() {
  const [secrets] = useState<SecretData[]>([
    { key: 'username', encoded: 'YWRtaW4=', decoded: 'admin' },
    { key: 'password', encoded: 'cGFzc3dvcmQxMjM=', decoded: 'password123' },
  ]);
  const [showDecoded, setShowDecoded] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const [podSecrets, setPodSecrets] = useState<SecretData[]>([]);
  const [accessGranted, setAccessGranted] = useState(false);

  const handleMount = () => {
    setAccessGranted(true);
    setTimeout(() => {
      setIsMounted(true);
      setPodSecrets([...secrets]);
    }, 500);
  };

  const handleReset = () => {
    setIsMounted(false);
    setPodSecrets([]);
    setAccessGranted(false);
    setShowDecoded(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex gap-2 mb-4">
        <button
          onClick={handleMount}
          disabled={isMounted}
          className="text-[10px] px-3 py-1 rounded-full bg-harbor-border/50 text-harbor-muted hover:bg-harbor-border transition-colors disabled:opacity-40"
        >
          Mount Secret to Pod
        </button>
        <button
          onClick={() => setShowDecoded(!showDecoded)}
          disabled={!isMounted}
          className="text-[10px] px-3 py-1 rounded-full bg-harbor-border/50 text-harbor-muted hover:bg-harbor-border transition-colors disabled:opacity-40"
        >
          {showDecoded ? 'Hide' : 'Decode'} Values
        </button>
        <button
          onClick={handleReset}
          disabled={!isMounted}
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
            <span className="text-2xl">🔒</span>
            <h3 className="font-semibold text-harbor-text">Secret (Locked Safe)</h3>
          </div>

          <motion.div
            className="bg-harbor-bg/50 border-2 border-harbor-border rounded-lg p-4 space-y-3 relative"
            animate={accessGranted && !isMounted ? { borderColor: ['#6B7280', '#EF4444', '#6B7280'] } : {}}
            transition={{ duration: 0.5 }}
          >
            <div className="text-[10px] font-mono text-harbor-muted mb-2">name: db-credentials</div>

            {secrets.map((secret) => (
              <div key={secret.key} className="bg-[#EF4444]/10 border border-[#EF4444]/30 rounded p-3 space-y-1">
                <div className="text-[10px] font-semibold text-[#EF4444]">{secret.key}</div>
                <div className="text-[10px] font-mono text-harbor-text bg-harbor-surface/50 p-1.5 rounded">
                  {secret.encoded}
                </div>
                <div className="text-[9px] text-harbor-muted italic">base64 encoded</div>
              </div>
            ))}

            <AnimatePresence>
              {accessGranted && !isMounted && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  className="absolute inset-0 flex items-center justify-center bg-harbor-bg/80"
                >
                  <div className="text-2xl">🔑</div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          <div className="text-[9px] text-harbor-muted italic">
            Locked safe with base64-encoded sensitive data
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
            <div className="text-[10px] font-mono text-harbor-muted">name: db-client</div>

            <AnimatePresence mode="wait">
              {!isMounted && (
                <motion.div
                  key="none"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-[10px] text-harbor-muted italic text-center py-8"
                >
                  {accessGranted ? 'Unlocking safe...' : 'No secret mounted'}
                </motion.div>
              )}

              {isMounted && (
                <motion.div
                  key="mounted"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-2"
                >
                  <div className="text-[9px] text-[#EF4444] font-semibold mb-1">Environment Variables:</div>
                  {podSecrets.map((secret) => (
                    <div key={secret.key} className="bg-harbor-surface/50 border border-harbor-border rounded p-2 space-y-1">
                      <div className="text-[10px] font-mono text-harbor-muted">DB_{secret.key.toUpperCase()}</div>
                      <AnimatePresence mode="wait">
                        {showDecoded ? (
                          <motion.div
                            key="decoded"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="text-[10px] font-mono text-harbor-text bg-[#EF4444]/10 p-1.5 rounded"
                          >
                            {secret.decoded}
                          </motion.div>
                        ) : (
                          <motion.div
                            key="encoded"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="text-[10px] font-mono text-harbor-text bg-harbor-bg p-1.5 rounded"
                          >
                            {secret.encoded}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ))}
                  {showDecoded && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-[9px] text-[#EF4444] italic"
                    >
                      Decoded from base64
                    </motion.div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {isMounted && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-[9px] text-harbor-muted italic"
            >
              Secret values available as environment variables
            </motion.div>
          )}
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-[#EF4444]/5 border border-[#EF4444]/20 rounded-lg p-3"
      >
        <div className="text-[10px] text-harbor-muted">
          <strong className="text-[#EF4444]">Security Note:</strong> Base64 is encoding, not encryption. Anyone with cluster access can decode Secrets. Use RBAC to restrict access and enable encryption at rest for production environments.
        </div>
      </motion.div>
    </div>
  );
}
