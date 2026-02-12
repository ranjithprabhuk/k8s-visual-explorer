import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';

interface Node {
  name: string;
  cpu: number;
  memory: number;
  filtered: boolean;
  score: number;
  selected: boolean;
}

const initialNodes: Node[] = [
  { name: 'node-1', cpu: 80, memory: 60, filtered: false, score: 0, selected: false },
  { name: 'node-2', cpu: 30, memory: 40, filtered: false, score: 0, selected: false },
  { name: 'node-3', cpu: 95, memory: 90, filtered: false, score: 0, selected: false },
  { name: 'node-4', cpu: 50, memory: 35, filtered: false, score: 0, selected: false },
];

type Phase = 'pending' | 'filtering' | 'scoring' | 'binding' | 'done';

export function SchedulerAnimation() {
  const [phase, setPhase] = useState<Phase>('pending');
  const [nodes, setNodes] = useState<Node[]>(initialNodes);

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];

    timers.push(setTimeout(() => setPhase('filtering'), 1000));

    timers.push(
      setTimeout(() => {
        setNodes((prev) =>
          prev.map((n) => ({
            ...n,
            filtered: n.cpu > 90 || n.memory > 85,
          }))
        );
        setPhase('scoring');
      }, 2200)
    );

    timers.push(
      setTimeout(() => {
        setNodes((prev) =>
          prev.map((n) => ({
            ...n,
            score: n.filtered
              ? 0
              : Math.round(100 - (n.cpu + n.memory) / 2),
          }))
        );
        setPhase('binding');
      }, 3500)
    );

    timers.push(
      setTimeout(() => {
        setNodes((prev) => {
          const eligible = prev.filter((n) => !n.filtered);
          const best = eligible.reduce((a, b) =>
            a.score > b.score ? a : b
          );
          return prev.map((n) => ({
            ...n,
            selected: n.name === best.name,
          }));
        });
        setPhase('done');
      }, 4800)
    );

    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-4 gap-4">
      {/* Pod waiting to be scheduled */}
      <motion.div
        className="flex items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <motion.div
          className="border border-emerald-500/40 bg-emerald-500/10 rounded-lg px-3 py-1.5 text-xs text-emerald-400 font-semibold"
          animate={{
            borderColor:
              phase === 'done'
                ? 'rgba(16, 185, 129, 0.8)'
                : 'rgba(16, 185, 129, 0.4)',
          }}
        >
          📦 new-pod
        </motion.div>
        <span className="text-[10px] text-harbor-muted">needs 500m CPU, 256Mi</span>
      </motion.div>

      {/* Phase indicator */}
      <div className="flex items-center gap-2">
        {(['filtering', 'scoring', 'binding'] as Phase[]).map((p, i) => (
          <div key={p} className="flex items-center">
            <motion.div
              className="px-2 py-1 rounded text-[9px] font-bold uppercase"
              style={{
                backgroundColor:
                  phase === p || (phase === 'done' && p === 'binding')
                    ? '#3B82F620'
                    : 'transparent',
                color:
                  phase === p || (phase === 'done' && p === 'binding')
                    ? '#3B82F6'
                    : '#94A3B8',
                border: `1px solid ${
                  phase === p || (phase === 'done' && p === 'binding')
                    ? '#3B82F640'
                    : '#33415540'
                }`,
              }}
            >
              {p}
            </motion.div>
            {i < 2 && (
              <span className="text-harbor-border mx-1">→</span>
            )}
          </div>
        ))}
      </div>

      {/* Nodes */}
      <div className="grid grid-cols-2 gap-2 w-full max-w-sm">
        {nodes.map((node) => (
          <motion.div
            key={node.name}
            className="rounded-lg border p-2"
            style={{
              borderColor: node.selected
                ? '#10B981'
                : node.filtered
                  ? '#EF444440'
                  : '#33415560',
              backgroundColor: node.selected
                ? 'rgba(16, 185, 129, 0.1)'
                : node.filtered
                  ? 'rgba(239, 68, 68, 0.05)'
                  : 'rgba(30, 41, 59, 0.5)',
            }}
            animate={{
              opacity: node.filtered && phase !== 'pending' ? 0.4 : 1,
              scale: node.selected ? 1.05 : 1,
            }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[10px] font-semibold text-harbor-text">
                🖥️ {node.name}
              </span>
              <AnimatePresence>
                {node.filtered && phase !== 'pending' && (
                  <motion.span
                    className="text-[9px] text-red-400"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    ✗
                  </motion.span>
                )}
                {node.score > 0 && (
                  <motion.span
                    className="text-[9px] font-bold text-blue-400"
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                  >
                    Score: {node.score}
                  </motion.span>
                )}
                {node.selected && (
                  <motion.span
                    className="text-[9px] text-emerald-400 font-bold"
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                  >
                    ✓ BOUND
                  </motion.span>
                )}
              </AnimatePresence>
            </div>
            {/* CPU bar */}
            <div className="flex items-center gap-1 mb-1">
              <span className="text-[8px] text-harbor-muted w-8">CPU</span>
              <div className="flex-1 h-1.5 bg-harbor-border/50 rounded-full overflow-hidden">
                <motion.div
                  className="h-full rounded-full"
                  style={{
                    backgroundColor:
                      node.cpu > 80 ? '#EF4444' : '#3B82F6',
                  }}
                  initial={{ width: 0 }}
                  animate={{ width: `${node.cpu}%` }}
                  transition={{ delay: 0.3, duration: 0.5 }}
                />
              </div>
              <span className="text-[8px] text-harbor-muted w-7 text-right">
                {node.cpu}%
              </span>
            </div>
            {/* Memory bar */}
            <div className="flex items-center gap-1">
              <span className="text-[8px] text-harbor-muted w-8">MEM</span>
              <div className="flex-1 h-1.5 bg-harbor-border/50 rounded-full overflow-hidden">
                <motion.div
                  className="h-full rounded-full"
                  style={{
                    backgroundColor:
                      node.memory > 80 ? '#EF4444' : '#8B5CF6',
                  }}
                  initial={{ width: 0 }}
                  animate={{ width: `${node.memory}%` }}
                  transition={{ delay: 0.5, duration: 0.5 }}
                />
              </div>
              <span className="text-[8px] text-harbor-muted w-7 text-right">
                {node.memory}%
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.p
        className="text-[10px] text-harbor-muted"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        Scheduler: Filter out unfit nodes → Score remaining → Bind to best
      </motion.p>
    </div>
  );
}
