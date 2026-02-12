import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface Quota {
  pods: { limit: number; used: number };
  cpu: { limit: number; used: number };
  memory: { limit: number; used: number };
}

interface DeploymentAttempt {
  pods: number;
  cpu: number;
  memory: number;
}

export function ResourceQuotaAnimation() {
  const [quota, setQuota] = useState<Quota>({
    pods: { limit: 10, used: 0 },
    cpu: { limit: 4, used: 0 },
    memory: { limit: 8, used: 0 },
  });
  const [attemptResult, setAttemptResult] = useState<{ success: boolean; message: string } | null>(null);

  const deployPods = (deployment: DeploymentAttempt) => {
    const newPods = quota.pods.used + deployment.pods;
    const newCpu = quota.cpu.used + deployment.cpu;
    const newMemory = quota.memory.used + deployment.memory;

    if (newPods > quota.pods.limit) {
      setAttemptResult({
        success: false,
        message: `Pod quota exceeded: ${newPods}/${quota.pods.limit}`,
      });
      return;
    }

    if (newCpu > quota.cpu.limit) {
      setAttemptResult({
        success: false,
        message: `CPU quota exceeded: ${newCpu}/${quota.cpu.limit} cores`,
      });
      return;
    }

    if (newMemory > quota.memory.limit) {
      setAttemptResult({
        success: false,
        message: `Memory quota exceeded: ${newMemory}/${quota.memory.limit}Gi`,
      });
      return;
    }

    setQuota({
      pods: { limit: quota.pods.limit, used: newPods },
      cpu: { limit: quota.cpu.limit, used: newCpu },
      memory: { limit: quota.memory.limit, used: newMemory },
    });

    setAttemptResult({
      success: true,
      message: `Deployed ${deployment.pods} pod(s) successfully`,
    });

    setTimeout(() => {
      setAttemptResult(null);
    }, 2000);
  };

  const reset = () => {
    setQuota({
      pods: { limit: 10, used: 0 },
      cpu: { limit: 4, used: 0 },
      memory: { limit: 8, used: 0 },
    });
    setAttemptResult(null);
  };

  const getPercentage = (used: number, limit: number) => (used / limit) * 100;

  return (
    <div className="space-y-6">
      <div className="flex gap-2 mb-4">
        <button
          onClick={() => deployPods({ pods: 2, cpu: 0.5, memory: 1 })}
          disabled={attemptResult !== null}
          className="text-[10px] px-3 py-1 rounded-full bg-harbor-border/50 text-harbor-muted hover:bg-harbor-border transition-colors disabled:opacity-40"
        >
          Deploy Small (2 pods, 0.5 CPU, 1Gi)
        </button>
        <button
          onClick={() => deployPods({ pods: 3, cpu: 1, memory: 2 })}
          disabled={attemptResult !== null}
          className="text-[10px] px-3 py-1 rounded-full bg-harbor-border/50 text-harbor-muted hover:bg-harbor-border transition-colors disabled:opacity-40"
        >
          Deploy Medium (3 pods, 1 CPU, 2Gi)
        </button>
        <button
          onClick={() => deployPods({ pods: 5, cpu: 2, memory: 4 })}
          disabled={attemptResult !== null}
          className="text-[10px] px-3 py-1 rounded-full bg-harbor-border/50 text-harbor-muted hover:bg-harbor-border transition-colors disabled:opacity-40"
        >
          Deploy Large (5 pods, 2 CPU, 4Gi)
        </button>
        <button
          onClick={reset}
          className="text-[10px] px-3 py-1 rounded-full bg-harbor-border/50 text-harbor-muted hover:bg-harbor-border transition-colors disabled:opacity-40"
        >
          Reset
        </button>
      </div>

      <div className="grid grid-cols-2 gap-8">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-4"
        >
          <div className="flex items-center gap-2 mb-3">
            <span className="text-2xl">💰</span>
            <h3 className="font-semibold text-harbor-text">ResourceQuota (District Budget)</h3>
          </div>

          <div className="bg-harbor-bg/50 border border-harbor-border rounded-lg p-4 space-y-4">
            <div className="text-[10px] font-mono text-harbor-muted mb-3">namespace: team-alpha</div>

            <div className="space-y-3">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <div className="text-[10px] font-semibold text-harbor-text">Pods</div>
                  <div className="text-[10px] font-mono text-harbor-muted">
                    {quota.pods.used} / {quota.pods.limit}
                  </div>
                </div>
                <div className="h-3 bg-harbor-surface/50 border border-harbor-border rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${getPercentage(quota.pods.used, quota.pods.limit)}%` }}
                    transition={{ duration: 0.5 }}
                    className={`h-full ${
                      getPercentage(quota.pods.used, quota.pods.limit) >= 90
                        ? 'bg-red-500'
                        : getPercentage(quota.pods.used, quota.pods.limit) >= 70
                          ? 'bg-yellow-500'
                          : 'bg-[#EF4444]'
                    }`}
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <div className="text-[10px] font-semibold text-harbor-text">CPU</div>
                  <div className="text-[10px] font-mono text-harbor-muted">
                    {quota.cpu.used} / {quota.cpu.limit} cores
                  </div>
                </div>
                <div className="h-3 bg-harbor-surface/50 border border-harbor-border rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${getPercentage(quota.cpu.used, quota.cpu.limit)}%` }}
                    transition={{ duration: 0.5 }}
                    className={`h-full ${
                      getPercentage(quota.cpu.used, quota.cpu.limit) >= 90
                        ? 'bg-red-500'
                        : getPercentage(quota.cpu.used, quota.cpu.limit) >= 70
                          ? 'bg-yellow-500'
                          : 'bg-[#EF4444]'
                    }`}
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <div className="text-[10px] font-semibold text-harbor-text">Memory</div>
                  <div className="text-[10px] font-mono text-harbor-muted">
                    {quota.memory.used} / {quota.memory.limit}Gi
                  </div>
                </div>
                <div className="h-3 bg-harbor-surface/50 border border-harbor-border rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${getPercentage(quota.memory.used, quota.memory.limit)}%` }}
                    transition={{ duration: 0.5 }}
                    className={`h-full ${
                      getPercentage(quota.memory.used, quota.memory.limit) >= 90
                        ? 'bg-red-500'
                        : getPercentage(quota.memory.used, quota.memory.limit) >= 70
                          ? 'bg-yellow-500'
                          : 'bg-[#EF4444]'
                    }`}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="text-[9px] text-harbor-muted italic">
            Tracks resource consumption against limits
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-4"
        >
          <div className="flex items-center gap-2 mb-3">
            <span className="text-2xl">📦</span>
            <h3 className="font-semibold text-harbor-text">Namespace Activity</h3>
          </div>

          <div className="bg-harbor-bg/50 border border-harbor-border rounded-lg p-4 min-h-[200px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              {!attemptResult && (
                <motion.div
                  key="idle"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-center"
                >
                  <div className="text-3xl mb-2">📦</div>
                  <div className="text-[10px] text-harbor-muted italic">
                    Deploy pods to see quota enforcement
                  </div>
                  <div className="mt-3 text-[9px] text-harbor-muted">
                    Current usage:
                    <br />
                    {quota.pods.used} pods, {quota.cpu.used} CPU, {quota.memory.used}Gi memory
                  </div>
                </motion.div>
              )}

              {attemptResult && (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className={`text-center p-4 rounded-lg border-2 ${
                    attemptResult.success
                      ? 'border-green-500 bg-green-500/5'
                      : 'border-red-500 bg-red-500/5'
                  }`}
                >
                  <div className="text-3xl mb-2">{attemptResult.success ? '✅' : '❌'}</div>
                  <div
                    className={`text-[11px] font-semibold ${
                      attemptResult.success ? 'text-green-500' : 'text-red-500'
                    }`}
                  >
                    {attemptResult.success ? 'SUCCESS' : 'REJECTED'}
                  </div>
                  <div className="text-[10px] text-harbor-muted mt-2">{attemptResult.message}</div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="bg-harbor-surface/50 border border-harbor-border rounded-lg p-3">
            <div className="text-[9px] text-harbor-muted mb-2">Available Capacity:</div>
            <div className="space-y-1">
              <div className="flex items-center justify-between text-[10px]">
                <span className="text-harbor-text">Pods:</span>
                <span className="font-mono text-harbor-muted">{quota.pods.limit - quota.pods.used} remaining</span>
              </div>
              <div className="flex items-center justify-between text-[10px]">
                <span className="text-harbor-text">CPU:</span>
                <span className="font-mono text-harbor-muted">{quota.cpu.limit - quota.cpu.used} cores</span>
              </div>
              <div className="flex items-center justify-between text-[10px]">
                <span className="text-harbor-text">Memory:</span>
                <span className="font-mono text-harbor-muted">{quota.memory.limit - quota.memory.used}Gi</span>
              </div>
            </div>
          </div>

          <div className="text-[9px] text-harbor-muted italic">
            Quota prevents resource over-allocation
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-[#EF4444]/5 border border-[#EF4444]/20 rounded-lg p-3"
      >
        <div className="text-[10px] text-harbor-muted">
          <strong className="text-[#EF4444]">Resource Quota Active:</strong> Namespace "team-alpha" has limits on total resource consumption. When quotas are present, pods must specify resource requests. Try deploying different sizes to see enforcement in action.
        </div>
      </motion.div>
    </div>
  );
}
