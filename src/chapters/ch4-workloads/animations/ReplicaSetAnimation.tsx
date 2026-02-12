import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';

export function ReplicaSetAnimation() {
  const [pods, setPods] = useState([true, true, true]);
  const [event, setEvent] = useState('');

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];

    // Pod crashes
    timers.push(
      setTimeout(() => {
        setPods([true, false, true]);
        setEvent('💥 Pod #2 crashed!');
      }, 2500)
    );

    // Controller detects
    timers.push(
      setTimeout(() => {
        setEvent('🔍 Desired: 3, Actual: 2 — creating replacement...');
      }, 3500)
    );

    // Replacement
    timers.push(
      setTimeout(() => {
        setPods([true, true, true]);
        setEvent('✅ Replica count restored: 3/3');
      }, 4800)
    );

    timers.push(setTimeout(() => setEvent(''), 6500));

    return () => timers.forEach(clearTimeout);
  }, []);

  const desired = 3;
  const actual = pods.filter(Boolean).length;

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-4 gap-4">
      {/* Counter display */}
      <motion.div
        className="flex items-center gap-4 bg-harbor-surface/80 border border-harbor-border rounded-lg px-4 py-2"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="text-center">
          <div className="text-[9px] text-harbor-muted">DESIRED</div>
          <div className="text-lg font-bold text-blue-400">{desired}</div>
        </div>
        <div className="w-px h-8 bg-harbor-border" />
        <div className="text-center">
          <div className="text-[9px] text-harbor-muted">CURRENT</div>
          <div
            className="text-lg font-bold"
            style={{
              color: actual === desired ? '#10B981' : '#EF4444',
            }}
          >
            {actual}
          </div>
        </div>
        <div className="w-px h-8 bg-harbor-border" />
        <div className="text-center">
          <div className="text-[9px] text-harbor-muted">READY</div>
          <div className="text-lg font-bold text-emerald-400">{actual}</div>
        </div>
      </motion.div>

      {/* Pod fleet */}
      <div className="flex items-center gap-3">
        <AnimatePresence>
          {pods.map((alive, i) => (
            <motion.div
              key={`pod-${i}`}
              className="w-16 h-16 rounded-lg border flex flex-col items-center justify-center"
              style={{
                borderColor: alive ? '#3B82F660' : '#EF444460',
                backgroundColor: alive
                  ? 'rgba(59, 130, 246, 0.1)'
                  : 'rgba(239, 68, 68, 0.1)',
              }}
              animate={{
                scale: alive ? 1 : 0.85,
                opacity: alive ? 1 : 0.5,
              }}
              transition={{ type: 'spring' as const, stiffness: 200 }}
            >
              <span className="text-lg">{alive ? '📦' : '💥'}</span>
              <span className="text-[8px] text-harbor-muted">
                pod-{i + 1}
              </span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Event log */}
      <AnimatePresence mode="wait">
        {event && (
          <motion.div
            key={event}
            className="text-xs text-center px-3 py-1.5 rounded-full bg-harbor-surface/60 border border-harbor-border/50"
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            {event}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.p
        className="text-[10px] text-harbor-muted"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        ReplicaSet ensures the specified number of pod replicas are always
        running
      </motion.p>
    </div>
  );
}
