import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect, useRef } from 'react';

type PacketState = {
  id: number;
  from: 'external' | 'app' | 'db';
  to: 'app' | 'db';
  allowed: boolean;
};

export function NetworkPolicyAnimation() {
  const [policyEnabled, setPolicyEnabled] = useState(false);
  const [packets, setPackets] = useState<PacketState[]>([]);
  const packetIdRef = useRef(0);

  useEffect(() => {
    const interval = setInterval(() => {
      // Random packet generation
      const scenarios: Array<{ from: PacketState['from']; to: PacketState['to'] }> = [
        { from: 'external', to: 'app' },
        { from: 'app', to: 'db' },
        { from: 'external', to: 'db' },
      ];
      const scenario = scenarios[Math.floor(Math.random() * scenarios.length)];

      // Policy rules: allow external->app, allow app->db, deny external->db
      let allowed = true;
      if (policyEnabled) {
        if (scenario.from === 'external' && scenario.to === 'db') {
          allowed = false;
        }
      }

      const newPacket: PacketState = {
        id: packetIdRef.current++,
        from: scenario.from,
        to: scenario.to,
        allowed,
      };
      setPackets((prev) => [...prev, newPacket]);

      setTimeout(() => {
        setPackets((prev) => prev.filter((p) => p.id !== newPacket.id));
      }, 2000);
    }, 1500);

    return () => clearInterval(interval);
  }, [policyEnabled]);

  const getPodPosition = (pod: 'app' | 'db') => {
    return pod === 'app' ? { x: 220, y: 140 } : { x: 220, y: 220 };
  };

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-4 gap-6">
      {/* Namespace Container */}
      <div className="relative">
        <div className="w-96 h-56 rounded-lg border-2 border-harbor-border bg-harbor-border/5 p-4">
          <div className="text-[9px] text-harbor-muted mb-4">Namespace: production</div>

          <div className="flex items-center justify-between">
            {/* External Traffic */}
            <div className="flex flex-col items-center gap-2">
              <motion.div
                className="w-12 h-12 rounded-lg bg-harbor-border/30 border border-harbor-border flex items-center justify-center"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <span className="text-lg">🌐</span>
              </motion.div>
              <span className="text-[8px] text-harbor-muted">External</span>
            </div>

            {/* Pods with Policy Barrier */}
            <div className="relative flex flex-col gap-8">
              {/* Network Policy Barrier */}
              <AnimatePresence>
                {policyEnabled && (
                  <motion.div
                    className="absolute -left-12 top-0 bottom-0 w-1 bg-pink-500/50"
                    initial={{ opacity: 0, scaleY: 0 }}
                    animate={{ opacity: 1, scaleY: 1 }}
                    exit={{ opacity: 0, scaleY: 0 }}
                    style={{ originY: 0.5 }}
                  >
                    <div className="absolute top-1/2 -translate-y-1/2 -left-8 text-[8px] text-pink-400 -rotate-90 whitespace-nowrap">
                      🛡️ Policy
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* App Pod */}
              <motion.div
                className="flex items-center gap-3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
              >
                <div className="flex flex-col items-center gap-1">
                  <motion.div
                    className="w-16 h-16 rounded-lg bg-harbor-border/30 border border-harbor-border flex flex-col items-center justify-center"
                    animate={
                      packets.some((p) => p.to === 'app')
                        ? {
                            scale: [1, 1.1, 1],
                            borderColor: packets.some((p) => p.to === 'app' && !p.allowed)
                              ? '#EF4444'
                              : '#10B981',
                          }
                        : {}
                    }
                    transition={{ duration: 0.3 }}
                  >
                    <span className="text-xl">🚀</span>
                    <span className="text-[7px] text-harbor-muted">app</span>
                  </motion.div>
                  <span className="text-[7px] text-harbor-muted font-mono">:3000</span>
                </div>

                {/* Ingress Label */}
                <AnimatePresence>
                  {policyEnabled && (
                    <motion.div
                      className="bg-green-500/20 border border-green-500 rounded px-2 py-1 text-[7px] text-green-400"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                    >
                      ✓ Ingress: all
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>

              {/* DB Pod */}
              <motion.div
                className="flex items-center gap-3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
              >
                <div className="flex flex-col items-center gap-1">
                  <motion.div
                    className="w-16 h-16 rounded-lg bg-harbor-border/30 border border-harbor-border flex flex-col items-center justify-center"
                    animate={
                      packets.some((p) => p.to === 'db')
                        ? {
                            scale: [1, 1.1, 1],
                            borderColor: packets.some((p) => p.to === 'db' && !p.allowed)
                              ? '#EF4444'
                              : '#10B981',
                          }
                        : {}
                    }
                    transition={{ duration: 0.3 }}
                  >
                    <span className="text-xl">💾</span>
                    <span className="text-[7px] text-harbor-muted">db</span>
                  </motion.div>
                  <span className="text-[7px] text-harbor-muted font-mono">:5432</span>
                </div>

                {/* Ingress Label */}
                <AnimatePresence>
                  {policyEnabled && (
                    <motion.div
                      className="bg-pink-500/20 border border-pink-500 rounded px-2 py-1 text-[7px] text-pink-400"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                    >
                      ✓ Ingress: app only
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Animated Packets */}
        <div className="absolute inset-0 pointer-events-none">
          <AnimatePresence>
            {packets.map((packet) => {
              const startPos =
                packet.from === 'external' ? { x: 80, y: 180 } : getPodPosition('app');
              const endPos = getPodPosition(packet.to);

              return (
                <motion.div
                  key={packet.id}
                  className={`absolute w-2.5 h-2.5 rounded-full ${
                    packet.allowed ? 'bg-green-500' : 'bg-red-500'
                  }`}
                  initial={{ x: startPos.x, y: startPos.y, opacity: 1 }}
                  animate={
                    packet.allowed
                      ? { x: endPos.x, y: endPos.y, opacity: 0 }
                      : {
                          x: [startPos.x, (startPos.x + endPos.x) / 2, startPos.x],
                          y: [startPos.y, (startPos.y + endPos.y) / 2, startPos.y],
                          opacity: [1, 1, 0],
                        }
                  }
                  exit={{ opacity: 0 }}
                  transition={{ duration: packet.allowed ? 1.5 : 1 }}
                />
              );
            })}
          </AnimatePresence>
        </div>
      </div>

      {/* Control Button */}
      <button
        onClick={() => setPolicyEnabled(!policyEnabled)}
        className="text-[10px] px-3 py-1 rounded-full bg-harbor-border/50 text-harbor-muted hover:bg-harbor-border transition-colors"
      >
        {policyEnabled ? '🛡️ Disable Policy' : '🔓 Enable Policy'}
      </button>

      {/* Status */}
      <div className="flex items-center gap-2 text-[9px]">
        <motion.div
          className="w-2 h-2 rounded-full"
          animate={{ backgroundColor: policyEnabled ? '#EC4899' : '#64748b' }}
        />
        <span className="text-harbor-muted">
          {policyEnabled
            ? 'Policy Active: DB accepts traffic from app only'
            : 'No Policy: All traffic allowed'}
        </span>
      </div>

      <motion.p
        className="text-[10px] text-harbor-muted text-center max-w-md"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        NetworkPolicies control ingress and egress traffic to pods. They act as a firewall, allowing you to segment traffic based on labels and ports.
      </motion.p>
    </div>
  );
}
