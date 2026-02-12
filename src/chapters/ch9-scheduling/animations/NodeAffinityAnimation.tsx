import { useState } from 'react';
import { motion } from 'motion/react';

interface Node {
  id: string;
  name: string;
  disktype: string;
  region: string;
}

const nodes: Node[] = [
  { id: '1', name: 'Node 1', disktype: 'ssd', region: 'us-west' },
  { id: '2', name: 'Node 2', disktype: 'hdd', region: 'us-west' },
  { id: '3', name: 'Node 3', disktype: 'ssd', region: 'us-east' },
  { id: '4', name: 'Node 4', disktype: 'hdd', region: 'us-east' },
];

type Mode = 'required' | 'preferred';

export function NodeAffinityAnimation() {
  const [mode, setMode] = useState<Mode>('required');

  // Required: disktype must be ssd
  const requiredMatch = nodes.filter((n) => n.disktype === 'ssd');

  // Preferred: prefer us-west region (but any region is acceptable)
  const preferredPrimary = nodes.filter((n) => n.disktype === 'ssd' && n.region === 'us-west');
  const preferredSecondary = nodes.filter((n) => n.disktype === 'ssd' && n.region !== 'us-west');

  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-harbor-bg to-harbor-surface p-8">
      {/* Pod with affinity rules */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="absolute top-8 left-1/2 transform -translate-x-1/2"
      >
        <div className="relative">
          <div className="w-20 h-20 bg-[#84CC16]/20 border-2 border-[#84CC16] rounded-lg flex flex-col items-center justify-center">
            <div className="text-2xl">📦</div>
            <div className="text-[8px] text-harbor-muted mt-1">Pod</div>
          </div>
          <motion.div
            key={mode}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute -bottom-10 left-1/2 transform -translate-x-1/2 whitespace-nowrap text-[9px] bg-harbor-surface border border-harbor-border rounded px-2 py-1"
          >
            {mode === 'required' && (
              <>
                <div className="text-red-400 font-medium">Required: disktype=ssd</div>
              </>
            )}
            {mode === 'preferred' && (
              <>
                <div className="text-red-400 font-medium">Required: disktype=ssd</div>
                <div className="text-blue-400 text-[8px]">Preferred: region=us-west</div>
              </>
            )}
          </motion.div>
        </div>
      </motion.div>

      {/* Mode toggle */}
      <div className="absolute top-8 right-8 flex flex-col gap-2">
        <button
          onClick={() => setMode('required')}
          className={`text-[10px] px-3 py-1 rounded-full transition-colors ${
            mode === 'required'
              ? 'bg-[#84CC16] text-black font-medium'
              : 'bg-harbor-border/50 text-harbor-muted hover:bg-harbor-border'
          }`}
        >
          Required Only
        </button>
        <button
          onClick={() => setMode('preferred')}
          className={`text-[10px] px-3 py-1 rounded-full transition-colors ${
            mode === 'preferred'
              ? 'bg-[#84CC16] text-black font-medium'
              : 'bg-harbor-border/50 text-harbor-muted hover:bg-harbor-border'
          }`}
        >
          + Preferred
        </button>
      </div>

      {/* Nodes grid */}
      <div className="grid grid-cols-2 gap-8 mt-8">
        {nodes.map((node) => {
          const isRequired = requiredMatch.some((n) => n.id === node.id);
          const isPreferredPrimary = preferredPrimary.some((n) => n.id === node.id);
          const isPreferredSecondary = preferredSecondary.some((n) => n.id === node.id);

          let status: 'blocked' | 'acceptable' | 'preferred' | 'best' = 'blocked';

          if (mode === 'required') {
            status = isRequired ? 'acceptable' : 'blocked';
          } else {
            if (isPreferredPrimary) status = 'best';
            else if (isPreferredSecondary) status = 'preferred';
            else status = 'blocked';
          }

          return (
            <motion.div
              key={node.id}
              animate={{
                scale: status === 'blocked' ? 0.95 : status === 'best' ? 1.08 : 1,
                opacity: status === 'blocked' ? 0.4 : 1,
              }}
              transition={{ duration: 0.3 }}
              className="relative"
            >
              <div
                className={`w-36 h-36 rounded-lg border-2 flex flex-col items-center justify-center transition-all ${
                  status === 'best'
                    ? 'bg-[#84CC16]/30 border-[#84CC16] shadow-lg shadow-[#84CC16]/50'
                    : status === 'preferred'
                      ? 'bg-blue-500/20 border-blue-500'
                      : status === 'acceptable'
                        ? 'bg-harbor-surface border-[#84CC16]/50'
                        : 'bg-red-500/10 border-red-500/50'
                }`}
              >
                <div className="text-3xl mb-2">🖥️</div>
                <div className="text-sm font-medium text-harbor-text">{node.name}</div>
                <div className="text-[9px] text-harbor-muted mt-1 text-center">
                  <div>{node.disktype.toUpperCase()}</div>
                  <div>{node.region}</div>
                </div>
              </div>

              {status === 'best' && (
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="absolute -top-2 -right-2 w-10 h-10 bg-[#84CC16] rounded-full flex flex-col items-center justify-center"
                >
                  <div className="text-lg">⭐</div>
                  <div className="text-[8px] font-bold text-black">100</div>
                </motion.div>
              )}

              {status === 'preferred' && mode === 'preferred' && (
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="absolute -top-2 -right-2 w-10 h-10 bg-blue-500 rounded-full flex flex-col items-center justify-center"
                >
                  <div className="text-lg">✓</div>
                  <div className="text-[8px] font-bold text-white">50</div>
                </motion.div>
              )}

              {status === 'blocked' && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="absolute inset-0 flex items-center justify-center"
                >
                  <div className="text-5xl text-red-500">✗</div>
                </motion.div>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Legend */}
      <div className="absolute bottom-8 left-0 right-0 flex justify-center gap-6 text-xs">
        {mode === 'required' && (
          <>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-[#84CC16]/50 border border-[#84CC16] rounded"></div>
              <span className="text-harbor-muted">Acceptable (meets required)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-red-500/30 border border-red-500 rounded"></div>
              <span className="text-harbor-muted">Blocked (fails required)</span>
            </div>
          </>
        )}
        {mode === 'preferred' && (
          <>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-[#84CC16]/50 border border-[#84CC16] rounded"></div>
              <span className="text-harbor-muted">Best (req + pref, weight 100)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-blue-500/50 border border-blue-500 rounded"></div>
              <span className="text-harbor-muted">OK (req only, weight 50)</span>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
