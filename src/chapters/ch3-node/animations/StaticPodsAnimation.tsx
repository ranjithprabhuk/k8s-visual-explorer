import { motion } from 'motion/react';
import { useState } from 'react';

const staticPods = [
  { name: 'kube-apiserver', icon: '🏛️', color: '#8B5CF6' },
  { name: 'etcd', icon: '📜', color: '#F59E0B' },
  { name: 'kube-scheduler', icon: '📋', color: '#10B981' },
  { name: 'kube-cm', icon: '⚙️', color: '#EC4899' },
];

export function StaticPodsAnimation() {
  const [showMirror, setShowMirror] = useState(false);

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-4 gap-4">
      <motion.div
        className="text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <div className="text-xl mb-1">📌</div>
        <div className="text-xs font-bold text-lime-400">Static Pods</div>
        <div className="text-[10px] text-harbor-muted">
          Bolted to the dock — managed by kubelet directly
        </div>
      </motion.div>

      {/* Node with static pods */}
      <motion.div
        className="border border-amber-500/30 bg-amber-500/5 rounded-xl p-3 w-full max-w-sm"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <div className="flex items-center gap-2 mb-3">
          <span className="text-sm">🖥️</span>
          <span className="text-[10px] font-bold text-amber-400">
            control-plane-node
          </span>
          <span className="text-[8px] text-harbor-muted ml-auto">
            /etc/kubernetes/manifests/
          </span>
        </div>

        {/* Kubelet watching */}
        <div className="flex items-center gap-2 mb-2 px-2">
          <span className="text-sm">👷</span>
          <span className="text-[9px] text-harbor-muted">
            kubelet watches manifest directory →
          </span>
        </div>

        {/* Static pod list */}
        <div className="grid grid-cols-2 gap-1.5">
          {staticPods.map((pod, i) => (
            <motion.div
              key={pod.name}
              className="flex items-center gap-1.5 rounded-lg border px-2 py-1.5"
              style={{
                borderColor: `${pod.color}40`,
                backgroundColor: `${pod.color}08`,
              }}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6 + i * 0.2 }}
            >
              <span className="text-sm">{pod.icon}</span>
              <div>
                <div
                  className="text-[9px] font-bold"
                  style={{ color: pod.color }}
                >
                  {pod.name}
                </div>
                <div className="text-[7px] text-harbor-muted">
                  📌 static pod
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Mirror pod explanation */}
      <button
        onClick={() => setShowMirror(!showMirror)}
        className="text-[10px] px-3 py-1 rounded-full bg-harbor-border/50 text-harbor-muted hover:bg-harbor-border transition-colors"
      >
        {showMirror ? '🔽 Hide mirror pods' : '🔼 Show mirror pods in API'}
      </button>

      {showMirror && (
        <motion.div
          className="text-[10px] border border-purple-500/30 bg-purple-500/5 rounded-lg px-3 py-2 w-full max-w-sm"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
        >
          <div className="text-purple-400 font-bold mb-1">
            🪞 Mirror Pods (visible in API server):
          </div>
          {staticPods.map((pod) => (
            <div
              key={pod.name}
              className="text-[9px] text-harbor-muted font-mono"
            >
              {pod.name}-control-plane-node &nbsp;
              <span className="text-state-running">Running</span>
            </div>
          ))}
          <div className="text-[8px] text-harbor-muted mt-1">
            Read-only mirrors — cannot be deleted via kubectl
          </div>
        </motion.div>
      )}

      <motion.p
        className="text-[10px] text-harbor-muted"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        Static pods bootstrap the control plane itself — kubelet manages them
        from local files
      </motion.p>
    </div>
  );
}
