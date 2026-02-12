import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';

type Phase = 'scaled-zero' | 'request-arriving' | 'cold-start' | 'active' | 'idle' | 'scaling-down';

export function KnativeAnimation() {
  const [phase, setPhase] = useState<Phase>('scaled-zero');
  const [podCount, setPodCount] = useState(0);
  const [requestCount, setRequestCount] = useState(0);
  const timerRef = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => {
    const sequence = async () => {
      setPhase('scaled-zero');
      setPodCount(0);
      setRequestCount(0);
      await wait(2000);

      setPhase('request-arriving');
      setRequestCount(1);
      await wait(1000);

      setPhase('cold-start');
      await wait(800);
      setPodCount(1);
      await wait(1200);

      setPhase('active');
      setRequestCount(5);
      setPodCount(3);
      await wait(3000);

      setPhase('idle');
      setRequestCount(0);
      await wait(1500);

      setPhase('scaling-down');
      setPodCount(0);
      await wait(1500);

      sequence();
    };

    sequence();

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const wait = (ms: number) =>
    new Promise<void>((resolve) => {
      timerRef.current = setTimeout(resolve, ms);
    });

  return (
    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-harbor-darker to-[#0a3a3a]">
      <svg viewBox="0 0 600 350" className="w-full h-full">
        <defs>
          <linearGradient id="knativeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#14B8A6" />
            <stop offset="100%" stopColor="#0D9488" />
          </linearGradient>
          <filter id="knativeGlow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="ghostFilter">
            <feGaussianBlur stdDeviation="1" />
          </filter>
        </defs>

        {/* Service Name */}
        <text x="300" y="40" textAnchor="middle" fill="#14B8A6" fontSize="16" fontWeight="bold">
          Knative Service
        </text>

        {/* Ghost Outline (Scale to Zero) */}
        <AnimatePresence>
          {podCount === 0 && (
            <motion.g
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.3 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <rect
                x="240"
                y="120"
                width="120"
                height="80"
                rx="8"
                fill="none"
                stroke="#14B8A6"
                strokeWidth="2"
                strokeDasharray="5,5"
                filter="url(#ghostFilter)"
              />
              <text x="300" y="160" textAnchor="middle" fill="#14B8A6" fontSize="12" opacity="0.5">
                Scaled to Zero
              </text>
              <text x="300" y="180" textAnchor="middle" fill="#14B8A6" fontSize="24" opacity="0.4">
                👻
              </text>
            </motion.g>
          )}
        </AnimatePresence>

        {/* Active Pods */}
        <AnimatePresence>
          {podCount > 0 &&
            Array.from({ length: Math.min(podCount, 3) }).map((_, index) => (
              <motion.g
                key={`pod-${index}`}
                initial={{ scale: 0, opacity: 0, y: -50 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0, opacity: 0, y: 50 }}
                transition={{ delay: index * 0.2, type: 'spring', stiffness: 200 }}
              >
                <rect
                  x={220 + index * 60}
                  y="120"
                  width="50"
                  height="80"
                  rx="6"
                  fill="url(#knativeGradient)"
                  filter="url(#knativeGlow)"
                />
                <text x={245 + index * 60} y="155" textAnchor="middle" fill="white" fontSize="24">
                  ⚡
                </text>
                <text x={245 + index * 60} y="180" textAnchor="middle" fill="white" fontSize="9">
                  Pod {index + 1}
                </text>
              </motion.g>
            ))}
        </AnimatePresence>

        {/* Incoming Requests */}
        <AnimatePresence>
          {requestCount > 0 &&
            Array.from({ length: Math.min(requestCount, 5) }).map((_, index) => (
              <motion.g
                key={`request-${index}`}
                initial={{ y: 0, opacity: 1 }}
                animate={{ y: 120, opacity: 0 }}
                transition={{ duration: 1.5, delay: index * 0.3, repeat: Infinity }}
              >
                <circle cx={150 + index * 80} cy={0} r="8" fill="#FBBF24" />
                <text x={150 + index * 80} y={5} textAnchor="middle" fill="white" fontSize="10">
                  📨
                </text>
              </motion.g>
            ))}
        </AnimatePresence>

        {/* Cold Start Indicator */}
        {phase === 'cold-start' && (
          <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <rect x="350" y="90" width="140" height="40" rx="6" fill="#F59E0B" opacity="0.9" />
            <text x="420" y="110" textAnchor="middle" fill="white" fontSize="12" fontWeight="bold">
              Cold Start
            </text>
            <text x="420" y="125" textAnchor="middle" fill="white" fontSize="9">
              Starting pod...
            </text>
          </motion.g>
        )}

        {/* Metrics Panel */}
        <motion.g
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          <rect x="50" y="220" width="200" height="100" rx="6" fill="#1E293B" stroke="#14B8A6" strokeWidth="2" />
          <text x="150" y="240" textAnchor="middle" fill="#14B8A6" fontSize="12" fontWeight="bold">
            Metrics
          </text>
          <text x="60" y="260" fill="#CBD5E1" fontSize="10">
            Active Pods: {podCount}
          </text>
          <text x="60" y="278" fill="#CBD5E1" fontSize="10">
            Requests: {requestCount}/sec
          </text>
          <text x="60" y="296" fill="#CBD5E1" fontSize="10">
            Status: {phase === 'scaled-zero' ? 'Idle' : 'Active'}
          </text>
          <text x="60" y="314" fill="#CBD5E1" fontSize="10">
            Cost: {podCount === 0 ? '$0.00' : `$${(podCount * 0.05).toFixed(2)}`}/hr
          </text>
        </motion.g>

        {/* Autoscaler Info */}
        <motion.g
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.5 }}
        >
          <rect x="350" y="220" width="200" height="100" rx="6" fill="#1E293B" stroke="#14B8A6" strokeWidth="2" />
          <text x="450" y="240" textAnchor="middle" fill="#14B8A6" fontSize="12" fontWeight="bold">
            Knative Autoscaler
          </text>
          <text x="360" y="260" fill="#CBD5E1" fontSize="9">
            Min Scale: 0
          </text>
          <text x="360" y="275" fill="#CBD5E1" fontSize="9">
            Max Scale: 100
          </text>
          <text x="360" y="290" fill="#CBD5E1" fontSize="9">
            Target: 10 concurrent requests
          </text>
          <text x="360" y="305" fill="#CBD5E1" fontSize="9">
            Scale-to-zero: 60s idle
          </text>
        </motion.g>

        {/* Phase Description */}
        <motion.text
          x="300"
          y="330"
          textAnchor="middle"
          fill="#14B8A6"
          fontSize="14"
          fontWeight="bold"
          key={phase}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {phase === 'scaled-zero' && 'Service scaled to zero - No cost'}
          {phase === 'request-arriving' && 'Request arrives - Triggering scale-up'}
          {phase === 'cold-start' && 'Cold start - Starting first pod'}
          {phase === 'active' && 'Active - Handling requests efficiently'}
          {phase === 'idle' && 'No requests - Starting idle timer'}
          {phase === 'scaling-down' && 'Scaling to zero - Saving costs'}
        </motion.text>
      </svg>
    </div>
  );
}

export default KnativeAnimation;
