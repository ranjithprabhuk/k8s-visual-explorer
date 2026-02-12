import { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';

export function ApiGroupsAnimation() {
  const [step, setStep] = useState(0);
  const timerRef = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => {
    const timer = setTimeout(() => {
      setStep((s) => (s + 1) % 4);
    }, 2500);
    timerRef.current = timer;
    return () => clearTimeout(timerRef.current);
  }, [step]);

  const apiGroups = [
    {
      name: 'Core',
      path: '/api/v1',
      color: 'from-blue-500 to-blue-600',
      resources: ['Pod', 'Service', 'ConfigMap'],
      active: step === 0,
    },
    {
      name: 'Apps',
      path: '/apis/apps/v1',
      color: 'from-purple-500 to-purple-600',
      resources: ['Deployment', 'StatefulSet', 'DaemonSet'],
      active: step === 1,
    },
    {
      name: 'Batch',
      path: '/apis/batch/v1',
      color: 'from-green-500 to-green-600',
      resources: ['Job', 'CronJob'],
      active: step === 2,
    },
  ];

  return (
    <div className="relative w-full h-full flex items-center justify-center bg-gradient-to-br from-indigo-50 to-blue-50 p-8">
      <div className="relative">
        {/* City layout with API groups as departments */}
        <div className="grid grid-cols-3 gap-6">
          {apiGroups.map((group) => (
            <motion.div
              key={group.name}
              className={`bg-gradient-to-br ${group.color} text-white rounded-xl shadow-xl p-5 transform transition-transform`}
              animate={{
                scale: group.active ? 1.05 : 1,
                y: group.active ? -5 : 0,
              }}
              transition={{ duration: 0.3 }}
            >
              <div className="text-center mb-3">
                <div className="text-3xl mb-2">📦</div>
                <div className="font-bold text-lg">{group.name}</div>
                <div className="text-xs opacity-80 mt-1 font-mono">{group.path}</div>
              </div>

              <div className="bg-white/20 rounded-lg p-3 space-y-1">
                {group.resources.map((resource) => (
                  <motion.div
                    key={resource}
                    className="bg-white/30 rounded px-2 py-1 text-xs font-semibold"
                    animate={{
                      backgroundColor: group.active ? 'rgba(255,255,255,0.5)' : 'rgba(255,255,255,0.3)',
                    }}
                  >
                    {resource}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Version evolution visualization */}
        {step === 3 && (
          <motion.div
            className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-full mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: -20 }}
            transition={{ duration: 0.5 }}
          >
            <div className="bg-white rounded-xl shadow-2xl p-5 border-2 border-indigo-300 w-96">
              <div className="text-center mb-3">
                <div className="font-bold text-gray-800">API Version Evolution</div>
                <div className="text-xs text-gray-500 mt-1">example.com/Database</div>
              </div>

              <div className="flex items-center justify-center gap-2">
                {[
                  { version: 'v1alpha1', color: 'bg-yellow-100 text-yellow-700', label: 'Experimental' },
                  { version: 'v1beta1', color: 'bg-orange-100 text-orange-700', label: 'Pre-release' },
                  { version: 'v1', color: 'bg-green-100 text-green-700', label: 'Stable' },
                ].map((v, idx) => (
                  <motion.div
                    key={v.version}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: idx * 0.2 }}
                  >
                    <div className={`${v.color} rounded-lg px-3 py-2 text-center`}>
                      <div className="font-bold text-xs">{v.version}</div>
                      <div className="text-[10px] mt-1">{v.label}</div>
                    </div>
                    {idx < 2 && (
                      <motion.div
                        className="text-gray-400 text-xl mx-1 inline-block"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: idx * 0.2 + 0.1 }}
                      >
                        →
                      </motion.div>
                    )}
                  </motion.div>
                ))}
              </div>

              <div className="mt-3 bg-indigo-50 rounded p-2 text-xs text-indigo-700">
                <div className="font-semibold mb-1">Multiple versions coexist:</div>
                <div className="space-y-0.5 text-[10px]">
                  <div>• v1: storage version (stable)</div>
                  <div>• v1beta1: still served (compatibility)</div>
                  <div>• Automatic conversion between versions</div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>

      {/* Custom API group example */}
      <motion.div
        className="absolute bottom-8 right-8 bg-indigo-600 text-white rounded-lg shadow-xl p-4 w-64"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: step >= 2 ? 1 : 0.3, x: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="text-center mb-2">
          <div className="text-2xl mb-1">🏗️</div>
          <div className="font-bold">Custom API Group</div>
        </div>
        <div className="bg-white/20 rounded p-2 text-xs">
          <div className="font-mono">/apis/example.com/v1</div>
          <div className="mt-2 space-y-1">
            <div className="bg-white/20 rounded px-2 py-1">Database</div>
            <div className="bg-white/20 rounded px-2 py-1">Backup</div>
          </div>
        </div>
      </motion.div>

      {/* Info panel */}
      <div className="absolute top-6 left-6 bg-white/90 rounded-lg shadow-lg p-3 max-w-xs text-xs">
        <div className="font-semibold text-gray-700 mb-2">API Organization:</div>
        <div className="space-y-1 text-gray-600">
          <div>• Core group: /api/v1 (no group name)</div>
          <div>• Named groups: /apis/group/version</div>
          <div>• Prevents naming conflicts</div>
          <div>• Independent versioning per group</div>
        </div>
      </div>

      {/* Annotation */}
      <div className="absolute bottom-4 left-4 text-xs text-gray-600 bg-white/80 rounded px-2 py-1">
        {step === 0 && 'Core API group - legacy resources'}
        {step === 1 && 'Apps API group - workload resources'}
        {step === 2 && 'Batch API group - job resources'}
        {step === 3 && 'API version evolution timeline'}
      </div>
    </div>
  );
}
