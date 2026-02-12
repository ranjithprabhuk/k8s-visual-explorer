import { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';

type ProbeType = 'http' | 'tcp' | 'exec' | 'grpc';

interface ProbeState {
  type: ProbeType;
  name: string;
  icon: string;
  description: string;
  status: 'checking' | 'success' | 'idle';
  detail: string;
}

export const ProbeTypesAnimation = () => {
  const [probes, setProbes] = useState<ProbeState[]>([
    { type: 'http', name: 'HTTP GET', icon: '🌐', description: 'GET /healthz', status: 'idle', detail: '200 OK' },
    { type: 'tcp', name: 'TCP Socket', icon: '🔌', description: 'Port 3306', status: 'idle', detail: 'Connected' },
    { type: 'exec', name: 'Exec Command', icon: '⚙️', description: 'cat /tmp/healthy', status: 'idle', detail: 'Exit 0' },
    { type: 'grpc', name: 'gRPC Health', icon: '📡', description: 'Port 50051', status: 'idle', detail: 'SERVING' },
  ]);

  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    const runProbeCheck = (index: number) => {
      setProbes((prev) =>
        prev.map((probe, i) => (i === index ? { ...probe, status: 'checking' as const } : probe))
      );

      const timer = setTimeout(() => {
        setProbes((prev) =>
          prev.map((probe, i) => (i === index ? { ...probe, status: 'success' as const } : probe))
        );

        const resetTimer = setTimeout(() => {
          setProbes((prev) =>
            prev.map((probe, i) => (i === index ? { ...probe, status: 'idle' as const } : probe))
          );
        }, 1000);

        timersRef.current.push(resetTimer);
      }, 1000);

      timersRef.current.push(timer);
    };

    const interval = setInterval(() => {
      const randomIndex = Math.floor(Math.random() * 4);
      runProbeCheck(randomIndex);
    }, 2500);

    runProbeCheck(0);

    return () => {
      clearInterval(interval);
      timersRef.current.forEach(clearTimeout);
      timersRef.current = [];
    };
  }, []);

  return (
    <div className="flex flex-col items-center justify-center h-full space-y-6 p-4">
      <div className="text-center mb-2">
        <h3 className="text-lg font-semibold text-harbor-text">Four Probe Types</h3>
        <p className="text-xs text-harbor-muted">Different methods for different scenarios</p>
      </div>

      <div className="grid grid-cols-2 gap-4 w-full max-w-2xl">
        {probes.map((probe) => (
          <motion.div
            key={probe.type}
            className={`relative p-4 rounded-lg border-2 transition-all ${
              probe.status === 'checking'
                ? 'bg-purple-500/20 border-purple-500'
                : probe.status === 'success'
                ? 'bg-green-500/20 border-green-500'
                : 'bg-harbor-surface border-harbor-border'
            }`}
            animate={probe.status === 'checking' ? { scale: [1, 1.05, 1] } : {}}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-start gap-3">
              <div className="text-3xl">{probe.icon}</div>
              <div className="flex-1">
                <div className="font-semibold text-sm text-harbor-text">{probe.name}</div>
                <div className="text-xs text-harbor-muted mt-1">{probe.description}</div>
                <div className="mt-2 flex items-center gap-2">
                  {probe.status === 'checking' && (
                    <motion.div
                      className="w-2 h-2 bg-purple-500 rounded-full"
                      animate={{ scale: [1, 1.5, 1] }}
                      transition={{ duration: 0.8, repeat: Infinity }}
                    />
                  )}
                  {probe.status === 'success' && <div className="text-green-400 text-lg">✓</div>}
                  <div className="text-[10px] text-harbor-muted">
                    {probe.status === 'checking' ? 'Checking...' : probe.status === 'success' ? probe.detail : 'Idle'}
                  </div>
                </div>
              </div>
            </div>

            {probe.type === 'http' && probe.status === 'checking' && (
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-purple-500 origin-left"
              />
            )}
          </motion.div>
        ))}
      </div>

      <div className="bg-harbor-surface p-3 rounded-lg w-full max-w-2xl">
        <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs">
          <div className="flex justify-between">
            <span className="text-harbor-muted">HTTP:</span>
            <span className="text-harbor-text">REST APIs, web apps</span>
          </div>
          <div className="flex justify-between">
            <span className="text-harbor-muted">TCP:</span>
            <span className="text-harbor-text">Databases, queues</span>
          </div>
          <div className="flex justify-between">
            <span className="text-harbor-muted">Exec:</span>
            <span className="text-harbor-text">Custom logic</span>
          </div>
          <div className="flex justify-between">
            <span className="text-harbor-muted">gRPC:</span>
            <span className="text-harbor-text">Microservices</span>
          </div>
        </div>
      </div>
    </div>
  );
};
