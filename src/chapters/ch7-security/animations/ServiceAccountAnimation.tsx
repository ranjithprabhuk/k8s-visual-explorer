import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';

type Stage = 'initial' | 'sa-created' | 'token-generated' | 'pod-created' | 'token-mounted';

export function ServiceAccountAnimation() {
  const [stage, setStage] = useState<Stage>('initial');
  const [showToken, setShowToken] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const startSequence = () => {
    setStage('sa-created');
    timeoutRef.current = setTimeout(() => {
      setStage('token-generated');
      timeoutRef.current = setTimeout(() => {
        setStage('pod-created');
        timeoutRef.current = setTimeout(() => {
          setStage('token-mounted');
        }, 800);
      }, 800);
    }, 800);
  };

  const reset = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    setStage('initial');
    setShowToken(false);
  };

  const tokenValue = 'eyJhbGciOiJSUzI1NiIsImtpZCI6Ik...';

  return (
    <div className="space-y-6">
      <div className="flex gap-2 mb-4">
        <button
          onClick={startSequence}
          disabled={stage !== 'initial'}
          className="text-[10px] px-3 py-1 rounded-full bg-harbor-border/50 text-harbor-muted hover:bg-harbor-border transition-colors disabled:opacity-40"
        >
          Create ServiceAccount & Pod
        </button>
        <button
          onClick={() => setShowToken(!showToken)}
          disabled={stage !== 'token-mounted'}
          className="text-[10px] px-3 py-1 rounded-full bg-harbor-border/50 text-harbor-muted hover:bg-harbor-border transition-colors disabled:opacity-40"
        >
          {showToken ? 'Hide' : 'View'} Token
        </button>
        <button
          onClick={reset}
          disabled={stage === 'initial'}
          className="text-[10px] px-3 py-1 rounded-full bg-harbor-border/50 text-harbor-muted hover:bg-harbor-border transition-colors disabled:opacity-40"
        >
          Reset
        </button>
      </div>

      <div className="grid grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-3"
        >
          <div className="flex items-center gap-2 mb-3">
            <span className="text-2xl">🤖</span>
            <h3 className="font-semibold text-harbor-text">ServiceAccount</h3>
          </div>

          <AnimatePresence mode="wait">
            {stage === 'initial' && (
              <motion.div
                key="initial"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="bg-harbor-bg/50 border-2 border-dashed border-harbor-border rounded-lg p-4 text-center py-12"
              >
                <div className="text-[10px] text-harbor-muted italic">
                  No ServiceAccount yet
                </div>
              </motion.div>
            )}

            {stage !== 'initial' && (
              <motion.div
                key="created"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="bg-harbor-bg/50 border border-harbor-border rounded-lg p-4"
              >
                <div className="text-[10px] font-mono text-harbor-muted mb-3">monitoring-sa</div>

                <div className="w-16 h-16 mx-auto bg-[#EF4444]/10 border-2 border-[#EF4444]/30 rounded-full flex items-center justify-center text-2xl mb-3">
                  🤖
                </div>

                <div className="text-[9px] text-[#EF4444] font-semibold text-center mb-2">
                  Robot Worker ID
                </div>

                {stage !== 'sa-created' && (
                  <motion.div
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-harbor-surface/50 border border-harbor-border rounded p-2"
                  >
                    <div className="text-[9px] text-harbor-muted">Permissions:</div>
                    <div className="text-[10px] font-mono text-harbor-text mt-1">
                      read nodes, pods
                    </div>
                  </motion.div>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          <div className="text-[9px] text-harbor-muted italic text-center">
            {stage === 'initial' ? 'Create to begin' : 'Identity for API access'}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="space-y-3"
        >
          <div className="flex items-center gap-2 mb-3">
            <span className="text-2xl">🎫</span>
            <h3 className="font-semibold text-harbor-text">Token</h3>
          </div>

          <AnimatePresence mode="wait">
            {(stage === 'initial' || stage === 'sa-created') && (
              <motion.div
                key="no-token"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="bg-harbor-bg/50 border-2 border-dashed border-harbor-border rounded-lg p-4 text-center py-12"
              >
                <div className="text-[10px] text-harbor-muted italic">
                  {stage === 'sa-created' ? 'Generating token...' : 'No token yet'}
                </div>
              </motion.div>
            )}

            {stage !== 'initial' && stage !== 'sa-created' && (
              <motion.div
                key="token"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="bg-harbor-bg/50 border border-harbor-border rounded-lg p-4"
              >
                <div className="text-center mb-3">
                  <div className="text-3xl mb-2">🎫</div>
                  <div className="text-[9px] text-[#EF4444] font-semibold">JWT Token</div>
                </div>

                <div className="bg-harbor-surface/50 border border-harbor-border rounded p-2">
                  <div className="text-[10px] font-mono text-harbor-text break-all">
                    {tokenValue}
                  </div>
                </div>

                <div className="text-[9px] text-harbor-muted italic text-center mt-2">
                  Auto-generated credential
                </div>

                {stage === 'token-mounted' && showToken && (
                  <motion.div
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-3 bg-[#EF4444]/10 border border-[#EF4444]/30 rounded p-2"
                  >
                    <div className="text-[9px] text-harbor-muted mb-1">Mounted at:</div>
                    <div className="text-[10px] font-mono text-harbor-text">
                      /var/run/secrets/kubernetes.io/serviceaccount/token
                    </div>
                  </motion.div>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          <div className="text-[9px] text-harbor-muted italic text-center">
            {stage === 'token-generated' || stage === 'pod-created' || stage === 'token-mounted'
              ? 'Proof of identity'
              : 'Waiting for generation'}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-3"
        >
          <div className="flex items-center gap-2 mb-3">
            <span className="text-2xl">📦</span>
            <h3 className="font-semibold text-harbor-text">Pod</h3>
          </div>

          <AnimatePresence mode="wait">
            {(stage === 'initial' || stage === 'sa-created' || stage === 'token-generated') && (
              <motion.div
                key="no-pod"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="bg-harbor-bg/50 border-2 border-dashed border-harbor-border rounded-lg p-4 text-center py-12"
              >
                <div className="text-[10px] text-harbor-muted italic">
                  {stage === 'token-generated' ? 'Creating pod...' : 'No pod yet'}
                </div>
              </motion.div>
            )}

            {(stage === 'pod-created' || stage === 'token-mounted') && (
              <motion.div
                key="pod"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="bg-harbor-bg/50 border border-harbor-border rounded-lg p-4"
              >
                <div className="text-[10px] font-mono text-harbor-muted mb-3">monitoring-pod</div>

                <div className="w-16 h-16 mx-auto bg-harbor-surface/50 border-2 border-harbor-border rounded-full flex items-center justify-center text-2xl mb-3">
                  📦
                </div>

                {stage === 'token-mounted' && (
                  <motion.div
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-2"
                  >
                    <div className="bg-[#EF4444]/10 border border-[#EF4444]/30 rounded p-2 text-center">
                      <div className="text-xl mb-1">🎫</div>
                      <div className="text-[9px] text-[#EF4444] font-semibold">Token Mounted</div>
                    </div>

                    <div className="bg-harbor-surface/50 border border-harbor-border rounded p-2">
                      <div className="text-[9px] text-harbor-muted">ServiceAccount:</div>
                      <div className="text-[10px] font-mono text-harbor-text">monitoring-sa</div>
                    </div>
                  </motion.div>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          <div className="text-[9px] text-harbor-muted italic text-center">
            {stage === 'token-mounted' ? 'Token mounted, can access API' : 'Waiting for assignment'}
          </div>
        </motion.div>
      </div>

      {stage === 'token-mounted' && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-[#EF4444]/5 border border-[#EF4444]/20 rounded-lg p-3"
        >
          <div className="text-[10px] text-harbor-muted">
            <strong className="text-[#EF4444]">Robot ID Badge Active:</strong> The pod now has identity and can authenticate with the Kubernetes API server using the mounted token. RBAC rules determine what actions the ServiceAccount can perform.
          </div>
        </motion.div>
      )}
    </div>
  );
}
