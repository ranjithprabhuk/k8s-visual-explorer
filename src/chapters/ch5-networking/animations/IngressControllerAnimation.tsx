import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';

type Phase = 'watching' | 'detected' | 'configuring' | 'ready';

export function IngressControllerAnimation() {
  const [phase, setPhase] = useState<Phase>('watching');
  const [configVersion, setConfigVersion] = useState(1);
  const [ruleCount, setRuleCount] = useState(2);

  useEffect(() => {
    const cycle = setInterval(() => {
      setPhase('detected');
      setRuleCount((prev) => prev + 1);

      setTimeout(() => setPhase('configuring'), 1000);
      setTimeout(() => {
        setPhase('ready');
        setConfigVersion((prev) => prev + 1);
      }, 2000);
      setTimeout(() => setPhase('watching'), 3500);
    }, 5000);

    return () => clearInterval(cycle);
  }, []);

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-4 gap-6">
      {/* Main Layout */}
      <div className="flex items-start gap-8">
        {/* Left: Ingress Resources */}
        <div className="flex flex-col gap-3">
          <div className="text-[9px] text-harbor-muted mb-1">📋 Ingress Resources</div>

          {/* Existing Ingress */}
          <motion.div
            className="w-32 h-12 rounded bg-harbor-border/30 border border-harbor-border p-2"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="text-[8px] text-harbor-text font-mono">web-ingress</div>
            <div className="text-[7px] text-harbor-muted">host: web.example.com</div>
          </motion.div>

          {/* New Ingress */}
          <AnimatePresence>
            {phase !== 'watching' && (
              <motion.div
                className="w-32 h-12 rounded bg-pink-500/20 border-2 border-pink-500 p-2"
                initial={{ opacity: 0, x: -20, scale: 0.8 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0 }}
              >
                <div className="text-[8px] text-pink-400 font-mono">api-ingress</div>
                <div className="text-[7px] text-pink-400">host: api.example.com</div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Center: Controller */}
        <div className="flex flex-col items-center gap-3">
          <motion.div
            className="w-24 h-24 rounded-lg bg-pink-500/20 border-2 border-pink-500 flex flex-col items-center justify-center gap-1 relative"
            animate={{
              borderColor:
                phase === 'configuring'
                  ? ['#EC4899', '#F472B6', '#EC4899']
                  : '#EC4899',
              scale: phase === 'detected' ? [1, 1.08, 1] : 1,
            }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-2xl">
              {phase === 'watching' && '👁️'}
              {phase === 'detected' && '⚡'}
              {phase === 'configuring' && '⚙️'}
              {phase === 'ready' && '✅'}
            </span>
            <span className="text-[7px] text-pink-400 font-mono">nginx</span>
            <span className="text-[6px] text-harbor-muted">controller</span>

            {/* Status Badge */}
            <motion.div
              className="absolute -top-2 -right-2 text-[7px] px-2 py-0.5 rounded-full"
              animate={{
                backgroundColor:
                  phase === 'watching'
                    ? '#64748b'
                    : phase === 'detected'
                    ? '#F59E0B'
                    : phase === 'configuring'
                    ? '#EC4899'
                    : '#10B981',
                scale: phase === 'detected' || phase === 'configuring' ? [1, 1.1, 1] : 1,
              }}
              transition={{ duration: 0.3, repeat: phase === 'configuring' ? Infinity : 0 }}
            >
              <span className="text-white">
                {phase === 'watching' && '👁️'}
                {phase === 'detected' && '🔔'}
                {phase === 'configuring' && '⚙️'}
                {phase === 'ready' && '✅'}
              </span>
            </motion.div>
          </motion.div>

          <div className="text-[8px] text-center">
            <div className="text-harbor-text font-semibold">Ingress Controller</div>
            <div className="text-harbor-muted">v{configVersion}</div>
          </div>

          {/* Activity Log */}
          <motion.div
            className="bg-harbor-border/20 border border-harbor-border rounded p-2 w-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <div className="text-[7px] text-harbor-muted mb-1">Activity:</div>
            <div className="space-y-1 font-mono text-[7px]">
              <motion.div
                className="text-harbor-text"
                animate={{ color: phase === 'watching' ? '#EC4899' : '#64748b' }}
              >
                {phase === 'watching' && '▸ '} Watching Ingress...
              </motion.div>
              <motion.div
                className="text-harbor-text"
                animate={{ color: phase === 'detected' ? '#EC4899' : '#64748b' }}
              >
                {phase === 'detected' && '▸ '} Change detected
              </motion.div>
              <motion.div
                className="text-harbor-text"
                animate={{ color: phase === 'configuring' ? '#EC4899' : '#64748b' }}
              >
                {phase === 'configuring' && '▸ '} Updating config...
              </motion.div>
              <motion.div
                className="text-harbor-text"
                animate={{ color: phase === 'ready' ? '#10B981' : '#64748b' }}
              >
                {phase === 'ready' && '▸ '} Config applied
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Right: Configuration */}
        <div className="flex flex-col gap-3">
          <div className="text-[9px] text-harbor-muted mb-1">⚙️ nginx.conf</div>

          <motion.div
            className="w-36 h-32 rounded bg-harbor-border/30 border border-harbor-border p-2 font-mono text-[7px] overflow-hidden"
            animate={{
              borderColor: phase === 'configuring' ? '#EC4899' : '#64748b',
            }}
          >
            <div className="text-harbor-muted"># Generated rules</div>
            <div className="text-pink-400 mt-1">server {'{'}</div>
            <div className="text-harbor-text ml-2">listen 80;</div>
            <div className="text-harbor-text ml-2">server_name web.example.com;</div>

            <AnimatePresence>
              {phase !== 'watching' && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="text-pink-400 mt-1"
                >
                  <div>server {'{'}</div>
                  <div className="text-harbor-text ml-2">server_name api.example.com;</div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="text-pink-400 mt-1">{'}'}</div>
          </motion.div>

          <div className="text-[7px] text-center text-harbor-muted">
            Rules: {ruleCount}
          </div>
        </div>
      </div>

      {/* Phase Indicator */}
      <div className="flex items-center gap-2 text-[9px]">
        <motion.div
          className="w-2 h-2 rounded-full"
          animate={{
            backgroundColor:
              phase === 'watching'
                ? '#64748b'
                : phase === 'detected'
                ? '#F59E0B'
                : phase === 'configuring'
                ? '#EC4899'
                : '#10B981',
          }}
        />
        <span className="text-harbor-muted">
          {phase === 'watching' && 'Watching for Ingress changes...'}
          {phase === 'detected' && 'New Ingress resource detected!'}
          {phase === 'configuring' && 'Reconfiguring routing rules...'}
          {phase === 'ready' && 'Configuration applied successfully'}
        </span>
      </div>

      <motion.p
        className="text-[10px] text-harbor-muted text-center max-w-md"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        Ingress Controllers (nginx, traefik, etc.) watch Ingress resources and dynamically configure routing rules. They handle the actual traffic routing.
      </motion.p>
    </div>
  );
}
