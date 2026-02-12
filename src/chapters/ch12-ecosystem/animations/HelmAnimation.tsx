import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';

type Phase = 'packaged' | 'opening' | 'templating' | 'deployed';

interface Resource {
  id: string;
  type: string;
  name: string;
  x: number;
  y: number;
}

export function HelmAnimation() {
  const [phase, setPhase] = useState<Phase>('packaged');
  const [showValues, setShowValues] = useState(false);
  const [resources, setResources] = useState<Resource[]>([]);
  const timerRef = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => {
    const sequence = async () => {
      setPhase('packaged');
      setShowValues(false);
      setResources([]);
      await wait(1500);

      setPhase('opening');
      await wait(1000);

      setPhase('templating');
      setShowValues(true);
      await wait(1500);

      setPhase('deployed');
      setResources([
        { id: 'deploy', type: 'Deployment', name: 'my-app', x: 50, y: 200 },
        { id: 'svc', type: 'Service', name: 'my-app-svc', x: 200, y: 200 },
        { id: 'ing', type: 'Ingress', name: 'my-app-ing', x: 350, y: 200 },
      ]);
      await wait(3000);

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
      <svg viewBox="0 0 500 300" className="w-full h-full">
        <defs>
          <linearGradient id="helmGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#14B8A6" />
            <stop offset="100%" stopColor="#0D9488" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="2" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Helm Chart Package */}
        <AnimatePresence>
          {phase === 'packaged' && (
            <motion.g
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <rect x="200" y="80" width="100" height="100" rx="8" fill="url(#helmGradient)" filter="url(#glow)" />
              <text x="250" y="125" textAnchor="middle" fill="white" fontSize="32">
                ⛑️
              </text>
              <text x="250" y="150" textAnchor="middle" fill="white" fontSize="12" fontWeight="bold">
                Chart
              </text>
            </motion.g>
          )}
        </AnimatePresence>

        {/* Opening Package */}
        <AnimatePresence>
          {(phase === 'opening' || phase === 'templating' || phase === 'deployed') && (
            <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
              {/* Templates */}
              <motion.g
                initial={{ x: 250, y: 130, scale: 0 }}
                animate={{ x: 80, y: 100, scale: 1 }}
                transition={{ delay: 0.2, duration: 0.6 }}
              >
                <rect x="0" y="0" width="80" height="60" rx="4" fill="#1E293B" stroke="#14B8A6" strokeWidth="2" />
                <text x="40" y="25" textAnchor="middle" fill="#14B8A6" fontSize="10" fontWeight="bold">
                  Templates
                </text>
                <text x="40" y="40" textAnchor="middle" fill="#94A3B8" fontSize="8">
                  deployment.yaml
                </text>
                <text x="40" y="50" textAnchor="middle" fill="#94A3B8" fontSize="8">
                  service.yaml
                </text>
              </motion.g>

              {/* Values */}
              <motion.g
                initial={{ x: 250, y: 130, scale: 0 }}
                animate={{ x: 340, y: 100, scale: 1 }}
                transition={{ delay: 0.4, duration: 0.6 }}
              >
                <rect x="0" y="0" width="80" height="60" rx="4" fill="#1E293B" stroke="#14B8A6" strokeWidth="2" />
                <text x="40" y="20" textAnchor="middle" fill="#14B8A6" fontSize="10" fontWeight="bold">
                  Values
                </text>
                {showValues && (
                  <>
                    <text x="40" y="35" textAnchor="middle" fill="#94A3B8" fontSize="8">
                      replicas: 3
                    </text>
                    <text x="40" y="45" textAnchor="middle" fill="#94A3B8" fontSize="8">
                      image: nginx
                    </text>
                    <text x="40" y="55" textAnchor="middle" fill="#94A3B8" fontSize="8">
                      port: 80
                    </text>
                  </>
                )}
              </motion.g>
            </motion.g>
          )}
        </AnimatePresence>

        {/* Combination Arrow */}
        {phase === 'templating' && (
          <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8, duration: 0.5 }}>
            <line x1="160" y1="130" x2="220" y2="130" stroke="#14B8A6" strokeWidth="2" markerEnd="url(#arrowhead)" />
            <line x1="280" y1="130" x2="340" y2="130" stroke="#14B8A6" strokeWidth="2" />
            <text x="250" y="125" textAnchor="middle" fill="#14B8A6" fontSize="12">
              +
            </text>
          </motion.g>
        )}

        {/* Deployed Resources */}
        <AnimatePresence>
          {phase === 'deployed' &&
            resources.map((resource, index) => (
              <motion.g
                key={resource.id}
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: resource.y, opacity: 1 }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
              >
                <rect
                  x={resource.x}
                  y={resource.y}
                  width="90"
                  height="50"
                  rx="6"
                  fill="#1E293B"
                  stroke="#14B8A6"
                  strokeWidth="2"
                  filter="url(#glow)"
                />
                <text
                  x={resource.x + 45}
                  y={resource.y + 25}
                  textAnchor="middle"
                  fill="#14B8A6"
                  fontSize="10"
                  fontWeight="bold"
                >
                  {resource.type}
                </text>
                <text x={resource.x + 45} y={resource.y + 40} textAnchor="middle" fill="#94A3B8" fontSize="8">
                  {resource.name}
                </text>
              </motion.g>
            ))}
        </AnimatePresence>

        {/* Phase Label */}
        <motion.text
          x="250"
          y="280"
          textAnchor="middle"
          fill="#14B8A6"
          fontSize="14"
          fontWeight="bold"
          key={phase}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {phase === 'packaged' && 'Helm Chart Package'}
          {phase === 'opening' && 'Unpacking Chart...'}
          {phase === 'templating' && 'Combining Templates + Values'}
          {phase === 'deployed' && 'Resources Deployed'}
        </motion.text>

        {/* Arrow marker definition */}
        <defs>
          <marker id="arrowhead" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
            <polygon points="0 0, 10 3, 0 6" fill="#14B8A6" />
          </marker>
        </defs>
      </svg>
    </div>
  );
}

export default HelmAnimation;
