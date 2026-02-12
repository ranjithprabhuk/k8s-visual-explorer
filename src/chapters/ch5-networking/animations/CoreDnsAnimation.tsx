import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';

type ResolutionPhase = 'idle' | 'typing' | 'querying' | 'resolved';

export function CoreDnsAnimation() {
  const [phase, setPhase] = useState<ResolutionPhase>('idle');
  const [query, setQuery] = useState('');
  const [resolvedIP, setResolvedIP] = useState('');
  const fullQuery = 'my-service.default.svc.cluster.local';

  useEffect(() => {
    const cycle = setInterval(() => {
      setPhase('typing');
      let charIndex = 0;

      const typeInterval = setInterval(() => {
        if (charIndex <= fullQuery.length) {
          setQuery(fullQuery.slice(0, charIndex));
          charIndex++;
        } else {
          clearInterval(typeInterval);
          setPhase('querying');

          setTimeout(() => {
            setPhase('resolved');
            setResolvedIP('10.96.0.25');
          }, 1200);

          setTimeout(() => {
            setPhase('idle');
            setQuery('');
            setResolvedIP('');
          }, 3000);
        }
      }, 80);

      return () => clearInterval(typeInterval);
    }, 6000);

    return () => clearInterval(cycle);
  }, []);

  const dnsLevels = [
    { label: 'cluster.local', color: 'text-pink-400', active: phase === 'querying' },
    { label: 'svc', color: 'text-pink-400', active: phase === 'querying' },
    { label: 'default', color: 'text-pink-400', active: phase === 'querying' },
    { label: 'my-service', color: 'text-pink-400', active: phase === 'querying' },
  ];

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-4 gap-6">
      {/* Query Input Area */}
      <div className="w-full max-w-md">
        <div className="bg-harbor-border/20 border border-harbor-border rounded-lg p-3">
          <div className="text-[8px] text-harbor-muted mb-2">DNS Query:</div>
          <div className="font-mono text-[11px] text-pink-400 h-5 flex items-center">
            {query}
            {phase === 'typing' && (
              <motion.span
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 0.8, repeat: Infinity }}
              >
                |
              </motion.span>
            )}
          </div>
        </div>
      </div>

      {/* DNS Resolution Flow */}
      <div className="flex items-center gap-6">
        {/* Pod Client */}
        <div className="flex flex-col items-center gap-2">
          <motion.div
            className="w-14 h-14 rounded-lg bg-harbor-border/30 border border-harbor-border flex items-center justify-center"
            animate={phase === 'typing' ? { scale: [1, 1.05, 1] } : {}}
            transition={{ duration: 0.6, repeat: phase === 'typing' ? Infinity : 0 }}
          >
            <span className="text-xl">📦</span>
          </motion.div>
          <span className="text-[8px] text-harbor-muted">Pod</span>
        </div>

        {/* Arrow */}
        <motion.div
          className="text-2xl text-pink-500"
          animate={
            phase === 'querying' ? { x: [0, 10, 0] } : { x: 0 }
          }
          transition={{ duration: 0.8, repeat: phase === 'querying' ? Infinity : 0 }}
        >
          →
        </motion.div>

        {/* CoreDNS */}
        <div className="flex flex-col items-center gap-2">
          <motion.div
            className="w-20 h-20 rounded-lg bg-pink-500/20 border-2 border-pink-500 flex flex-col items-center justify-center gap-1 relative"
            animate={{
              borderColor:
                phase === 'querying'
                  ? ['#EC4899', '#F472B6', '#EC4899']
                  : '#EC4899',
              boxShadow:
                phase === 'querying'
                  ? [
                      '0 0 0 0 rgba(236, 72, 153, 0.4)',
                      '0 0 0 10px rgba(236, 72, 153, 0)',
                    ]
                  : '0 0 0 0 rgba(236, 72, 153, 0)',
            }}
            transition={{ duration: 1, repeat: phase === 'querying' ? Infinity : 0 }}
          >
            <span className="text-2xl">🔍</span>
            <span className="text-[7px] text-pink-400 font-mono">CoreDNS</span>
          </motion.div>
          <span className="text-[8px] text-harbor-muted">kube-system</span>
        </div>

        {/* Arrow */}
        <motion.div
          className="text-2xl text-pink-500"
          animate={
            phase === 'resolved' ? { x: [0, 10, 0] } : { x: 0 }
          }
          transition={{ duration: 0.8, repeat: phase === 'resolved' ? 2 : 0 }}
        >
          →
        </motion.div>

        {/* Resolved Service */}
        <div className="flex flex-col items-center gap-2">
          <motion.div
            className="w-16 h-16 rounded-lg bg-harbor-border/30 border border-harbor-border flex items-center justify-center"
            animate={phase === 'resolved' ? { scale: [1, 1.1, 1] } : {}}
            transition={{ duration: 0.5, repeat: phase === 'resolved' ? 2 : 0 }}
          >
            <span className="text-2xl">🎯</span>
          </motion.div>
          <span className="text-[8px] text-harbor-muted">Service</span>
          <AnimatePresence>
            {resolvedIP && (
              <motion.span
                className="text-[8px] text-pink-400 font-mono"
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
              >
                {resolvedIP}
              </motion.span>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* DNS Hierarchy Breakdown */}
      <AnimatePresence>
        {phase === 'querying' && (
          <motion.div
            className="bg-harbor-border/20 border border-harbor-border rounded-lg p-3 max-w-md"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
          >
            <div className="text-[8px] text-harbor-muted mb-2">DNS Hierarchy:</div>
            <div className="flex flex-col gap-1">
              {dnsLevels.map((level, index) => (
                <motion.div
                  key={index}
                  className="flex items-center gap-2 text-[9px]"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.15 }}
                >
                  <div
                    className={`w-2 h-2 rounded-full ${
                      level.active ? 'bg-pink-500' : 'bg-harbor-border'
                    }`}
                  />
                  <span className={`font-mono ${level.color}`}>{level.label}</span>
                  <span className="text-harbor-muted">
                    {index === 0 && '(cluster domain)'}
                    {index === 1 && '(service)'}
                    {index === 2 && '(namespace)'}
                    {index === 3 && '(service name)'}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Resolution Result */}
      <AnimatePresence>
        {phase === 'resolved' && (
          <motion.div
            className="bg-green-500/20 border border-green-500 rounded-lg p-3 max-w-md"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
          >
            <div className="flex items-center gap-2 text-[9px]">
              <span className="text-xl">✅</span>
              <div>
                <div className="text-green-400 font-mono">{fullQuery}</div>
                <div className="text-green-400">→ {resolvedIP}</div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Status */}
      <div className="flex items-center gap-2 text-[9px]">
        <motion.div
          className="w-2 h-2 rounded-full"
          animate={{
            backgroundColor:
              phase === 'idle'
                ? '#64748b'
                : phase === 'typing'
                ? '#F59E0B'
                : phase === 'querying'
                ? '#EC4899'
                : '#10B981',
          }}
        />
        <span className="text-harbor-muted">
          {phase === 'idle' && 'Idle'}
          {phase === 'typing' && 'Typing query...'}
          {phase === 'querying' && 'Resolving DNS...'}
          {phase === 'resolved' && 'Resolved successfully'}
        </span>
      </div>

      <motion.p
        className="text-[10px] text-harbor-muted text-center max-w-md"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        CoreDNS provides service discovery within the cluster. It resolves service names to ClusterIPs using the DNS hierarchy (service.namespace.svc.cluster.local).
      </motion.p>
    </div>
  );
}
