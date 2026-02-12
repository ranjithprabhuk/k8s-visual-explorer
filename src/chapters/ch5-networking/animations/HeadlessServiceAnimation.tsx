import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';

type DnsLookup = {
  id: number;
  stage: 'query' | 'resolve' | 'connect';
  targetPod: number;
};

export function HeadlessServiceAnimation() {
  const [lookups, setLookups] = useState<DnsLookup[]>([]);
  const [lookupId, setLookupId] = useState(0);
  const [showRecords, setShowRecords] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      const targetPod = Math.floor(Math.random() * 3);
      const newLookup: DnsLookup = {
        id: lookupId,
        stage: 'query',
        targetPod,
      };
      setLookups((prev) => [...prev, newLookup]);
      setLookupId((prev) => prev + 1);
      setShowRecords(true);

      setTimeout(() => {
        setLookups((prev) =>
          prev.map((l) => (l.id === newLookup.id ? { ...l, stage: 'resolve' } : l))
        );
      }, 800);

      setTimeout(() => {
        setLookups((prev) =>
          prev.map((l) => (l.id === newLookup.id ? { ...l, stage: 'connect' } : l))
        );
      }, 1600);

      setTimeout(() => {
        setLookups((prev) => prev.filter((l) => l.id !== newLookup.id));
        setShowRecords(false);
      }, 2800);
    }, 3500);

    return () => clearInterval(interval);
  }, [lookupId]);

  const podIPs = ['10.244.0.5', '10.244.0.6', '10.244.0.7'];

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-4 gap-6">
      <div className="flex items-center gap-6">
        {/* Client */}
        <div className="flex flex-col items-center gap-2">
          <motion.div
            className="w-14 h-14 rounded-lg bg-harbor-border/30 border border-harbor-border flex items-center justify-center"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <span className="text-xl">💻</span>
          </motion.div>
          <span className="text-[8px] text-harbor-muted">Client</span>
        </div>

        {/* DNS Query */}
        <motion.div
          className="text-2xl text-pink-500"
          animate={{ x: [0, 5, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          →
        </motion.div>

        {/* Headless Service (No ClusterIP) */}
        <div className="flex flex-col items-center gap-2 relative">
          <motion.div
            className="w-20 h-20 rounded-lg border-2 border-dashed border-pink-500 bg-pink-500/10 flex flex-col items-center justify-center"
            animate={{
              borderColor: showRecords
                ? ['#EC4899', '#F472B6', '#EC4899']
                : '#EC4899',
            }}
            transition={{ duration: 1.5 }}
          >
            <span className="text-2xl">🔍</span>
            <span className="text-[7px] text-pink-400 font-mono">DNS</span>
          </motion.div>
          <span className="text-[8px] text-harbor-muted">Headless Svc</span>
          <span className="text-[7px] text-pink-400 font-mono">ClusterIP: None</span>

          {/* DNS Records Popup */}
          <AnimatePresence>
            {showRecords && (
              <motion.div
                className="absolute top-full mt-2 bg-harbor-border/90 backdrop-blur-sm border border-pink-500 rounded-lg p-2 w-32 z-10"
                initial={{ opacity: 0, scale: 0.8, y: -10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8, y: -10 }}
              >
                <div className="text-[7px] text-pink-400 mb-1">A Records:</div>
                {podIPs.map((ip, i) => (
                  <div key={i} className="text-[7px] text-harbor-text font-mono">
                    {ip}
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Direct Connection Arrow */}
        <motion.div
          className="text-2xl text-pink-500"
          animate={{ x: [0, 5, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          →
        </motion.div>

        {/* Pods */}
        <div className="flex flex-col gap-3">
          {[0, 1, 2].map((podIndex) => (
            <motion.div
              key={podIndex}
              className="flex items-center gap-2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: podIndex * 0.15 }}
            >
              <motion.div
                className="w-12 h-12 rounded-md bg-harbor-border/30 border border-harbor-border flex flex-col items-center justify-center"
                animate={
                  lookups.some(
                    (l) => l.targetPod === podIndex && l.stage === 'connect'
                  )
                    ? {
                        scale: [1, 1.15, 1],
                        borderColor: ['#64748b', '#EC4899', '#64748b'],
                      }
                    : {}
                }
                transition={{ duration: 0.3 }}
              >
                <span className="text-sm">📦</span>
                <span className="text-[6px] text-harbor-muted font-mono">
                  {podIPs[podIndex]}
                </span>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Info Box */}
      <motion.div
        className="bg-harbor-border/20 border border-harbor-border rounded-lg p-3 max-w-md"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
      >
        <div className="text-[8px] text-harbor-muted mb-1">DNS Lookup Result:</div>
        <div className="font-mono text-[9px] text-pink-400">
          my-service.default.svc.cluster.local
        </div>
        <div className="text-[7px] text-harbor-muted mt-1">
          → Returns all pod IPs (no load balancing)
        </div>
      </motion.div>

      <motion.p
        className="text-[10px] text-harbor-muted text-center max-w-md"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        Headless services (ClusterIP: None) skip load balancing. DNS returns all pod IPs directly. Used for StatefulSets and direct pod discovery.
      </motion.p>
    </div>
  );
}
