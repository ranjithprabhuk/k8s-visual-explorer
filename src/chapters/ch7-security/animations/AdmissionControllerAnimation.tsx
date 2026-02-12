import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';

type Stage = 'idle' | 'received' | 'mutating' | 'validating' | 'approved' | 'rejected';

interface PodRequest {
  name: string;
  image: string;
  hasLimits: boolean;
  isValidRegistry: boolean;
}

export function AdmissionControllerAnimation() {
  const [stage, setStage] = useState<Stage>('idle');
  const [currentPod, setCurrentPod] = useState<PodRequest | null>(null);
  const [mutatedPod, setMutatedPod] = useState<PodRequest | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const sendRequest = (hasLimits: boolean, isValidRegistry: boolean) => {
    const pod: PodRequest = {
      name: 'test-pod',
      image: isValidRegistry ? 'myregistry.io/app:1.0' : 'untrusted.io/app:1.0',
      hasLimits,
      isValidRegistry,
    };

    setCurrentPod(pod);
    setMutatedPod(null);
    setStage('received');

    timeoutRef.current = setTimeout(() => {
      setStage('mutating');
      const mutated = { ...pod, hasLimits: true };
      setMutatedPod(mutated);

      timeoutRef.current = setTimeout(() => {
        setStage('validating');

        timeoutRef.current = setTimeout(() => {
          if (mutated.isValidRegistry) {
            setStage('approved');
            timeoutRef.current = setTimeout(() => {
              setStage('idle');
              setCurrentPod(null);
              setMutatedPod(null);
            }, 2000);
          } else {
            setStage('rejected');
            timeoutRef.current = setTimeout(() => {
              setStage('idle');
              setCurrentPod(null);
              setMutatedPod(null);
            }, 2000);
          }
        }, 1000);
      }, 1000);
    }, 800);
  };

  const reset = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    setStage('idle');
    setCurrentPod(null);
    setMutatedPod(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex gap-2 mb-4">
        <button
          onClick={() => sendRequest(false, true)}
          disabled={stage !== 'idle'}
          className="text-[10px] px-3 py-1 rounded-full bg-harbor-border/50 text-harbor-muted hover:bg-harbor-border transition-colors disabled:opacity-40"
        >
          Send Pod (no limits, valid registry)
        </button>
        <button
          onClick={() => sendRequest(true, false)}
          disabled={stage !== 'idle'}
          className="text-[10px] px-3 py-1 rounded-full bg-harbor-border/50 text-harbor-muted hover:bg-harbor-border transition-colors disabled:opacity-40"
        >
          Send Pod (with limits, invalid registry)
        </button>
        <button
          onClick={() => sendRequest(true, true)}
          disabled={stage !== 'idle'}
          className="text-[10px] px-3 py-1 rounded-full bg-harbor-border/50 text-harbor-muted hover:bg-harbor-border transition-colors disabled:opacity-40"
        >
          Send Pod (with limits, valid registry)
        </button>
        <button
          onClick={reset}
          disabled={stage === 'idle'}
          className="text-[10px] px-3 py-1 rounded-full bg-harbor-border/50 text-harbor-muted hover:bg-harbor-border transition-colors disabled:opacity-40"
        >
          Reset
        </button>
      </div>

      <div className="relative">
        <div className="grid grid-cols-4 gap-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className={`border-2 rounded-lg p-4 space-y-3 ${
              stage === 'received' ? 'border-[#EF4444] bg-[#EF4444]/5' : 'border-harbor-border bg-harbor-bg/50'
            }`}
          >
            <div className="text-center">
              <div className="text-2xl mb-2">📨</div>
              <div className="text-[11px] font-semibold text-harbor-text">Request Received</div>
            </div>

            <AnimatePresence mode="wait">
              {!currentPod && (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-[9px] text-harbor-muted italic text-center py-4"
                >
                  Waiting for pod request
                </motion.div>
              )}

              {currentPod && (
                <motion.div
                  key="pod"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="bg-harbor-surface/50 border border-harbor-border rounded p-2 space-y-1"
                >
                  <div className="text-[9px] text-harbor-muted">Pod Request:</div>
                  <div className="text-[10px] font-mono text-harbor-text">{currentPod.name}</div>
                  <div className="text-[9px] text-harbor-muted mt-1">Image:</div>
                  <div className="text-[10px] font-mono text-harbor-text break-all">{currentPod.image}</div>
                  <div className="text-[9px] text-harbor-muted mt-1">
                    Limits: {currentPod.hasLimits ? '✅' : '❌'}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className={`border-2 rounded-lg p-4 space-y-3 ${
              stage === 'mutating' ? 'border-[#EF4444] bg-[#EF4444]/5' : 'border-harbor-border bg-harbor-bg/50'
            }`}
          >
            <div className="text-center">
              <div className="text-2xl mb-2">🔧</div>
              <div className="text-[11px] font-semibold text-harbor-text">Mutating Webhook</div>
            </div>

            <AnimatePresence mode="wait">
              {stage === 'mutating' && mutatedPod && (
                <motion.div
                  key="mutating"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="space-y-2"
                >
                  <div className="bg-[#EF4444]/10 border border-[#EF4444]/30 rounded p-2">
                    <div className="text-[9px] text-[#EF4444] font-semibold mb-1">Applying defaults:</div>
                    <div className="text-[10px] text-harbor-text">+ cpu: 500m</div>
                    <div className="text-[10px] text-harbor-text">+ memory: 512Mi</div>
                  </div>
                  <div className="text-[9px] text-harbor-muted italic text-center">Modifying request</div>
                </motion.div>
              )}

              {stage !== 'mutating' && stage !== 'idle' && stage !== 'received' && (
                <motion.div
                  key="done"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-center py-4"
                >
                  <div className="text-2xl mb-1">✅</div>
                  <div className="text-[9px] text-green-500">Modified</div>
                </motion.div>
              )}

              {(stage === 'idle' || stage === 'received') && (
                <motion.div
                  key="idle"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-[9px] text-harbor-muted italic text-center py-4"
                >
                  Waiting to modify
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className={`border-2 rounded-lg p-4 space-y-3 ${
              stage === 'validating' ? 'border-[#EF4444] bg-[#EF4444]/5' : 'border-harbor-border bg-harbor-bg/50'
            }`}
          >
            <div className="text-center">
              <div className="text-2xl mb-2">🛃</div>
              <div className="text-[11px] font-semibold text-harbor-text">Validating Webhook</div>
            </div>

            <AnimatePresence mode="wait">
              {stage === 'validating' && mutatedPod && (
                <motion.div
                  key="validating"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="space-y-2"
                >
                  <div className="bg-[#EF4444]/10 border border-[#EF4444]/30 rounded p-2">
                    <div className="text-[9px] text-[#EF4444] font-semibold mb-1">Checking policies:</div>
                    <div className="flex items-center justify-between text-[10px]">
                      <span className="text-harbor-text">Registry trusted?</span>
                      <span>{mutatedPod.isValidRegistry ? '✅' : '❌'}</span>
                    </div>
                    <div className="flex items-center justify-between text-[10px] mt-1">
                      <span className="text-harbor-text">Has limits?</span>
                      <span>{mutatedPod.hasLimits ? '✅' : '❌'}</span>
                    </div>
                  </div>
                  <div className="text-[9px] text-harbor-muted italic text-center">Validating request</div>
                </motion.div>
              )}

              {(stage === 'approved' || stage === 'rejected') && (
                <motion.div
                  key="result"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-center py-4"
                >
                  <div className="text-2xl mb-1">{stage === 'approved' ? '✅' : '❌'}</div>
                  <div className={`text-[9px] ${stage === 'approved' ? 'text-green-500' : 'text-red-500'}`}>
                    {stage === 'approved' ? 'Valid' : 'Invalid'}
                  </div>
                </motion.div>
              )}

              {(stage === 'idle' || stage === 'received' || stage === 'mutating') && (
                <motion.div
                  key="idle"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-[9px] text-harbor-muted italic text-center py-4"
                >
                  Waiting to validate
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className={`border-2 rounded-lg p-4 space-y-3 ${
              stage === 'approved' || stage === 'rejected'
                ? stage === 'approved'
                  ? 'border-green-500 bg-green-500/5'
                  : 'border-red-500 bg-red-500/5'
                : 'border-harbor-border bg-harbor-bg/50'
            }`}
          >
            <div className="text-center">
              <div className="text-2xl mb-2">{stage === 'approved' ? '✅' : stage === 'rejected' ? '❌' : '🏁'}</div>
              <div className="text-[11px] font-semibold text-harbor-text">Result</div>
            </div>

            <AnimatePresence mode="wait">
              {stage === 'approved' && (
                <motion.div
                  key="approved"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="bg-green-500/10 border border-green-500/30 rounded p-3 text-center"
                >
                  <div className="text-[11px] font-semibold text-green-500">POD CREATED</div>
                  <div className="text-[9px] text-harbor-muted mt-1">Request admitted to cluster</div>
                </motion.div>
              )}

              {stage === 'rejected' && (
                <motion.div
                  key="rejected"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="bg-red-500/10 border border-red-500/30 rounded p-3 text-center"
                >
                  <div className="text-[11px] font-semibold text-red-500">REQUEST DENIED</div>
                  <div className="text-[9px] text-harbor-muted mt-1">Policy violation detected</div>
                </motion.div>
              )}

              {stage !== 'approved' && stage !== 'rejected' && (
                <motion.div
                  key="waiting"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-[9px] text-harbor-muted italic text-center py-4"
                >
                  Awaiting final decision
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>

        {stage !== 'idle' && stage !== 'approved' && stage !== 'rejected' && (
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            className="absolute top-1/2 left-0 right-0 h-0.5 bg-[#EF4444]/30 -z-10"
            style={{ transformOrigin: 'left' }}
          />
        )}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-[#EF4444]/5 border border-[#EF4444]/20 rounded-lg p-3"
      >
        <div className="text-[10px] text-harbor-muted">
          <strong className="text-[#EF4444]">Admission Pipeline:</strong> Every resource passes through mutating webhooks (which can modify requests) then validating webhooks (which approve or reject). This enables custom policies without modifying Kubernetes code.
        </div>
      </motion.div>
    </div>
  );
}
