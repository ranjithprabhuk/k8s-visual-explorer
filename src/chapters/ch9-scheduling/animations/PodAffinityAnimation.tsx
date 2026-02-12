import { useState } from 'react';
import { motion } from 'motion/react';

interface Pod {
  id: string;
  label: string;
  zone: string;
  x: number;
  y: number;
}

const existingPods: Pod[] = [
  { id: '1', label: 'frontend', zone: 'zone-a', x: 100, y: 150 },
  { id: '2', label: 'frontend', zone: 'zone-a', x: 180, y: 150 },
  { id: '3', label: 'backend', zone: 'zone-b', x: 320, y: 150 },
  { id: '4', label: 'cache', zone: 'zone-c', x: 460, y: 150 },
];

type TopologyKey = 'zone' | 'node';

export function PodAffinityAnimation() {
  const [topologyKey, setTopologyKey] = useState<TopologyKey>('zone');
  const [showConnections, setShowConnections] = useState(false);

  // New pod wants to be near frontend pods
  const targetPods = existingPods.filter((p) => p.label === 'frontend');
  const targetZone = targetPods[0]?.zone || 'zone-a';

  // Calculate new pod position based on topology
  const newPodPosition = topologyKey === 'zone'
    ? { x: 140, y: 220 } // Same zone as frontend
    : { x: 140, y: 180 }; // Same node (closer)

  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-harbor-bg to-harbor-surface p-8">
      {/* Topology key selector */}
      <div className="absolute top-8 right-8 flex flex-col gap-2">
        <button
          onClick={() => setTopologyKey('zone')}
          className={`text-[10px] px-3 py-1 rounded-full transition-colors ${
            topologyKey === 'zone'
              ? 'bg-[#84CC16] text-black font-medium'
              : 'bg-harbor-border/50 text-harbor-muted hover:bg-harbor-border'
          }`}
        >
          topology: zone
        </button>
        <button
          onClick={() => setTopologyKey('node')}
          className={`text-[10px] px-3 py-1 rounded-full transition-colors ${
            topologyKey === 'node'
              ? 'bg-[#84CC16] text-black font-medium'
              : 'bg-harbor-border/50 text-harbor-muted hover:bg-harbor-border'
          }`}
        >
          topology: hostname
        </button>
        <button
          onClick={() => setShowConnections(!showConnections)}
          className="text-[10px] px-3 py-1 rounded-full bg-harbor-border/50 text-harbor-muted hover:bg-harbor-border transition-colors"
        >
          {showConnections ? 'Hide' : 'Show'} Links
        </button>
      </div>

      {/* Zone labels */}
      <div className="absolute top-16 left-8 right-8 flex justify-around">
        <div className="text-xs text-harbor-muted bg-harbor-surface/50 px-3 py-1 rounded border border-harbor-border">
          Zone A
        </div>
        <div className="text-xs text-harbor-muted bg-harbor-surface/50 px-3 py-1 rounded border border-harbor-border">
          Zone B
        </div>
        <div className="text-xs text-harbor-muted bg-harbor-surface/50 px-3 py-1 rounded border border-harbor-border">
          Zone C
        </div>
      </div>

      {/* Connection lines */}
      {showConnections && (
        <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 0 }}>
          {targetPods.map((pod) => (
            <motion.line
              key={pod.id}
              x1={newPodPosition.x + 28}
              y1={newPodPosition.y + 28}
              x2={pod.x + 28}
              y2={pod.y + 28}
              stroke="#84CC16"
              strokeWidth="2"
              strokeDasharray="5,5"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.6 }}
              transition={{ duration: 0.5 }}
            />
          ))}
        </svg>
      )}

      {/* Existing pods */}
      {existingPods.map((pod) => {
        const isTarget = pod.label === 'frontend';
        return (
          <motion.div
            key={pod.id}
            initial={{ opacity: 0, scale: 0 }}
            animate={{
              opacity: 1,
              scale: isTarget ? 1.05 : 1,
            }}
            style={{
              position: 'absolute',
              left: pod.x,
              top: pod.y,
            }}
          >
            <div
              className={`w-14 h-14 rounded-lg border-2 flex flex-col items-center justify-center ${
                isTarget
                  ? 'bg-[#84CC16]/20 border-[#84CC16]'
                  : 'bg-harbor-surface border-harbor-border'
              }`}
            >
              <div className="text-xl">
                {pod.label === 'frontend' ? '🌐' : pod.label === 'backend' ? '⚙️' : '💾'}
              </div>
              <div className="text-[8px] text-harbor-muted mt-0.5">{pod.label}</div>
            </div>
            {isTarget && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="absolute -top-1 -right-1 w-4 h-4 bg-[#84CC16] rounded-full flex items-center justify-center text-[10px]"
              >
                ✓
              </motion.div>
            )}
          </motion.div>
        );
      })}

      {/* New pod with affinity */}
      <motion.div
        key={topologyKey}
        initial={{ opacity: 0, y: -50, scale: 0 }}
        animate={{
          opacity: 1,
          y: 0,
          scale: 1,
        }}
        transition={{ delay: 0.3 }}
        style={{
          position: 'absolute',
          left: newPodPosition.x,
          top: newPodPosition.y,
        }}
      >
        <div className="relative">
          <div className="w-14 h-14 bg-[#84CC16]/30 border-2 border-[#84CC16] rounded-lg flex flex-col items-center justify-center shadow-lg shadow-[#84CC16]/50">
            <div className="text-xl">📦</div>
            <div className="text-[7px] text-harbor-muted mt-0.5">new</div>
          </div>
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.5 }}
            className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 whitespace-nowrap text-[8px] bg-harbor-surface border border-[#84CC16] rounded px-2 py-1"
          >
            podAffinity: frontend
          </motion.div>
        </div>
      </motion.div>

      {/* Info panel */}
      <div className="absolute bottom-8 left-0 right-0 text-center">
        <motion.div
          key={topologyKey}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-sm text-harbor-muted"
        >
          {topologyKey === 'zone' && (
            <>
              New pod placed in <span className="text-[#84CC16] font-medium">{targetZone}</span> (same zone as frontend pods)
            </>
          )}
          {topologyKey === 'node' && (
            <>
              New pod co-located on <span className="text-[#84CC16] font-medium">same node</span> as frontend pods
            </>
          )}
        </motion.div>
      </div>
    </div>
  );
}
