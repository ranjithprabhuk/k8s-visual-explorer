import { motion } from 'motion/react';
import { useState, useEffect } from 'react';

const pods = [
  { name: 'web-a', color: '#3B82F6' },
  { name: 'web-b', color: '#3B82F6' },
  { name: 'web-c', color: '#3B82F6' },
];

export function KubeProxyAnimation() {
  const [activePod, setActivePod] = useState(0);
  const [packetVisible, setPacketVisible] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setPacketVisible(true);
      setTimeout(() => {
        setActivePod((prev) => (prev + 1) % pods.length);
        setPacketVisible(false);
      }, 800);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-4 gap-5">
      {/* Traffic cop */}
      <motion.div
        className="text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <motion.div
          className="text-3xl mb-1"
          animate={{ rotateY: [0, 180, 360] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'linear' as const }}
        >
          👮
        </motion.div>
        <div className="text-xs font-bold text-pink-400">kube-proxy</div>
        <div className="text-[10px] text-harbor-muted">Traffic Director</div>
      </motion.div>

      {/* Service VIP */}
      <motion.div
        className="flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        <div className="border border-pink-500/30 bg-pink-500/10 rounded-lg px-4 py-2 text-center">
          <div className="text-[10px] font-bold text-pink-400">
            Service: web-service
          </div>
          <div className="text-[9px] text-harbor-muted font-mono">
            10.96.0.100:80
          </div>
        </div>

        {/* Packet animation */}
        {packetVisible && (
          <motion.div
            className="w-3 h-3 rounded-full bg-yellow-400"
            initial={{ y: -10, opacity: 0 }}
            animate={{ y: 10, opacity: [0, 1, 1, 0] }}
            transition={{ duration: 0.6 }}
          />
        )}

        {/* iptables rules visualization */}
        <div className="flex items-center gap-1 text-[8px] text-harbor-muted">
          <span>iptables:</span>
          <span className="font-mono">
            10.96.0.100 → random({pods.map((p) => p.name).join(', ')})
          </span>
        </div>
      </motion.div>

      {/* Target pods */}
      <div className="flex items-center gap-3">
        {pods.map((pod, i) => (
          <motion.div
            key={pod.name}
            className="flex flex-col items-center gap-1"
            initial={{ opacity: 0, y: 10 }}
            animate={{
              opacity: 1,
              y: 0,
              scale: activePod === i ? 1.1 : 1,
            }}
            transition={{ delay: 0.5 + i * 0.1 }}
          >
            <motion.div
              className="w-14 h-14 rounded-lg border flex items-center justify-center"
              style={{
                borderColor:
                  activePod === i ? `${pod.color}` : `${pod.color}40`,
                backgroundColor:
                  activePod === i ? `${pod.color}20` : `${pod.color}08`,
              }}
              animate={{
                boxShadow:
                  activePod === i
                    ? `0 0 12px ${pod.color}40`
                    : '0 0 0 transparent',
              }}
            >
              <span className="text-lg">📦</span>
            </motion.div>
            <span className="text-[9px] text-harbor-muted">{pod.name}</span>
            {activePod === i && (
              <motion.span
                className="text-[8px] text-state-running"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                ← traffic
              </motion.span>
            )}
          </motion.div>
        ))}
      </div>

      <motion.p
        className="text-[10px] text-harbor-muted"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        kube-proxy load-balances traffic across backing pods via iptables/IPVS
        rules
      </motion.p>
    </div>
  );
}
