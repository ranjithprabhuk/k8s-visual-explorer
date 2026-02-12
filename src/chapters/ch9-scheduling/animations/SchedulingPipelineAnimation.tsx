import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';

type Phase = 'waiting' | 'filter' | 'score' | 'bind' | 'complete';

interface Node {
  id: string;
  name: string;
  x: number;
  filtered: boolean;
  score?: number;
}

export function SchedulingPipelineAnimation() {
  const [phase, setPhase] = useState<Phase>('waiting');
  const nodes: Node[] = [
    { id: '1', name: 'Node 1', x: 100, filtered: false, score: 85 },
    { id: '2', name: 'Node 2', x: 220, filtered: true, score: 0 },
    { id: '3', name: 'Node 3', x: 340, filtered: false, score: 92 },
    { id: '4', name: 'Node 4', x: 460, filtered: true, score: 0 },
  ];
  const [selectedNode, setSelectedNode] = useState<string | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => {
    startSequence();
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const startSequence = () => {
    setPhase('waiting');
    setSelectedNode(null);

    timerRef.current = setTimeout(() => {
      setPhase('filter');
      timerRef.current = setTimeout(() => {
        setPhase('score');
        timerRef.current = setTimeout(() => {
          setPhase('bind');
          setSelectedNode('3'); // Highest score
          timerRef.current = setTimeout(() => {
            setPhase('complete');
            timerRef.current = setTimeout(() => {
              startSequence(); // Loop
            }, 2000);
          }, 1500);
        }, 2000);
      }, 2000);
    }, 1000);
  };

  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-harbor-bg to-harbor-surface p-8">
      {/* Pod waiting to be scheduled */}
      <motion.div
        initial={{ x: -100, opacity: 0 }}
        animate={{
          x: 0,
          opacity: 1,
          y: phase === 'complete' ? 200 : 0,
        }}
        className="absolute top-8 left-8"
      >
        <div className="relative">
          <div className="w-16 h-16 bg-[#84CC16]/20 border-2 border-[#84CC16] rounded-lg flex items-center justify-center text-2xl">
            📦
          </div>
          <div className="text-xs text-center mt-1 text-harbor-muted">Pod</div>
        </div>
      </motion.div>

      {/* Phase indicator */}
      <div className="absolute top-8 right-8 text-right">
        <div className="text-sm font-semibold text-[#84CC16] mb-2">
          {phase === 'waiting' && 'Waiting...'}
          {phase === 'filter' && '1. FILTER PHASE'}
          {phase === 'score' && '2. SCORE PHASE'}
          {phase === 'bind' && '3. BIND PHASE'}
          {phase === 'complete' && 'Scheduled!'}
        </div>
        <div className="text-xs text-harbor-muted max-w-[200px]">
          {phase === 'filter' && 'Eliminating unsuitable nodes'}
          {phase === 'score' && 'Ranking remaining nodes'}
          {phase === 'bind' && 'Assigning to best node'}
          {phase === 'complete' && 'Pod successfully placed'}
        </div>
      </div>

      {/* Pipeline visualization */}
      <div className="flex flex-col gap-8 items-center mt-16">
        {/* Nodes */}
        <div className="flex gap-8">
          {nodes.map((node) => {
            const isFiltered = node.filtered && phase !== 'waiting';
            const showScore = phase === 'score' || phase === 'bind' || phase === 'complete';
            const isSelected = selectedNode === node.id;

            return (
              <motion.div
                key={node.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{
                  opacity: isFiltered ? 0.3 : 1,
                  y: 0,
                  scale: isSelected ? 1.1 : 1,
                }}
                className="relative"
              >
                <div
                  className={`w-24 h-24 rounded-lg border-2 flex flex-col items-center justify-center transition-all ${
                    isFiltered
                      ? 'bg-red-500/10 border-red-500/50'
                      : isSelected
                        ? 'bg-[#84CC16]/30 border-[#84CC16] shadow-lg shadow-[#84CC16]/50'
                        : 'bg-harbor-surface border-harbor-border'
                  }`}
                >
                  <div className="text-2xl mb-1">🖥️</div>
                  <div className="text-xs text-harbor-muted">{node.name}</div>
                  {showScore && !isFiltered && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="absolute -top-2 -right-2 w-8 h-8 bg-[#84CC16] rounded-full flex items-center justify-center text-xs font-bold text-black"
                    >
                      {node.score}
                    </motion.div>
                  )}
                  {isFiltered && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="absolute inset-0 flex items-center justify-center"
                    >
                      <div className="text-4xl text-red-500">✗</div>
                    </motion.div>
                  )}
                </div>
                {isFiltered && phase === 'filter' && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="absolute -bottom-8 left-0 right-0 text-center text-[10px] text-red-400"
                  >
                    {node.id === '2' ? 'Low resources' : 'Label mismatch'}
                  </motion.div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Binding line */}
        <AnimatePresence>
          {phase === 'bind' && selectedNode && (
            <motion.svg
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute top-24 left-0 w-full h-full pointer-events-none"
              style={{ zIndex: 0 }}
            >
              <motion.line
                x1="80"
                y1="64"
                x2="372"
                y2="200"
                stroke="#84CC16"
                strokeWidth="3"
                strokeDasharray="5,5"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1 }}
              />
            </motion.svg>
          )}
        </AnimatePresence>
      </div>

      {/* Status message */}
      <div className="absolute bottom-8 left-0 right-0 text-center">
        <AnimatePresence mode="wait">
          {phase === 'complete' && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="text-sm text-[#84CC16] font-medium"
            >
              ✓ Pod scheduled on Node 3 (score: 92)
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
