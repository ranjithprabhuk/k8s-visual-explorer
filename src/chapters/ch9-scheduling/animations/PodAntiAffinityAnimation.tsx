import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface Pod {
  id: string;
  nodeId: string;
  x: number;
  y: number;
}

interface Node {
  id: string;
  name: string;
  x: number;
  y: number;
}

const nodes: Node[] = [
  { id: '1', name: 'Node 1', x: 80, y: 150 },
  { id: '2', name: 'Node 2', x: 240, y: 150 },
  { id: '3', name: 'Node 3', x: 400, y: 150 },
];

export function PodAntiAffinityAnimation() {
  const [pods, setPods] = useState<Pod[]>([]);
  const [isPlacing, setIsPlacing] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => {
    startPlacement();
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const startPlacement = () => {
    setPods([]);
    setIsPlacing(true);

    // Place first replica on node 1
    timerRef.current = setTimeout(() => {
      setPods([{ id: '1', nodeId: '1', x: 80, y: 150 }]);

      // Place second replica on node 2 (different from node 1)
      timerRef.current = setTimeout(() => {
        setPods((prev) => [...prev, { id: '2', nodeId: '2', x: 240, y: 150 }]);

        // Place third replica on node 3 (different from node 1 & 2)
        timerRef.current = setTimeout(() => {
          setPods((prev) => [...prev, { id: '3', nodeId: '3', x: 400, y: 150 }]);
          setIsPlacing(false);

          // Restart after delay
          timerRef.current = setTimeout(() => {
            startPlacement();
          }, 3000);
        }, 1500);
      }, 1500);
    }, 500);
  };

  const reset = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    startPlacement();
  };

  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-harbor-bg to-harbor-surface p-8">
      {/* Title */}
      <div className="absolute top-8 left-8">
        <div className="text-sm font-semibold text-[#84CC16] mb-1">Pod Anti-Affinity</div>
        <div className="text-xs text-harbor-muted max-w-[250px]">
          Replicas spread across different nodes for high availability
        </div>
      </div>

      {/* Reset button */}
      <button
        onClick={reset}
        className="absolute top-8 right-8 text-[10px] px-3 py-1 rounded-full bg-harbor-border/50 text-harbor-muted hover:bg-harbor-border transition-colors"
      >
        Restart
      </button>

      {/* Nodes */}
      <div className="flex gap-16 items-center">
        {nodes.map((node) => {
          const podsOnNode = pods.filter((p) => p.nodeId === node.id);
          return (
            <motion.div
              key={node.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="relative"
            >
              <div
                className={`w-32 h-32 rounded-lg border-2 flex flex-col items-center justify-center transition-all ${
                  podsOnNode.length > 0
                    ? 'bg-[#84CC16]/20 border-[#84CC16]'
                    : 'bg-harbor-surface border-harbor-border'
                }`}
              >
                <div className="text-3xl mb-2">🖥️</div>
                <div className="text-sm font-medium text-harbor-text">{node.name}</div>
                <div className="text-[10px] text-harbor-muted mt-1">
                  {podsOnNode.length} pod{podsOnNode.length !== 1 ? 's' : ''}
                </div>
              </div>

              {/* Pods on this node */}
              <AnimatePresence>
                {podsOnNode.map((pod, index) => (
                  <motion.div
                    key={pod.id}
                    initial={{ opacity: 0, scale: 0, y: -100 }}
                    animate={{
                      opacity: 1,
                      scale: 1,
                      y: 0,
                    }}
                    exit={{ opacity: 0, scale: 0 }}
                    transition={{
                      type: 'spring',
                      stiffness: 200,
                      damping: 20,
                    }}
                    className="absolute top-2 left-2"
                    style={{
                      transform: `translate(${index * 8}px, ${index * 8}px)`,
                    }}
                  >
                    <div className="w-12 h-12 bg-[#84CC16]/30 border-2 border-[#84CC16] rounded-lg flex items-center justify-center shadow-lg">
                      <div className="text-lg">📦</div>
                    </div>
                    <div className="absolute -top-1 -right-1 w-5 h-5 bg-[#84CC16] rounded-full flex items-center justify-center text-[9px] font-bold text-black">
                      {pod.id}
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>

              {/* Separation shield icon */}
              {podsOnNode.length === 1 && !isPlacing && (
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3 }}
                  className="absolute -bottom-8 left-1/2 transform -translate-x-1/2"
                >
                  <div className="text-2xl">🛡️</div>
                </motion.div>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Anti-affinity rule display */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="absolute bottom-16 left-1/2 transform -translate-x-1/2 bg-harbor-surface border border-[#84CC16]/50 rounded-lg px-4 py-2 text-center"
      >
        <div className="text-[10px] text-[#84CC16] font-medium mb-1">
          podAntiAffinity Rule
        </div>
        <div className="text-[9px] text-harbor-muted">
          labelSelector: app=web
        </div>
        <div className="text-[9px] text-harbor-muted">
          topologyKey: kubernetes.io/hostname
        </div>
      </motion.div>

      {/* Status message */}
      <div className="absolute bottom-8 left-0 right-0 text-center">
        <motion.div
          key={pods.length}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-sm text-harbor-muted"
        >
          {pods.length === 0 && 'Starting deployment...'}
          {pods.length === 1 && 'Replica 1 placed on Node 1'}
          {pods.length === 2 && 'Replica 2 placed on Node 2 (avoiding Node 1)'}
          {pods.length === 3 && (
            <span className="text-[#84CC16]">
              ✓ All replicas spread across different nodes
            </span>
          )}
        </motion.div>
      </div>
    </div>
  );
}
