import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface Pod {
  id: string;
  name: string;
  priority: number;
  priorityClass: string;
  status: 'running' | 'incoming' | 'evicted' | 'scheduled';
  nodePosition: number;
}

const initialPods: Pod[] = [
  { id: '1', name: 'app-1', priority: 0, priorityClass: 'Default', status: 'running', nodePosition: 0 },
  { id: '2', name: 'app-2', priority: 100, priorityClass: 'Low', status: 'running', nodePosition: 1 },
  { id: '3', name: 'app-3', priority: 500, priorityClass: 'Default', status: 'running', nodePosition: 2 },
  { id: '4', name: 'app-4', priority: 750, priorityClass: 'High', status: 'running', nodePosition: 3 },
];

export function PodPriorityAnimation() {
  const [pods, setPods] = useState<Pod[]>(initialPods);
  const [vipArrived, setVipArrived] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => {
    startSequence();
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const startSequence = () => {
    setPods(initialPods);
    setVipArrived(false);

    // VIP pod arrives
    timerRef.current = setTimeout(() => {
      const vipPod: Pod = {
        id: 'vip',
        name: 'critical-app',
        priority: 1000,
        priorityClass: 'Critical',
        status: 'incoming',
        nodePosition: -1,
      };
      setPods((prev) => [...prev, vipPod]);
      setVipArrived(true);

      // Find lowest priority pod to evict (app-1 with priority 0)
      timerRef.current = setTimeout(() => {
        setPods((prev) =>
          prev.map((p) => {
            if (p.id === '1') return { ...p, status: 'evicted' as const };
            if (p.id === 'vip') return { ...p, status: 'scheduled' as const, nodePosition: 0 };
            return p;
          })
        );

        // Clean up evicted pod and restart
        timerRef.current = setTimeout(() => {
          setPods((prev) => prev.filter((p) => p.status !== 'evicted'));

          timerRef.current = setTimeout(() => {
            startSequence();
          }, 2000);
        }, 2000);
      }, 1500);
    }, 1000);
  };

  const getPriorityColor = (priorityClass: string) => {
    switch (priorityClass) {
      case 'Critical':
        return '#84CC16';
      case 'High':
        return '#3B82F6';
      case 'Default':
        return '#6B7280';
      case 'Low':
        return '#9CA3AF';
      default:
        return '#6B7280';
    }
  };

  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-harbor-bg to-harbor-surface p-8">
      {/* Priority ladder */}
      <div className="absolute left-8 top-1/2 transform -translate-y-1/2 flex flex-col-reverse gap-4">
        {['Low (100)', 'Default (500)', 'High (750)', 'Critical (1000)'].map((label, index) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="text-xs text-harbor-muted text-right pr-4 border-r-2 border-harbor-border"
          >
            {label}
          </motion.div>
        ))}
      </div>

      {/* Node (cluster) */}
      <div className="relative">
        <div className="w-80 h-64 bg-harbor-surface border-2 border-harbor-border rounded-lg flex flex-col">
          {/* Node header */}
          <div className="p-3 border-b border-harbor-border flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="text-2xl">🖥️</div>
              <div>
                <div className="text-sm font-medium">Node 1</div>
                <div className="text-[9px] text-harbor-muted">4/4 pods (full)</div>
              </div>
            </div>
            {vipArrived && (
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-[9px] text-yellow-500 bg-yellow-500/10 px-2 py-1 rounded"
              >
                Preemption needed
              </motion.div>
            )}
          </div>

          {/* Pod slots */}
          <div className="flex-1 p-3 flex flex-col gap-2">
            {[0, 1, 2, 3].map((position) => {
              const podInSlot = pods.find(
                (p) => p.nodePosition === position && (p.status === 'running' || p.status === 'scheduled')
              );

              return (
                <div
                  key={position}
                  className="relative h-12 bg-harbor-bg rounded border border-harbor-border flex items-center px-2"
                >
                  <AnimatePresence mode="wait">
                    {podInSlot ? (
                      <motion.div
                        key={podInSlot.id}
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0, opacity: 0, x: 50 }}
                        className="flex items-center gap-2 flex-1"
                      >
                        <div
                          className="w-8 h-8 rounded border-2 flex items-center justify-center text-sm"
                          style={{
                            borderColor: getPriorityColor(podInSlot.priorityClass),
                            backgroundColor: `${getPriorityColor(podInSlot.priorityClass)}20`,
                          }}
                        >
                          {podInSlot.priorityClass === 'Critical' ? '👑' : '📦'}
                        </div>
                        <div className="flex-1">
                          <div className="text-xs font-medium">{podInSlot.name}</div>
                          <div className="text-[9px] text-harbor-muted">
                            {podInSlot.priorityClass} ({podInSlot.priority})
                          </div>
                        </div>
                        {podInSlot.status === 'scheduled' && (
                          <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="text-[#84CC16] text-xs font-medium"
                          >
                            ✓ New
                          </motion.div>
                        )}
                      </motion.div>
                    ) : (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="text-[9px] text-harbor-muted italic"
                      >
                        Empty slot
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* VIP pod arriving */}
      <AnimatePresence>
        {pods.find((p) => p.id === 'vip' && p.status === 'incoming') && (
          <motion.div
            initial={{ x: -200, y: 0, opacity: 0 }}
            animate={{ x: -150, y: 0, opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute left-1/2 top-1/2 transform -translate-y-1/2"
          >
            <div className="relative">
              <div
                className="w-20 h-20 rounded-lg border-2 flex flex-col items-center justify-center shadow-lg"
                style={{
                  borderColor: getPriorityColor('Critical'),
                  backgroundColor: `${getPriorityColor('Critical')}30`,
                }}
              >
                <div className="text-3xl">👑</div>
                <div className="text-[8px] text-harbor-muted mt-1">VIP Pod</div>
              </div>
              <motion.div
                animate={{ y: [0, -5, 0] }}
                transition={{ repeat: Infinity, duration: 1 }}
                className="absolute -top-8 left-1/2 transform -translate-x-1/2 whitespace-nowrap text-[9px] bg-[#84CC16]/20 border border-[#84CC16] rounded px-2 py-1"
              >
                Priority: 1000
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Evicted pod */}
      <AnimatePresence>
        {pods.find((p) => p.status === 'evicted') && (
          <motion.div
            initial={{ x: 0, y: 0, opacity: 1 }}
            animate={{ x: 150, y: -50, opacity: 0, rotate: 45 }}
            exit={{ opacity: 0 }}
            className="absolute left-1/2 top-1/2 transform -translate-y-1/2"
          >
            <div className="relative">
              <div className="w-16 h-16 rounded-lg border-2 border-red-500 bg-red-500/20 flex flex-col items-center justify-center">
                <div className="text-2xl">📦</div>
              </div>
              <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 whitespace-nowrap text-[9px] text-red-400">
                Evicted
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Status message */}
      <div className="absolute bottom-8 left-0 right-0 text-center">
        <AnimatePresence mode="wait">
          {!vipArrived && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="text-sm text-harbor-muted"
            >
              Node is full with 4 pods running
            </motion.div>
          )}
          {vipArrived && pods.find((p) => p.id === 'vip' && p.status === 'incoming') && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="text-sm text-[#84CC16]"
            >
              Critical pod needs resources - finding victim...
            </motion.div>
          )}
          {pods.find((p) => p.id === 'vip' && p.status === 'scheduled') && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="text-sm text-[#84CC16] font-medium"
            >
              ✓ Critical pod scheduled, lowest priority pod evicted
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
