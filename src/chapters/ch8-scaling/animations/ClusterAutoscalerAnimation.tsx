import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

type Node = {
  id: number;
  pods: number[];
  capacity: number;
};

export function ClusterAutoscalerAnimation() {
  const [nodes, setNodes] = useState<Node[]>([
    { id: 1, pods: [1, 2, 3], capacity: 4 },
    { id: 2, pods: [4, 5], capacity: 4 },
  ]);
  const [pendingPods, setPendingPods] = useState<number[]>([]);
  const [nextPodId, setNextPodId] = useState(6);
  const [nextNodeId, setNextNodeId] = useState(3);

  const addWorkload = () => {
    const newPods = Array.from({ length: 5 }, (_, i) => nextPodId + i);
    setPendingPods([...pendingPods, ...newPods]);
    setNextPodId(nextPodId + 5);

    setTimeout(() => {
      const newNode: Node = { id: nextNodeId, pods: [], capacity: 4 };
      setNodes([...nodes, newNode]);
      setNextNodeId(nextNodeId + 1);

      setTimeout(() => {
        const updatedNodes = [...nodes, newNode];
        const remainingPending: number[] = [];

        newPods.forEach((podId) => {
          let scheduled = false;
          for (const node of updatedNodes) {
            if (node.pods.length < node.capacity) {
              node.pods.push(podId);
              scheduled = true;
              break;
            }
          }
          if (!scheduled) remainingPending.push(podId);
        });

        setNodes(updatedNodes);
        setPendingPods(remainingPending);
      }, 1000);
    }, 2000);
  };

  const removeWorkload = () => {
    if (nodes.length <= 2) return;

    const targetNode = nodes[nodes.length - 1];
    const podsToRemove = targetNode.pods;

    const updatedNodes = nodes.slice(0, -1);
    setNodes(updatedNodes);
    setPendingPods([...pendingPods, ...podsToRemove]);

    setTimeout(() => {
      setPendingPods([]);
    }, 2000);
  };

  const reset = () => {
    setNodes([
      { id: 1, pods: [1, 2, 3], capacity: 4 },
      { id: 2, pods: [4, 5], capacity: 4 },
    ]);
    setPendingPods([]);
    setNextPodId(6);
    setNextNodeId(3);
  };

  return (
    <div className="w-full h-full flex flex-col items-center justify-center gap-6 p-8">
      <div className="text-center space-y-2">
        <h3 className="text-lg font-semibold text-harbor-text">
          Cluster Autoscaler
        </h3>
        <p className="text-sm text-harbor-muted">
          Automatic node provisioning and removal
        </p>
      </div>

      <div className="flex flex-wrap gap-6 justify-center items-start min-h-[200px]">
        <AnimatePresence>
          {nodes.map((node) => (
            <motion.div
              key={node.id}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="space-y-2"
            >
              <div className="text-xs text-center text-harbor-muted">
                Node {node.id}
              </div>
              <div className="w-40 h-40 rounded-lg bg-harbor-card border-2 border-harbor-border p-3">
                <div className="text-center text-2xl mb-2">🖥️</div>
                <div className="text-[10px] text-center text-harbor-subtle mb-2">
                  {node.pods.length}/{node.capacity} pods
                </div>
                <div className="flex flex-wrap gap-2 justify-center">
                  {node.pods.map((podId) => (
                    <motion.div
                      key={podId}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="w-8 h-8 rounded bg-gradient-to-br from-[#06B6D4] to-[#0891B2] flex items-center justify-center text-xs shadow-sm"
                    >
                      📦
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {pendingPods.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-2"
        >
          <div className="text-xs text-center text-yellow-500">
            Pending Pods (No Capacity)
          </div>
          <div className="flex gap-2 justify-center">
            {pendingPods.map((podId) => (
              <motion.div
                key={podId}
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 1, repeat: Infinity }}
                className="w-10 h-10 rounded bg-yellow-500/20 border border-yellow-500 flex items-center justify-center"
              >
                <div className="text-lg">⏳</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      <div className="flex gap-3">
        <button
          onClick={addWorkload}
          className="text-[10px] px-3 py-1 rounded-full bg-harbor-border/50 text-harbor-muted hover:bg-harbor-border transition-colors disabled:opacity-40"
        >
          Add Workload
        </button>
        <button
          onClick={removeWorkload}
          disabled={nodes.length <= 2}
          className="text-[10px] px-3 py-1 rounded-full bg-harbor-border/50 text-harbor-muted hover:bg-harbor-border transition-colors disabled:opacity-40"
        >
          Remove Workload
        </button>
        <button
          onClick={reset}
          className="text-[10px] px-3 py-1 rounded-full bg-harbor-border/50 text-harbor-muted hover:bg-harbor-border transition-colors disabled:opacity-40"
        >
          Reset
        </button>
      </div>

      <div className="text-xs text-center text-harbor-subtle">
        {pendingPods.length > 0
          ? '📊 Cluster Autoscaler adding new node...'
          : `✓ ${nodes.length} nodes running`}
      </div>
    </div>
  );
}
