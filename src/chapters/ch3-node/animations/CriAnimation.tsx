import { motion } from 'motion/react';

const criCalls = [
  { method: 'RunPodSandbox()', desc: 'Create network namespace', icon: '🌐' },
  { method: 'PullImage()', desc: 'Download container image', icon: '📥' },
  { method: 'CreateContainer()', desc: 'Prepare container', icon: '📦' },
  { method: 'StartContainer()', desc: 'Start the process', icon: '▶️' },
];

export function CriAnimation() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-4 gap-4">
      {/* kubelet → CRI → Runtime */}
      <div className="flex items-center gap-3">
        <motion.div
          className="flex flex-col items-center gap-1"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <span className="text-2xl">👷</span>
          <span className="text-[9px] font-bold text-amber-400">kubelet</span>
        </motion.div>

        <motion.div
          className="flex flex-col items-center"
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ delay: 0.3 }}
        >
          <div className="w-16 h-0.5 bg-purple-500/50" />
          <span className="text-[8px] text-purple-400 font-bold mt-0.5">
            gRPC
          </span>
        </motion.div>

        <motion.div
          className="flex flex-col items-center px-3 py-2 rounded-lg border border-purple-500/30 bg-purple-500/10"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 }}
        >
          <span className="text-[10px] font-bold text-purple-400">CRI</span>
          <span className="text-[8px] text-harbor-muted">Standard API</span>
        </motion.div>

        <motion.div
          className="flex flex-col items-center"
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ delay: 0.5 }}
        >
          <div className="w-16 h-0.5 bg-purple-500/50" />
          <span className="text-[8px] text-purple-400 font-bold mt-0.5">
            gRPC
          </span>
        </motion.div>

        <motion.div
          className="flex flex-col items-center gap-1"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6 }}
        >
          <span className="text-2xl">🏗️</span>
          <span className="text-[9px] font-bold text-emerald-400">
            containerd
          </span>
        </motion.div>
      </div>

      {/* CRI API calls */}
      <div className="flex flex-col gap-1.5 w-full max-w-sm">
        <div className="text-[9px] text-harbor-muted font-bold px-2 mb-1">
          CRI RuntimeService calls:
        </div>
        {criCalls.map((call, i) => (
          <motion.div
            key={call.method}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-harbor-border/40 bg-harbor-surface/30"
            initial={{ opacity: 0, x: -15 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8 + i * 0.3 }}
          >
            <span className="text-sm">{call.icon}</span>
            <span className="text-[10px] font-mono text-purple-400 flex-1">
              {call.method}
            </span>
            <span className="text-[9px] text-harbor-muted">{call.desc}</span>
          </motion.div>
        ))}
      </div>

      {/* Interchangeable runtimes */}
      <motion.div
        className="flex items-center gap-3 text-[9px]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2 }}
      >
        <span className="text-harbor-muted">Works with:</span>
        {['containerd', 'CRI-O', 'gVisor'].map((rt) => (
          <span
            key={rt}
            className="px-2 py-0.5 rounded-full bg-harbor-border/30 text-harbor-muted"
          >
            {rt}
          </span>
        ))}
      </motion.div>

      <motion.p
        className="text-[10px] text-harbor-muted"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5 }}
      >
        CRI decouples kubelet from any specific runtime — a standard plug
        interface
      </motion.p>
    </div>
  );
}
