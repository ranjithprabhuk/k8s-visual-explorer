import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';

type Phase = 'running' | 'debug-attach' | 'inspecting' | 'done';

const debugOutput = [
  '$ ps aux',
  'PID   USER  COMMAND',
  '1     root  nginx: master process',
  '29    nginx nginx: worker process',
  '',
  '$ wget -qO- localhost:80',
  '<html>Welcome</html>',
];

export function EphemeralContainerAnimation() {
  const [phase, setPhase] = useState<Phase>('running');
  const [visibleLines, setVisibleLines] = useState(0);

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];
    timers.push(setTimeout(() => setPhase('debug-attach'), 2000));
    timers.push(setTimeout(() => setPhase('inspecting'), 3000));

    // Show debug output line by line
    debugOutput.forEach((_, i) => {
      timers.push(
        setTimeout(() => setVisibleLines(i + 1), 3500 + i * 400)
      );
    });

    timers.push(
      setTimeout(() => setPhase('done'), 3500 + debugOutput.length * 400 + 1500)
    );

    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-4 gap-4">
      <motion.div
        className="text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <div className="text-xs font-bold text-red-400">
          Ephemeral Container
        </div>
        <div className="text-[10px] text-harbor-muted">
          kubectl debug -it nginx-pod --image=busybox
        </div>
      </motion.div>

      {/* Pod with containers */}
      <motion.div
        className="border border-harbor-border/50 rounded-xl p-3 w-full max-w-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        <div className="text-[9px] text-harbor-muted mb-2">
          📦 Pod: nginx-pod
        </div>

        <div className="flex items-stretch gap-2">
          {/* Main container */}
          <motion.div className="flex-1 border border-emerald-500/40 bg-emerald-500/10 rounded-lg p-2">
            <div className="text-[10px] font-bold text-emerald-400 mb-1">
              🖥️ nginx (main)
            </div>
            <div className="text-[8px] text-harbor-muted">
              Running — no shell, no tools
            </div>
            <div className="text-[7px] text-harbor-muted/50 mt-1">
              distroless image
            </div>
          </motion.div>

          {/* Ephemeral container */}
          <AnimatePresence>
            {(phase === 'debug-attach' ||
              phase === 'inspecting' ||
              phase === 'done') && (
              <motion.div
                className="w-32 border rounded-lg p-2"
                style={{
                  borderColor:
                    phase === 'done'
                      ? '#94A3B840'
                      : '#EF444460',
                  backgroundColor:
                    phase === 'done'
                      ? 'rgba(148, 163, 184, 0.05)'
                      : 'rgba(239, 68, 68, 0.08)',
                  borderStyle: 'dashed',
                }}
                initial={{ opacity: 0, scale: 0.8, x: 20 }}
                animate={{
                  opacity: phase === 'done' ? 0.4 : 1,
                  scale: 1,
                  x: 0,
                }}
                exit={{ opacity: 0, scale: 0.8 }}
              >
                <div className="text-[10px] font-bold text-red-400 mb-1">
                  🔍 busybox
                </div>
                <div className="text-[7px] text-harbor-muted">
                  {phase === 'debug-attach' && 'Attaching...'}
                  {phase === 'inspecting' && 'Debugging...'}
                  {phase === 'done' && 'Session ended'}
                </div>
                <div className="text-[7px] text-red-400/50 mt-1">
                  ephemeral
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* Debug terminal output */}
      {phase === 'inspecting' || phase === 'done' ? (
        <motion.div
          className="w-full max-w-sm rounded-lg border border-harbor-border overflow-hidden"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="px-2 py-1 bg-harbor-border/30 text-[8px] text-harbor-muted">
            debug session output
          </div>
          <div className="p-2 bg-harbor-bg font-mono text-[9px] max-h-24 overflow-hidden">
            {debugOutput.slice(0, visibleLines).map((line, i) => (
              <motion.div
                key={i}
                className={
                  line.startsWith('$')
                    ? 'text-emerald-400'
                    : 'text-harbor-text/70'
                }
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                {line || '\u00A0'}
              </motion.div>
            ))}
          </div>
        </motion.div>
      ) : null}

      <motion.p
        className="text-[10px] text-harbor-muted"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        Temporary debugging container — attach to any running pod, inspect, then
        detach
      </motion.p>
    </div>
  );
}
