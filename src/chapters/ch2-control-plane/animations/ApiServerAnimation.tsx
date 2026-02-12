import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';

const stages = ['Auth', 'Authz', 'Admission', 'Validate', 'Persist'];
const stageIcons = ['🔑', '🛡️', '🚪', '✅', '💾'];
const stageColors = ['#F59E0B', '#EC4899', '#8B5CF6', '#10B981', '#3B82F6'];

const requests = [
  { text: 'CREATE Pod nginx', user: 'kubectl' },
  { text: 'GET Pods --all', user: 'dashboard' },
  { text: 'UPDATE Deployment web', user: 'controller' },
];

export function ApiServerAnimation() {
  const [activeStage, setActiveStage] = useState(-1);
  const [requestIndex, setRequestIndex] = useState(0);

  useEffect(() => {
    let step = -1;
    const interval = setInterval(() => {
      step++;
      if (step <= stages.length) {
        setActiveStage(step);
      } else {
        step = -1;
        setActiveStage(-1);
        setRequestIndex((prev) => (prev + 1) % requests.length);
      }
    }, 800);

    return () => clearInterval(interval);
  }, [requestIndex]);

  const req = requests[requestIndex];

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-4 gap-5">
      {/* Building header */}
      <motion.div
        className="text-center"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="text-2xl mb-1">🏛️</div>
        <div className="text-xs font-bold text-purple-400">
          kube-apiserver
        </div>
        <div className="text-[10px] text-harbor-muted">
          Mayor&apos;s Reception Desk
        </div>
      </motion.div>

      {/* Incoming request */}
      <AnimatePresence mode="wait">
        <motion.div
          key={requestIndex}
          className="flex items-center gap-2 bg-harbor-surface/80 border border-harbor-border rounded-lg px-3 py-2"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 30 }}
        >
          <span className="text-[10px] text-harbor-muted">
            {req.user}:
          </span>
          <span className="text-xs font-mono text-harbor-text">
            {req.text}
          </span>
        </motion.div>
      </AnimatePresence>

      {/* Pipeline stages */}
      <div className="flex items-center gap-1">
        {stages.map((stage, i) => (
          <div key={stage} className="flex items-center">
            <motion.div
              className="flex flex-col items-center gap-1 px-2 py-1.5 rounded-lg transition-all"
              style={{
                backgroundColor:
                  activeStage >= i ? `${stageColors[i]}20` : 'transparent',
                border: `1px solid ${activeStage >= i ? `${stageColors[i]}60` : '#33415540'}`,
              }}
              animate={{
                scale: activeStage === i ? 1.1 : 1,
              }}
              transition={{ type: 'spring' as const, stiffness: 300 }}
            >
              <span className="text-sm">{stageIcons[i]}</span>
              <span
                className="text-[8px] font-bold"
                style={{
                  color: activeStage >= i ? stageColors[i] : '#94A3B8',
                }}
              >
                {stage}
              </span>
            </motion.div>
            {i < stages.length - 1 && (
              <motion.div
                className="w-4 h-0.5 mx-0.5"
                style={{
                  backgroundColor:
                    activeStage > i ? stageColors[i] : '#33415540',
                }}
                animate={{
                  scaleX: activeStage > i ? 1 : 0.3,
                }}
              />
            )}
          </div>
        ))}
      </div>

      {/* Status */}
      <AnimatePresence mode="wait">
        {activeStage === stages.length && (
          <motion.div
            className="text-xs text-state-running font-semibold"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
          >
            ✅ Request processed and stored in etcd
          </motion.div>
        )}
      </AnimatePresence>

      <motion.p
        className="text-[10px] text-harbor-muted"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        Every request flows through Auth → Authz → Admission → Validation →
        Persistence
      </motion.p>
    </div>
  );
}
