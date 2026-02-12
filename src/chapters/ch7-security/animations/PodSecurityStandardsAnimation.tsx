import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

type Tier = 'privileged' | 'baseline' | 'restricted';

interface SecurityCheck {
  name: string;
  privileged: boolean;
  baseline: boolean;
  restricted: boolean;
}

const securityChecks: SecurityCheck[] = [
  { name: 'Run as root', privileged: true, baseline: true, restricted: false },
  { name: 'Privileged containers', privileged: true, baseline: false, restricted: false },
  { name: 'Host namespaces', privileged: true, baseline: false, restricted: false },
  { name: 'Host ports', privileged: true, baseline: false, restricted: false },
  { name: 'All capabilities', privileged: true, baseline: false, restricted: false },
  { name: 'Privilege escalation', privileged: true, baseline: false, restricted: false },
  { name: 'Non-root required', privileged: false, baseline: false, restricted: true },
  { name: 'Seccomp profile', privileged: false, baseline: false, restricted: true },
  { name: 'Drop all capabilities', privileged: false, baseline: false, restricted: true },
];

export function PodSecurityStandardsAnimation() {
  const [selectedTier, setSelectedTier] = useState<Tier>('baseline');
  const [testingPod, setTestingPod] = useState<string | null>(null);

  const testPod = (podType: string) => {
    setTestingPod(podType);
    setTimeout(() => {
      setTestingPod(null);
    }, 2000);
  };

  const getPodResult = (podType: string): boolean => {
    if (podType === 'privileged-pod') {
      return selectedTier === 'privileged';
    } else if (podType === 'baseline-pod') {
      return selectedTier === 'privileged' || selectedTier === 'baseline';
    } else {
      return true;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex gap-2 mb-4">
        <button
          onClick={() => setSelectedTier('privileged')}
          disabled={selectedTier === 'privileged'}
          className="text-[10px] px-3 py-1 rounded-full bg-harbor-border/50 text-harbor-muted hover:bg-harbor-border transition-colors disabled:opacity-40"
        >
          Privileged Zone
        </button>
        <button
          onClick={() => setSelectedTier('baseline')}
          disabled={selectedTier === 'baseline'}
          className="text-[10px] px-3 py-1 rounded-full bg-harbor-border/50 text-harbor-muted hover:bg-harbor-border transition-colors disabled:opacity-40"
        >
          Baseline Zone
        </button>
        <button
          onClick={() => setSelectedTier('restricted')}
          disabled={selectedTier === 'restricted'}
          className="text-[10px] px-3 py-1 rounded-full bg-harbor-border/50 text-harbor-muted hover:bg-harbor-border transition-colors disabled:opacity-40"
        >
          Restricted Zone
        </button>
        <div className="flex-1" />
        <button
          onClick={() => testPod('privileged-pod')}
          disabled={testingPod !== null}
          className="text-[10px] px-3 py-1 rounded-full bg-harbor-border/50 text-harbor-muted hover:bg-harbor-border transition-colors disabled:opacity-40"
        >
          Test Privileged Pod
        </button>
        <button
          onClick={() => testPod('baseline-pod')}
          disabled={testingPod !== null}
          className="text-[10px] px-3 py-1 rounded-full bg-harbor-border/50 text-harbor-muted hover:bg-harbor-border transition-colors disabled:opacity-40"
        >
          Test Baseline Pod
        </button>
        <button
          onClick={() => testPod('restricted-pod')}
          disabled={testingPod !== null}
          className="text-[10px] px-3 py-1 rounded-full bg-harbor-border/50 text-harbor-muted hover:bg-harbor-border transition-colors disabled:opacity-40"
        >
          Test Restricted Pod
        </button>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{
            opacity: 1,
            y: 0,
            scale: selectedTier === 'privileged' ? 1.05 : 1,
          }}
          className={`border-2 rounded-lg p-4 space-y-3 ${
            selectedTier === 'privileged'
              ? 'border-[#EF4444] bg-[#EF4444]/5'
              : 'border-harbor-border bg-harbor-bg/50'
          }`}
        >
          <div className="text-center">
            <div className="text-2xl mb-2">🏗️</div>
            <div className="text-[11px] font-semibold text-harbor-text">Privileged</div>
            <div className="text-[9px] text-harbor-muted italic mt-1">Construction Zone</div>
          </div>

          <div className="space-y-1.5">
            {securityChecks.filter((c) => c.privileged).map((check, idx) => (
              <div key={idx} className="bg-harbor-surface/50 border border-harbor-border rounded p-1.5">
                <div className="flex items-center justify-between">
                  <div className="text-[9px] text-harbor-text">{check.name}</div>
                  <div className="text-[9px]">✅</div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-[9px] text-harbor-muted italic text-center">
            No restrictions
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{
            opacity: 1,
            y: 0,
            scale: selectedTier === 'baseline' ? 1.05 : 1,
          }}
          transition={{ delay: 0.1 }}
          className={`border-2 rounded-lg p-4 space-y-3 ${
            selectedTier === 'baseline'
              ? 'border-[#EF4444] bg-[#EF4444]/5'
              : 'border-harbor-border bg-harbor-bg/50'
          }`}
        >
          <div className="text-center">
            <div className="text-2xl mb-2">🏢</div>
            <div className="text-[11px] font-semibold text-harbor-text">Baseline</div>
            <div className="text-[9px] text-harbor-muted italic mt-1">Standard Work Area</div>
          </div>

          <div className="space-y-1.5">
            {securityChecks.map((check, idx) => (
              <div
                key={idx}
                className={`border rounded p-1.5 ${
                  check.baseline
                    ? 'bg-green-500/10 border-green-500/30'
                    : 'bg-red-500/10 border-red-500/30'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="text-[9px] text-harbor-text">{check.name}</div>
                  <div className="text-[9px]">{check.baseline ? '✅' : '❌'}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-[9px] text-harbor-muted italic text-center">
            Prevents known escalations
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{
            opacity: 1,
            y: 0,
            scale: selectedTier === 'restricted' ? 1.05 : 1,
          }}
          transition={{ delay: 0.2 }}
          className={`border-2 rounded-lg p-4 space-y-3 ${
            selectedTier === 'restricted'
              ? 'border-[#EF4444] bg-[#EF4444]/5'
              : 'border-harbor-border bg-harbor-bg/50'
          }`}
        >
          <div className="text-center">
            <div className="text-2xl mb-2">🧪</div>
            <div className="text-[11px] font-semibold text-harbor-text">Restricted</div>
            <div className="text-[9px] text-harbor-muted italic mt-1">Clean Room</div>
          </div>

          <div className="space-y-1.5">
            {securityChecks.map((check, idx) => (
              <div
                key={idx}
                className={`border rounded p-1.5 ${
                  check.restricted
                    ? 'bg-green-500/10 border-green-500/30'
                    : 'bg-red-500/10 border-red-500/30'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="text-[9px] text-harbor-text">{check.name}</div>
                  <div className="text-[9px]">{check.restricted ? '✅' : '❌'}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-[9px] text-harbor-muted italic text-center">
            Maximum hardening
          </div>
        </motion.div>
      </div>

      <AnimatePresence>
        {testingPod && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className={`border-2 rounded-lg p-4 ${
              getPodResult(testingPod)
                ? 'border-green-500 bg-green-500/5'
                : 'border-red-500 bg-red-500/5'
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="text-2xl">{getPodResult(testingPod) ? '✅' : '❌'}</div>
                <div>
                  <div
                    className={`text-[11px] font-semibold ${
                      getPodResult(testingPod) ? 'text-green-500' : 'text-red-500'
                    }`}
                  >
                    {getPodResult(testingPod) ? 'ADMITTED' : 'REJECTED'}
                  </div>
                  <div className="text-[9px] text-harbor-muted mt-0.5">
                    Testing: {testingPod.replace('-', ' ')} in {selectedTier} zone
                  </div>
                </div>
              </div>
              {!getPodResult(testingPod) && (
                <div className="text-[9px] text-red-500 italic text-right">
                  Security requirements not met
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-[#EF4444]/5 border border-[#EF4444]/20 rounded-lg p-3"
      >
        <div className="text-[10px] text-harbor-muted">
          <strong className="text-[#EF4444]">Current Zone: {selectedTier.charAt(0).toUpperCase() + selectedTier.slice(1)}</strong>
          {' - '}
          {selectedTier === 'privileged' &&
            'No restrictions. Use for system components like CNI plugins and storage drivers.'}
          {selectedTier === 'baseline' &&
            'Prevents known privilege escalations while maintaining compatibility. Good for most applications.'}
          {selectedTier === 'restricted' &&
            'Maximum pod hardening. Requires non-root users, dropped capabilities, and seccomp profiles.'}
        </div>
      </motion.div>
    </div>
  );
}
