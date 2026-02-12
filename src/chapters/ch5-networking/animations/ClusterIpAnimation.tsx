import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect, useRef } from 'react';

type PacketState = {
  id: number;
  targetPod: number;
  progress: number;
};

export function ClusterIpAnimation() {
  const [packets, setPackets] = useState<PacketState[]>([]);
  const [activeRound, setActiveRound] = useState(0);
  const packetIdRef = useRef(0);

  useEffect(() => {
    const interval = setInterval(() => {
      const targetPod = Math.floor(Math.random() * 3);
      const newPacket: PacketState = {
        id: packetIdRef.current++,
        targetPod,
        progress: 0,
      };
      setPackets((prev) => [...prev, newPacket]);
      setActiveRound((prev) => prev + 1);

      setTimeout(() => {
        setPackets((prev) => prev.filter((p) => p.id !== newPacket.id));
      }, 2000);
    }, 1200);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-4 gap-6">
      <div className="flex items-center justify-between w-full max-w-md gap-8">
        {/* Client */}
        <div className="flex flex-col items-center gap-2">
          <motion.div
            className="w-12 h-12 rounded-lg bg-harbor-border/30 border border-harbor-border flex items-center justify-center"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 1.2, repeat: Infinity }}
          >
            <span className="text-lg">💻</span>
          </motion.div>
          <span className="text-[8px] text-harbor-muted">Client</span>
        </div>

        {/* Service */}
        <div className="flex flex-col items-center gap-2 relative">
          <motion.div
            className="w-16 h-16 rounded-lg bg-pink-500/20 border-2 border-pink-500 flex flex-col items-center justify-center relative"
            animate={{ borderColor: ['#EC4899', '#F472B6', '#EC4899'] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <span className="text-xl">🚌</span>
            <span className="text-[7px] text-pink-400 font-mono">ClusterIP</span>
          </motion.div>
          <span className="text-[8px] text-harbor-muted">Service</span>
          <span className="text-[7px] text-pink-400 font-mono">10.96.0.10</span>
        </div>

        {/* Pods */}
        <div className="flex flex-col gap-3">
          {[0, 1, 2].map((podIndex) => (
            <motion.div
              key={podIndex}
              className="flex items-center gap-2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: podIndex * 0.2 }}
            >
              <motion.div
                className="w-10 h-10 rounded-md bg-harbor-border/30 border border-harbor-border flex items-center justify-center"
                animate={
                  packets.some((p) => p.targetPod === podIndex)
                    ? { scale: [1, 1.15, 1], borderColor: ['#64748b', '#EC4899', '#64748b'] }
                    : {}
                }
                transition={{ duration: 0.3 }}
              >
                <span className="text-sm">📦</span>
              </motion.div>
              <span className="text-[7px] text-harbor-muted font-mono">Pod {podIndex + 1}</span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Animated Packets */}
      <div className="absolute inset-0 pointer-events-none">
        <AnimatePresence>
          {packets.map((packet) => {
            const podY = 140 + packet.targetPod * 52;
            return (
              <motion.div
                key={packet.id}
                className="absolute w-2 h-2 rounded-full bg-pink-500"
                initial={{ x: 120, y: 160 }}
                animate={{
                  x: [120, 220, 280],
                  y: [160, 160, podY],
                }}
                exit={{ opacity: 0 }}
                transition={{ duration: 2, ease: 'easeInOut' }}
              />
            );
          })}
        </AnimatePresence>
      </div>

      {/* Stats */}
      <div className="flex gap-4 text-[9px] text-harbor-muted">
        <span>🔄 Round-robin: {activeRound}</span>
        <span>📊 Load balanced</span>
      </div>

      <motion.p
        className="text-[10px] text-harbor-muted text-center max-w-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        ClusterIP provides a stable internal IP. Traffic is load-balanced across healthy pods using round-robin or random selection.
      </motion.p>
    </div>
  );
}
