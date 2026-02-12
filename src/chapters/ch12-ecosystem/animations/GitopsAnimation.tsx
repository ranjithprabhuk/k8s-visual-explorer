import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';

type Phase = 'idle' | 'commit' | 'detect' | 'sync' | 'drift-manual' | 'drift-fix';

interface Change {
  file: string;
  action: string;
}

export function GitopsAnimation() {
  const [phase, setPhase] = useState<Phase>('idle');
  const [showDrift, setShowDrift] = useState(false);
  const [changes, setChanges] = useState<Change[]>([]);
  const timerRef = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => {
    const sequence = async () => {
      setPhase('idle');
      setShowDrift(false);
      setChanges([]);
      await wait(1500);

      setPhase('commit');
      setChanges([{ file: 'deployment.yaml', action: 'replicas: 3 → 5' }]);
      await wait(2000);

      setPhase('detect');
      await wait(1500);

      setPhase('sync');
      await wait(2000);

      setPhase('drift-manual');
      setShowDrift(true);
      await wait(2000);

      setPhase('drift-fix');
      setShowDrift(false);
      await wait(2000);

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
          <linearGradient id="gitGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F05032" />
            <stop offset="100%" stopColor="#C0392B" />
          </linearGradient>
          <linearGradient id="argoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#14B8A6" />
            <stop offset="100%" stopColor="#0D9488" />
          </linearGradient>
          <filter id="gitopsGlow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Git Repository */}
        <g>
          <rect x="50" y="80" width="150" height="100" rx="8" fill="url(#gitGradient)" opacity="0.9" filter="url(#gitopsGlow)" />
          <text x="125" y="110" textAnchor="middle" fill="white" fontSize="16" fontWeight="bold">
            Git Repository
          </text>
          <text x="125" y="130" textAnchor="middle" fill="white" fontSize="12">
            Source of Truth
          </text>
          <text x="70" y="155" fill="white" fontSize="10">
            📁 deployment.yaml
          </text>
          <text x="70" y="170" fill="white" fontSize="10">
            📁 service.yaml
          </text>
        </g>

        {/* Commit Indicator */}
        <AnimatePresence>
          {phase === 'commit' && (
            <motion.g initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}>
              <circle cx="200" cy="90" r="15" fill="#10B981" filter="url(#gitopsGlow)" />
              <text x="200" y="95" textAnchor="middle" fill="white" fontSize="16">
                ✓
              </text>
            </motion.g>
          )}
        </AnimatePresence>

        {/* ArgoCD Agent */}
        <g>
          <rect x="240" y="80" width="120" height="100" rx="8" fill="url(#argoGradient)" opacity="0.9" filter="url(#gitopsGlow)" />
          <text x="300" y="110" textAnchor="middle" fill="white" fontSize="14" fontWeight="bold">
            ArgoCD
          </text>
          <text x="300" y="128" textAnchor="middle" fill="white" fontSize="24">
            🔄
          </text>
          <text x="300" y="150" textAnchor="middle" fill="white" fontSize="10">
            GitOps Operator
          </text>

          {/* Scanning Animation */}
          {phase === 'detect' && (
            <motion.circle
              cx="300"
              cy="130"
              r="30"
              fill="none"
              stroke="#FBBF24"
              strokeWidth="2"
              initial={{ scale: 0.5, opacity: 1 }}
              animate={{ scale: 2, opacity: 0 }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
          )}
        </g>

        {/* Kubernetes Cluster */}
        <g>
          <rect x="410" y="80" width="150" height="100" rx="8" fill="#1E293B" stroke="#14B8A6" strokeWidth="2" />
          <text x="485" y="110" textAnchor="middle" fill="#14B8A6" fontSize="14" fontWeight="bold">
            K8s Cluster
          </text>
          <text x="485" y="130" textAnchor="middle" fill="#14B8A6" fontSize="24">
            ☸
          </text>
          <text x="485" y="155" textAnchor="middle" fill="#CBD5E1" fontSize="10">
            Actual State
          </text>

          {/* Drift Warning */}
          {showDrift && (
            <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <rect x="410" y="80" width="150" height="100" rx="8" fill="none" stroke="#EF4444" strokeWidth="3" />
              <text x="485" y="170" textAnchor="middle" fill="#EF4444" fontSize="11" fontWeight="bold">
                DRIFT DETECTED
              </text>
            </motion.g>
          )}

          {/* Sync Success */}
          {phase === 'sync' && (
            <motion.circle
              cx="560"
              cy="90"
              r="12"
              fill="#10B981"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring' }}
            >
              <animate attributeName="opacity" values="1;0.5;1" dur="1s" repeatCount="indefinite" />
            </motion.circle>
          )}
        </g>

        {/* Arrows */}
        <g>
          {/* Git to ArgoCD */}
          <motion.line
            x1="200"
            y1="130"
            x2="240"
            y2="130"
            stroke="#14B8A6"
            strokeWidth="2"
            markerEnd="url(#gitopsArrow)"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: phase === 'detect' || phase === 'sync' ? 1 : 0 }}
            transition={{ duration: 0.5 }}
          />

          {/* ArgoCD to Cluster */}
          <motion.line
            x1="360"
            y1="130"
            x2="410"
            y2="130"
            stroke="#14B8A6"
            strokeWidth="2"
            markerEnd="url(#gitopsArrow)"
            strokeDasharray="5,5"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: phase === 'sync' ? 1 : 0 }}
            transition={{ duration: 0.5 }}
          >
            <animate attributeName="stroke-dashoffset" from="0" to="10" dur="1s" repeatCount="indefinite" />
          </motion.line>
        </g>

        {/* Change Details */}
        <AnimatePresence>
          {changes.length > 0 && (
            <motion.g initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              <rect x="200" y="200" width="200" height="60" rx="6" fill="#1E293B" stroke="#14B8A6" strokeWidth="2" />
              <text x="300" y="220" textAnchor="middle" fill="#14B8A6" fontSize="12" fontWeight="bold">
                Changes Detected
              </text>
              {changes.map((change, index) => (
                <text key={index} x="210" y={240 + index * 15} fill="#CBD5E1" fontSize="10">
                  {change.file}: {change.action}
                </text>
              ))}
            </motion.g>
          )}
        </AnimatePresence>

        {/* Manual Change Warning */}
        {showDrift && (
          <motion.g initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <rect x="380" y="200" width="210" height="40" rx="6" fill="#7F1D1D" stroke="#EF4444" strokeWidth="2" />
            <text x="485" y="220" textAnchor="middle" fill="#FCA5A5" fontSize="11" fontWeight="bold">
              Manual kubectl edit detected!
            </text>
            <text x="485" y="235" textAnchor="middle" fill="#FCA5A5" fontSize="9">
              Reverting to Git state...
            </text>
          </motion.g>
        )}

        {/* Phase Label */}
        <motion.text
          x="300"
          y="320"
          textAnchor="middle"
          fill="#14B8A6"
          fontSize="14"
          fontWeight="bold"
          key={phase}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          {phase === 'idle' && 'Git as Single Source of Truth'}
          {phase === 'commit' && 'Developer commits change to Git'}
          {phase === 'detect' && 'ArgoCD detects change'}
          {phase === 'sync' && 'Reconciling cluster to match Git'}
          {phase === 'drift-manual' && 'Drift: Manual change detected'}
          {phase === 'drift-fix' && 'Auto-healing: Reverted to Git state'}
        </motion.text>

        {/* Arrow marker */}
        <defs>
          <marker id="gitopsArrow" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
            <polygon points="0 0, 10 3, 0 6" fill="#14B8A6" />
          </marker>
        </defs>
      </svg>
    </div>
  );
}

export default GitopsAnimation;
