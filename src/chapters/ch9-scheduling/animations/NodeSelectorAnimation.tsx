import { useState } from 'react';
import { motion } from 'motion/react';

interface Node {
  id: string;
  name: string;
  label: string;
  icon: string;
}

const nodes: Node[] = [
  { id: '1', name: 'Node 1', label: 'ssd', icon: '💿' },
  { id: '2', name: 'Node 2', label: 'hdd', icon: '💾' },
  { id: '3', name: 'Node 3', label: 'gpu', icon: '🎮' },
  { id: '4', name: 'Node 4', label: 'ssd', icon: '💿' },
];

type SelectorType = 'ssd' | 'hdd' | 'gpu' | null;

export function NodeSelectorAnimation() {
  const [selector, setSelector] = useState<SelectorType>('ssd');

  const matchingNodes = selector ? nodes.filter((n) => n.label === selector) : [];

  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-harbor-bg to-harbor-surface p-8">
      {/* Pod with nodeSelector */}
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
          {selector && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 whitespace-nowrap text-[10px] bg-[#84CC16]/20 border border-[#84CC16] rounded px-2 py-1"
            >
              disktype={selector}
            </motion.div>
          )}
        </div>
      </motion.div>

      {/* Control buttons */}
      <div className="absolute top-8 right-8 flex flex-col gap-2">
        <button
          onClick={() => setSelector('ssd')}
          className={`text-[10px] px-3 py-1 rounded-full transition-colors ${
            selector === 'ssd'
              ? 'bg-[#84CC16] text-black font-medium'
              : 'bg-harbor-border/50 text-harbor-muted hover:bg-harbor-border'
          }`}
        >
          disktype=ssd
        </button>
        <button
          onClick={() => setSelector('hdd')}
          className={`text-[10px] px-3 py-1 rounded-full transition-colors ${
            selector === 'hdd'
              ? 'bg-[#84CC16] text-black font-medium'
              : 'bg-harbor-border/50 text-harbor-muted hover:bg-harbor-border'
          }`}
        >
          disktype=hdd
        </button>
        <button
          onClick={() => setSelector('gpu')}
          className={`text-[10px] px-3 py-1 rounded-full transition-colors ${
            selector === 'gpu'
              ? 'bg-[#84CC16] text-black font-medium'
              : 'bg-harbor-border/50 text-harbor-muted hover:bg-harbor-border'
          }`}
        >
          hardware=gpu
        </button>
        <button
          onClick={() => setSelector(null)}
          className={`text-[10px] px-3 py-1 rounded-full transition-colors ${
            selector === null
              ? 'bg-[#84CC16] text-black font-medium'
              : 'bg-harbor-border/50 text-harbor-muted hover:bg-harbor-border'
          }`}
        >
          No selector
        </button>
      </div>

      {/* Nodes grid */}
      <div className="grid grid-cols-2 gap-8 mt-8">
        {nodes.map((node) => {
          const isMatching = matchingNodes.some((n) => n.id === node.id);
          const showMatch = selector !== null;

          return (
            <motion.div
              key={node.id}
              animate={{
                scale: isMatching ? 1.05 : showMatch ? 0.95 : 1,
                opacity: showMatch && !isMatching ? 0.4 : 1,
              }}
              transition={{ duration: 0.3 }}
              className="relative"
            >
              <div
                className={`w-32 h-32 rounded-lg border-2 flex flex-col items-center justify-center transition-all ${
                  isMatching
                    ? 'bg-[#84CC16]/30 border-[#84CC16] shadow-lg shadow-[#84CC16]/50'
                    : 'bg-harbor-surface border-harbor-border'
                }`}
              >
                <div className="text-4xl mb-2">{node.icon}</div>
                <div className="text-sm font-medium text-harbor-text">{node.name}</div>
                <div
                  className={`text-[10px] mt-1 px-2 py-0.5 rounded ${
                    isMatching
                      ? 'bg-[#84CC16]/50 text-black font-medium'
                      : 'bg-harbor-border/50 text-harbor-muted'
                  }`}
                >
                  {node.label === 'ssd' && 'disktype=ssd'}
                  {node.label === 'hdd' && 'disktype=hdd'}
                  {node.label === 'gpu' && 'hardware=gpu'}
                </div>
              </div>

              {isMatching && (
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="absolute -top-2 -right-2 w-8 h-8 bg-[#84CC16] rounded-full flex items-center justify-center text-lg"
                >
                  ✓
                </motion.div>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Status message */}
      <div className="absolute bottom-8 left-0 right-0 text-center">
        <motion.div
          key={selector}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-sm text-harbor-muted"
        >
          {selector === null && 'No selector - pod can run on any node'}
          {selector === 'ssd' && `Matching ${matchingNodes.length} nodes with SSD storage`}
          {selector === 'hdd' && `Matching ${matchingNodes.length} node with HDD storage`}
          {selector === 'gpu' && `Matching ${matchingNodes.length} node with GPU`}
        </motion.div>
      </div>
    </div>
  );
}
