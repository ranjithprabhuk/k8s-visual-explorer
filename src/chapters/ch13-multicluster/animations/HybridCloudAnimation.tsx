import { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';

interface Workload {
  id: string;
  location: 'on-premise' | 'cloud' | 'transit';
  direction: 'to-cloud' | 'to-premise';
  progress: number;
}

export function HybridCloudAnimation() {
  const [workloads, setWorkloads] = useState<Workload[]>([
    { id: 'w1', location: 'on-premise', direction: 'to-cloud', progress: 0 },
    { id: 'w2', location: 'on-premise', direction: 'to-cloud', progress: 0 },
    { id: 'w3', location: 'cloud', direction: 'to-premise', progress: 0 },
  ]);
  const [isRunning, setIsRunning] = useState(false);
  const workloadIdRef = useRef(4);

  useEffect(() => {
    if (!isRunning) return;

    const animationInterval = setInterval(() => {
      setWorkloads((prev) =>
        prev.map((workload) => {
          if (workload.location === 'transit') {
            const newProgress = workload.progress + 0.02;
            if (newProgress >= 1) {
              return {
                ...workload,
                location: workload.direction === 'to-cloud' ? 'cloud' : 'on-premise',
                progress: 0,
              };
            }
            return { ...workload, progress: newProgress };
          }
          return workload;
        })
      );
    }, 50);

    return () => clearInterval(animationInterval);
  }, [isRunning]);

  const moveWorkload = (id: string, direction: 'to-cloud' | 'to-premise') => {
    setWorkloads((prev) =>
      prev.map((w) => (w.id === id && w.location !== 'transit' ? { ...w, location: 'transit', direction, progress: 0 } : w))
    );
  };

  const addWorkload = (location: 'on-premise' | 'cloud') => {
    const newWorkload: Workload = {
      id: `w${workloadIdRef.current++}`,
      location,
      direction: location === 'on-premise' ? 'to-cloud' : 'to-premise',
      progress: 0,
    };
    setWorkloads((prev) => [...prev, newWorkload]);
  };

  const onPremiseX = 150;
  const cloudX = 450;
  const centerY = 200;

  const getWorkloadPosition = (workload: Workload) => {
    if (workload.location === 'on-premise') return { x: onPremiseX, y: centerY };
    if (workload.location === 'cloud') return { x: cloudX, y: centerY };

    const startX = workload.direction === 'to-cloud' ? onPremiseX : cloudX;
    const endX = workload.direction === 'to-cloud' ? cloudX : onPremiseX;
    return {
      x: startX + (endX - startX) * workload.progress,
      y: centerY,
    };
  };

  const onPremiseWorkloads = workloads.filter((w) => w.location === 'on-premise');
  const cloudWorkloads = workloads.filter((w) => w.location === 'cloud');
  const transitWorkloads = workloads.filter((w) => w.location === 'transit');

  return (
    <div className="w-full h-96 bg-harbor-surface rounded-lg border border-harbor-border p-6 relative overflow-hidden">
      <div className="mb-4 flex gap-2">
        <button
          onClick={() => setIsRunning(!isRunning)}
          className="px-4 py-2 bg-fuchsia-600 text-white rounded hover:bg-fuchsia-700 transition-colors"
        >
          {isRunning ? 'Pause' : 'Start'} Migration
        </button>
        <button
          onClick={() => addWorkload('on-premise')}
          className="px-3 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
        >
          Add On-Premise
        </button>
        <button
          onClick={() => addWorkload('cloud')}
          className="px-3 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition-colors"
        >
          Add Cloud
        </button>
      </div>

      <svg className="w-full h-full">
        {/* On-Premise Environment */}
        <motion.g initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
          <rect x="50" y="100" width="200" height="200" fill="#3B82F6" opacity="0.15" rx="8" stroke="#3B82F6" strokeWidth="2" />
          <text x="150" y="125" textAnchor="middle" fill="#3B82F6" fontSize="14" fontWeight="bold">
            On-Premise
          </text>
          <text x="150" y="145" textAnchor="middle" fill="#3B82F6" fontSize="10">
            Secure / Controlled
          </text>

          {/* On-premise cluster */}
          <rect x="80" y="160" width="140" height="120" fill="#3B82F6" opacity="0.3" rx="4" />
          <text x="150" y="180" textAnchor="middle" fill="#3B82F6" fontSize="11" fontWeight="bold">
            K8s Cluster
          </text>

          {/* Workloads on-premise */}
          {onPremiseWorkloads.map((workload, idx) => (
            <g key={workload.id}>
              <rect x={90 + (idx % 3) * 40} y={200 + Math.floor(idx / 3) * 35} width="30" height="25" fill="#FBBF24" rx="2" />
              <text
                x={105 + (idx % 3) * 40}
                y={215 + Math.floor(idx / 3) * 35}
                textAnchor="middle"
                fill="white"
                fontSize="8"
                cursor="pointer"
                onClick={() => moveWorkload(workload.id, 'to-cloud')}
              >
                Pod
              </text>
            </g>
          ))}
        </motion.g>

        {/* Cloud Environment */}
        <motion.g initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.2 }}>
          <rect x="350" y="100" width="200" height="200" fill="#10B981" opacity="0.15" rx="8" stroke="#10B981" strokeWidth="2" />
          <text x="450" y="125" textAnchor="middle" fill="#10B981" fontSize="14" fontWeight="bold">
            Cloud
          </text>
          <text x="450" y="145" textAnchor="middle" fill="#10B981" fontSize="10">
            Elastic / Scalable
          </text>

          {/* Cloud cluster */}
          <rect x="380" y="160" width="140" height="120" fill="#10B981" opacity="0.3" rx="4" />
          <text x="450" y="180" textAnchor="middle" fill="#10B981" fontSize="11" fontWeight="bold">
            K8s Cluster
          </text>

          {/* Workloads in cloud */}
          {cloudWorkloads.map((workload, idx) => (
            <g key={workload.id}>
              <rect x={390 + (idx % 3) * 40} y={200 + Math.floor(idx / 3) * 35} width="30" height="25" fill="#FBBF24" rx="2" />
              <text
                x={405 + (idx % 3) * 40}
                y={215 + Math.floor(idx / 3) * 35}
                textAnchor="middle"
                fill="white"
                fontSize="8"
                cursor="pointer"
                onClick={() => moveWorkload(workload.id, 'to-premise')}
              >
                Pod
              </text>
            </g>
          ))}
        </motion.g>

        {/* Bridge Connection */}
        <motion.g initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1, delay: 0.5 }}>
          <line x1="250" y1="200" x2="350" y2="200" stroke="#D946EF" strokeWidth="3" />
          <path d="M 250 195 L 260 200 L 250 205 Z" fill="#D946EF" />
          <path d="M 350 195 L 340 200 L 350 205 Z" fill="#D946EF" />
          <text x="300" y="190" textAnchor="middle" fill="#D946EF" fontSize="10" fontWeight="bold">
            VPN / Direct Connect
          </text>
        </motion.g>

        {/* Workloads in transit */}
        {transitWorkloads.map((workload) => {
          const pos = getWorkloadPosition(workload);
          return (
            <motion.g key={workload.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <rect x={pos.x - 15} y={pos.y - 12} width="30" height="25" fill="#FBBF24" rx="2" />
              <text x={pos.x} y={pos.y + 3} textAnchor="middle" fill="white" fontSize="8">
                Pod
              </text>
              <circle cx={pos.x} cy={pos.y} r="20" fill="#D946EF" opacity="0.2">
                <animate attributeName="r" from="20" to="30" dur="1s" repeatCount="indefinite" />
                <animate attributeName="opacity" from="0.2" to="0" dur="1s" repeatCount="indefinite" />
              </circle>
            </motion.g>
          );
        })}
      </svg>

      <div className="absolute bottom-4 left-4 text-xs text-harbor-muted">
        <p>Hybrid cloud: workloads flow between on-premise and cloud</p>
        <p className="mt-1">
          On-premise: {onPremiseWorkloads.length} | Transit: {transitWorkloads.length} | Cloud: {cloudWorkloads.length}
        </p>
      </div>
    </div>
  );
}
