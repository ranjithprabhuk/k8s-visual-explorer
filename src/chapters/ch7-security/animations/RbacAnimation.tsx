import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface Permission {
  verb: string;
  resource: string;
}

interface Role {
  name: string;
  permissions: Permission[];
}

interface TestResult {
  action: string;
  resource: string;
  allowed: boolean;
}

export function RbacAnimation() {
  const [role] = useState<Role>({
    name: 'pod-reader',
    permissions: [
      { verb: 'get', resource: 'pods' },
      { verb: 'list', resource: 'pods' },
      { verb: 'watch', resource: 'pods' },
    ],
  });
  const [hasBinding, setHasBinding] = useState(false);
  const [testResult, setTestResult] = useState<TestResult | null>(null);
  const [isChecking, setIsChecking] = useState(false);

  const createBinding = () => {
    setHasBinding(true);
    setTestResult(null);
  };

  const testAccess = (verb: string, resource: string) => {
    setIsChecking(true);
    setTestResult(null);

    setTimeout(() => {
      const allowed =
        hasBinding &&
        role.permissions.some((p) => p.verb === verb && p.resource === resource);

      setTestResult({
        action: verb,
        resource,
        allowed,
      });
      setIsChecking(false);
    }, 800);
  };

  const reset = () => {
    setHasBinding(false);
    setTestResult(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex gap-2 mb-4">
        <button
          onClick={createBinding}
          disabled={hasBinding}
          className="text-[10px] px-3 py-1 rounded-full bg-harbor-border/50 text-harbor-muted hover:bg-harbor-border transition-colors disabled:opacity-40"
        >
          Create RoleBinding
        </button>
        <button
          onClick={() => testAccess('get', 'pods')}
          disabled={!hasBinding || isChecking}
          className="text-[10px] px-3 py-1 rounded-full bg-harbor-border/50 text-harbor-muted hover:bg-harbor-border transition-colors disabled:opacity-40"
        >
          Test: Get Pods
        </button>
        <button
          onClick={() => testAccess('delete', 'pods')}
          disabled={!hasBinding || isChecking}
          className="text-[10px] px-3 py-1 rounded-full bg-harbor-border/50 text-harbor-muted hover:bg-harbor-border transition-colors disabled:opacity-40"
        >
          Test: Delete Pods
        </button>
        <button
          onClick={() => testAccess('list', 'secrets')}
          disabled={!hasBinding || isChecking}
          className="text-[10px] px-3 py-1 rounded-full bg-harbor-border/50 text-harbor-muted hover:bg-harbor-border transition-colors disabled:opacity-40"
        >
          Test: List Secrets
        </button>
        <button
          onClick={reset}
          disabled={!hasBinding}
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
            <span className="text-2xl">👤</span>
            <h3 className="font-semibold text-harbor-text">User / ServiceAccount</h3>
          </div>

          <div className="bg-harbor-bg/50 border border-harbor-border rounded-lg p-4 text-center">
            <div className="text-[10px] font-mono text-harbor-muted mb-2">my-app</div>
            <div className="w-16 h-16 mx-auto bg-harbor-surface/50 border-2 border-harbor-border rounded-full flex items-center justify-center text-2xl">
              👤
            </div>

            <AnimatePresence>
              {hasBinding && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  className="mt-3"
                >
                  <div className="bg-[#EF4444]/10 border border-[#EF4444]/30 rounded-lg p-2">
                    <div className="text-xl mb-1">🎫</div>
                    <div className="text-[9px] font-semibold text-[#EF4444]">Badge Granted</div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="text-[9px] text-harbor-muted italic text-center">
            {hasBinding ? 'Has access badge' : 'No badge yet'}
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
            <h3 className="font-semibold text-harbor-text">Role</h3>
          </div>

          <div className="bg-harbor-bg/50 border border-harbor-border rounded-lg p-4 space-y-2">
            <div className="text-[10px] font-mono text-harbor-muted mb-2">{role.name}</div>

            <div className="space-y-1.5">
              <div className="text-[9px] text-[#EF4444] font-semibold">Permissions:</div>
              {role.permissions.map((perm, idx) => (
                <div
                  key={idx}
                  className="bg-[#EF4444]/10 border border-[#EF4444]/30 rounded p-2"
                >
                  <div className="text-[10px] font-mono text-harbor-text">
                    <span className="text-[#EF4444]">{perm.verb}</span> {perm.resource}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="text-[9px] text-harbor-muted italic text-center">
            Permission set defining allowed actions
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-3"
        >
          <div className="flex items-center gap-2 mb-3">
            <span className="text-2xl">🛡️</span>
            <h3 className="font-semibold text-harbor-text">Resource Guard</h3>
          </div>

          <div className="bg-harbor-bg/50 border border-harbor-border rounded-lg p-4">
            <AnimatePresence mode="wait">
              {!testResult && !isChecking && (
                <motion.div
                  key="idle"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-center py-6"
                >
                  <div className="text-3xl mb-2">🛡️</div>
                  <div className="text-[10px] text-harbor-muted italic">
                    {hasBinding ? 'Test an action' : 'Create binding first'}
                  </div>
                </motion.div>
              )}

              {isChecking && (
                <motion.div
                  key="checking"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-center py-6"
                >
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                    className="text-3xl mb-2"
                  >
                    🔍
                  </motion.div>
                  <div className="text-[10px] text-harbor-muted italic">Checking badge...</div>
                </motion.div>
              )}

              {testResult && !isChecking && (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="space-y-3"
                >
                  <div className="text-center">
                    <div className="text-3xl mb-2">{testResult.allowed ? '✅' : '❌'}</div>
                    <div
                      className={`text-[11px] font-semibold ${testResult.allowed ? 'text-green-500' : 'text-red-500'}`}
                    >
                      {testResult.allowed ? 'ACCESS GRANTED' : 'ACCESS DENIED'}
                    </div>
                  </div>

                  <div className="bg-harbor-surface/50 border border-harbor-border rounded p-2 space-y-1">
                    <div className="text-[9px] text-harbor-muted">Requested:</div>
                    <div className="text-[10px] font-mono text-harbor-text">
                      {testResult.action} {testResult.resource}
                    </div>
                  </div>

                  {!testResult.allowed && (
                    <div className="text-[9px] text-red-500 italic text-center">
                      Permission not in badge
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="text-[9px] text-harbor-muted italic text-center">
            Checks badges before allowing access
          </div>
        </motion.div>
      </div>

      {hasBinding && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-[#EF4444]/5 border border-[#EF4444]/20 rounded-lg p-3"
        >
          <div className="text-[10px] text-harbor-muted">
            <strong className="text-[#EF4444]">RoleBinding Active:</strong> User "my-app" is bound to Role "pod-reader" with get/list/watch permissions on pods. Test different actions to see the badge system in action.
          </div>
        </motion.div>
      )}
    </div>
  );
}
