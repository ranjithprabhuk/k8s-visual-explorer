import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface Container {
  name: string;
  cpu?: string;
  memory?: string;
}

interface TestResult {
  container: Container;
  action: 'applied-defaults' | 'rejected' | 'accepted';
  reason?: string;
  finalCpu?: string;
  finalMemory?: string;
}

export function LimitRangeAnimation() {
  const [testResult, setTestResult] = useState<TestResult | null>(null);

  const limits = {
    cpu: { min: '100m', max: '2', default: '500m' },
    memory: { min: '128Mi', max: '4Gi', default: '512Mi' },
  };

  const testContainer = (container: Container) => {
    let result: TestResult;

    if (!container.cpu || !container.memory) {
      result = {
        container,
        action: 'applied-defaults',
        finalCpu: container.cpu || limits.cpu.default,
        finalMemory: container.memory || limits.memory.default,
      };
    } else {
      const cpuValue = parseCpu(container.cpu);
      const memoryValue = parseMemory(container.memory);

      const cpuMin = parseCpu(limits.cpu.min);
      const cpuMax = parseCpu(limits.cpu.max);
      const memoryMin = parseMemory(limits.memory.min);
      const memoryMax = parseMemory(limits.memory.max);

      if (cpuValue > cpuMax) {
        result = {
          container,
          action: 'rejected',
          reason: `CPU ${container.cpu} exceeds max ${limits.cpu.max}`,
        };
      } else if (cpuValue < cpuMin) {
        result = {
          container,
          action: 'rejected',
          reason: `CPU ${container.cpu} below min ${limits.cpu.min}`,
        };
      } else if (memoryValue > memoryMax) {
        result = {
          container,
          action: 'rejected',
          reason: `Memory ${container.memory} exceeds max ${limits.memory.max}`,
        };
      } else if (memoryValue < memoryMin) {
        result = {
          container,
          action: 'rejected',
          reason: `Memory ${container.memory} below min ${limits.memory.min}`,
        };
      } else {
        result = {
          container,
          action: 'accepted',
          finalCpu: container.cpu,
          finalMemory: container.memory,
        };
      }
    }

    setTestResult(result);
    setTimeout(() => {
      setTestResult(null);
    }, 3000);
  };

  const parseCpu = (cpu: string): number => {
    if (cpu.endsWith('m')) {
      return parseInt(cpu) / 1000;
    }
    return parseFloat(cpu);
  };

  const parseMemory = (memory: string): number => {
    if (memory.endsWith('Mi')) {
      return parseInt(memory);
    } else if (memory.endsWith('Gi')) {
      return parseInt(memory) * 1024;
    }
    return parseInt(memory);
  };

  return (
    <div className="space-y-6">
      <div className="flex gap-2 mb-4">
        <button
          onClick={() => testContainer({ name: 'test-pod', cpu: undefined, memory: undefined })}
          disabled={testResult !== null}
          className="text-[10px] px-3 py-1 rounded-full bg-harbor-border/50 text-harbor-muted hover:bg-harbor-border transition-colors disabled:opacity-40"
        >
          Test: No Limits
        </button>
        <button
          onClick={() => testContainer({ name: 'test-pod', cpu: '200m', memory: '256Mi' })}
          disabled={testResult !== null}
          className="text-[10px] px-3 py-1 rounded-full bg-harbor-border/50 text-harbor-muted hover:bg-harbor-border transition-colors disabled:opacity-40"
        >
          Test: Valid (200m, 256Mi)
        </button>
        <button
          onClick={() => testContainer({ name: 'test-pod', cpu: '3', memory: '2Gi' })}
          disabled={testResult !== null}
          className="text-[10px] px-3 py-1 rounded-full bg-harbor-border/50 text-harbor-muted hover:bg-harbor-border transition-colors disabled:opacity-40"
        >
          Test: Too Large (3 CPU)
        </button>
        <button
          onClick={() => testContainer({ name: 'test-pod', cpu: '50m', memory: '64Mi' })}
          disabled={testResult !== null}
          className="text-[10px] px-3 py-1 rounded-full bg-harbor-border/50 text-harbor-muted hover:bg-harbor-border transition-colors disabled:opacity-40"
        >
          Test: Too Small (50m, 64Mi)
        </button>
      </div>

      <div className="grid grid-cols-2 gap-8">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-4"
        >
          <div className="flex items-center gap-2 mb-3">
            <span className="text-2xl">⚖️</span>
            <h3 className="font-semibold text-harbor-text">LimitRange (Weight Station)</h3>
          </div>

          <div className="bg-harbor-bg/50 border border-harbor-border rounded-lg p-4 space-y-4">
            <div className="text-[10px] font-mono text-harbor-muted mb-3">namespace: default</div>

            <div className="space-y-3">
              <div className="bg-[#EF4444]/10 border border-[#EF4444]/30 rounded p-3">
                <div className="text-[9px] text-[#EF4444] font-semibold mb-2">CPU Limits:</div>
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-[10px]">
                    <span className="text-harbor-muted">Min:</span>
                    <span className="font-mono text-harbor-text">{limits.cpu.min}</span>
                  </div>
                  <div className="flex items-center justify-between text-[10px]">
                    <span className="text-harbor-muted">Max:</span>
                    <span className="font-mono text-harbor-text">{limits.cpu.max}</span>
                  </div>
                  <div className="flex items-center justify-between text-[10px]">
                    <span className="text-harbor-muted">Default:</span>
                    <span className="font-mono text-harbor-text">{limits.cpu.default}</span>
                  </div>
                </div>
              </div>

              <div className="bg-[#EF4444]/10 border border-[#EF4444]/30 rounded p-3">
                <div className="text-[9px] text-[#EF4444] font-semibold mb-2">Memory Limits:</div>
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-[10px]">
                    <span className="text-harbor-muted">Min:</span>
                    <span className="font-mono text-harbor-text">{limits.memory.min}</span>
                  </div>
                  <div className="flex items-center justify-between text-[10px]">
                    <span className="text-harbor-muted">Max:</span>
                    <span className="font-mono text-harbor-text">{limits.memory.max}</span>
                  </div>
                  <div className="flex items-center justify-between text-[10px]">
                    <span className="text-harbor-muted">Default:</span>
                    <span className="font-mono text-harbor-text">{limits.memory.default}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="text-[9px] text-harbor-muted italic">
            Enforces min/max and sets defaults
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-4"
        >
          <div className="flex items-center gap-2 mb-3">
            <span className="text-2xl">📦</span>
            <h3 className="font-semibold text-harbor-text">Container Check</h3>
          </div>

          <div className="bg-harbor-bg/50 border border-harbor-border rounded-lg p-4 min-h-[280px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              {!testResult && (
                <motion.div
                  key="idle"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-center"
                >
                  <div className="text-3xl mb-2">⚖️</div>
                  <div className="text-[10px] text-harbor-muted italic">
                    Test a container to see limits enforcement
                  </div>
                </motion.div>
              )}

              {testResult && (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="w-full space-y-3"
                >
                  <div
                    className={`border-2 rounded-lg p-4 ${
                      testResult.action === 'rejected'
                        ? 'border-red-500 bg-red-500/5'
                        : testResult.action === 'applied-defaults'
                          ? 'border-yellow-500 bg-yellow-500/5'
                          : 'border-green-500 bg-green-500/5'
                    }`}
                  >
                    <div className="text-center mb-3">
                      <div className="text-3xl mb-2">
                        {testResult.action === 'rejected'
                          ? '❌'
                          : testResult.action === 'applied-defaults'
                            ? '🔧'
                            : '✅'}
                      </div>
                      <div
                        className={`text-[11px] font-semibold ${
                          testResult.action === 'rejected'
                            ? 'text-red-500'
                            : testResult.action === 'applied-defaults'
                              ? 'text-yellow-500'
                              : 'text-green-500'
                        }`}
                      >
                        {testResult.action === 'rejected'
                          ? 'REJECTED'
                          : testResult.action === 'applied-defaults'
                            ? 'DEFAULTS APPLIED'
                            : 'ACCEPTED'}
                      </div>
                    </div>

                    <div className="bg-harbor-surface/50 border border-harbor-border rounded p-2 space-y-1.5">
                      <div className="text-[9px] text-harbor-muted">Container: {testResult.container.name}</div>

                      {testResult.action === 'rejected' && (
                        <div className="text-[10px] text-red-500 mt-2">{testResult.reason}</div>
                      )}

                      {testResult.action === 'applied-defaults' && (
                        <div className="mt-2 space-y-1">
                          <div className="text-[9px] text-harbor-muted">Original:</div>
                          <div className="text-[10px] font-mono text-harbor-text">
                            CPU: {testResult.container.cpu || 'none'} → {testResult.finalCpu}
                          </div>
                          <div className="text-[10px] font-mono text-harbor-text">
                            Memory: {testResult.container.memory || 'none'} → {testResult.finalMemory}
                          </div>
                        </div>
                      )}

                      {testResult.action === 'accepted' && (
                        <div className="mt-2 space-y-1">
                          <div className="text-[9px] text-harbor-muted">Resources:</div>
                          <div className="text-[10px] font-mono text-harbor-text">CPU: {testResult.finalCpu}</div>
                          <div className="text-[10px] font-mono text-harbor-text">Memory: {testResult.finalMemory}</div>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="text-[9px] text-harbor-muted italic">
            {testResult
              ? testResult.action === 'rejected'
                ? 'Container violates constraints'
                : testResult.action === 'applied-defaults'
                  ? 'Missing limits set to defaults'
                  : 'Container meets all requirements'
              : 'Waiting for container to check'}
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-[#EF4444]/5 border border-[#EF4444]/20 rounded-lg p-3"
      >
        <div className="text-[10px] text-harbor-muted">
          <strong className="text-[#EF4444]">LimitRange Active:</strong> Individual containers must meet min/max constraints. Containers without limits get defaults applied automatically. This works alongside ResourceQuota to ensure proper resource management.
        </div>
      </motion.div>
    </div>
  );
}
