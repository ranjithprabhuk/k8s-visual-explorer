import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';

type Phase = 'normal' | 'backup-start' | 'backing-up' | 'backup-stored' | 'disaster' | 'restore-start' | 'restoring' | 'restored';

interface Resource {
  id: string;
  type: string;
  name: string;
}

const clusterResources: Resource[] = [
  { id: 'deploy1', type: 'Deployment', name: 'frontend' },
  { id: 'deploy2', type: 'Deployment', name: 'api' },
  { id: 'svc1', type: 'Service', name: 'frontend-svc' },
  { id: 'pv1', type: 'PV', name: 'database-vol' },
];

export function VeleroAnimation() {
  const [phase, setPhase] = useState<Phase>('normal');
  const [resources, setResources] = useState<Resource[]>(clusterResources);
  const [backupCount, setBackupCount] = useState(0);
  const [showSnapshot, setShowSnapshot] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => {
    const sequence = async () => {
      setPhase('normal');
      setResources(clusterResources);
      setShowSnapshot(false);
      setBackupCount(0);
      await wait(2000);

      setPhase('backup-start');
      await wait(800);

      setPhase('backing-up');
      await wait(1500);

      setPhase('backup-stored');
      setShowSnapshot(true);
      setBackupCount(1);
      await wait(2000);

      setPhase('disaster');
      setResources([]);
      await wait(2000);

      setPhase('restore-start');
      await wait(1000);

      setPhase('restoring');
      await wait(1500);

      setPhase('restored');
      setResources(clusterResources);
      await wait(2500);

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
          <linearGradient id="veleroGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#14B8A6" />
            <stop offset="100%" stopColor="#0D9488" />
          </linearGradient>
          <filter id="veleroGlow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Cluster Section */}
        <g>
          <rect
            x="50"
            y="60"
            width="250"
            height="200"
            rx="8"
            fill="#1E293B"
            stroke={phase === 'disaster' ? '#EF4444' : '#14B8A6'}
            strokeWidth="2"
          />
          <text x="175" y="85" textAnchor="middle" fill="#14B8A6" fontSize="14" fontWeight="bold">
            Kubernetes Cluster
          </text>

          {/* Cluster Resources */}
          <AnimatePresence>
            {resources.length > 0 &&
              resources.map((resource, index) => (
                <motion.g
                  key={resource.id}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0 }}
                  transition={{ delay: phase === 'restored' ? index * 0.2 : 0, duration: 0.5 }}
                >
                  <rect
                    x={70 + (index % 2) * 110}
                    y={100 + Math.floor(index / 2) * 60}
                    width="90"
                    height="40"
                    rx="4"
                    fill="#334155"
                    stroke="#475569"
                    strokeWidth="1"
                  />
                  <text
                    x={115 + (index % 2) * 110}
                    y={115 + Math.floor(index / 2) * 60}
                    textAnchor="middle"
                    fill="#CBD5E1"
                    fontSize="9"
                    fontWeight="bold"
                  >
                    {resource.type}
                  </text>
                  <text
                    x={115 + (index % 2) * 110}
                    y={130 + Math.floor(index / 2) * 60}
                    textAnchor="middle"
                    fill="#94A3B8"
                    fontSize="8"
                  >
                    {resource.name}
                  </text>
                </motion.g>
              ))}
          </AnimatePresence>

          {/* Disaster Alert */}
          {phase === 'disaster' && (
            <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <text x="175" y="140" textAnchor="middle" fill="#EF4444" fontSize="32">
                💥
              </text>
              <text x="175" y="170" textAnchor="middle" fill="#EF4444" fontSize="14" fontWeight="bold">
                DISASTER!
              </text>
              <text x="175" y="190" textAnchor="middle" fill="#FCA5A5" fontSize="10">
                Cluster destroyed
              </text>
            </motion.g>
          )}
        </g>

        {/* Velero Agent */}
        <motion.g
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          <circle cx="175" cy="290" r="25" fill="url(#veleroGradient)" filter="url(#veleroGlow)" />
          <text x="175" y="298" textAnchor="middle" fill="white" fontSize="24">
            📸
          </text>

          {/* Backup in Progress */}
          {(phase === 'backing-up' || phase === 'restoring') && (
            <motion.circle
              cx="175"
              cy="290"
              r="30"
              fill="none"
              stroke="#14B8A6"
              strokeWidth="2"
              initial={{ scale: 0.8, opacity: 1 }}
              animate={{ scale: 1.5, opacity: 0 }}
              transition={{ duration: 1, repeat: Infinity }}
            />
          )}
        </motion.g>

        {/* Arrow During Backup/Restore */}
        <AnimatePresence>
          {(phase === 'backing-up' || phase === 'restoring') && (
            <motion.g
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.line
                x1={phase === 'backing-up' ? 175 : 400}
                y1="265"
                x2={phase === 'backing-up' ? 400 : 175}
                y2="140"
                stroke="#14B8A6"
                strokeWidth="3"
                strokeDasharray="8,4"
                markerEnd="url(#veleroArrow)"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.5, repeat: Infinity }}
              />
            </motion.g>
          )}
        </AnimatePresence>

        {/* Storage Section */}
        <g>
          <rect x="350" y="60" width="200" height="200" rx="8" fill="#1E293B" stroke="#14B8A6" strokeWidth="2" />
          <text x="450" y="85" textAnchor="middle" fill="#14B8A6" fontSize="14" fontWeight="bold">
            Object Storage (S3)
          </text>

          {/* Snapshot */}
          <AnimatePresence>
            {showSnapshot && (
              <motion.g
                initial={{ opacity: 0, scale: 0, y: -20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ type: 'spring', stiffness: 200 }}
              >
                <rect x="380" y="100" width="140" height="130" rx="6" fill="#334155" stroke="#14B8A6" strokeWidth="2" />
                <text x="450" y="125" textAnchor="middle" fill="#14B8A6" fontSize="12" fontWeight="bold">
                  Backup Snapshot
                </text>
                <text x="390" y="150" fill="#CBD5E1" fontSize="9">
                  📦 deployment.yaml
                </text>
                <text x="390" y="165" fill="#CBD5E1" fontSize="9">
                  📦 service.yaml
                </text>
                <text x="390" y="180" fill="#CBD5E1" fontSize="9">
                  📦 pv-data.tar
                </text>
                <text x="390" y="195" fill="#CBD5E1" fontSize="9">
                  📦 secrets.yaml
                </text>
                <text x="450" y="215" textAnchor="middle" fill="#94A3B8" fontSize="8">
                  backup-{new Date().toISOString().slice(0, 10)}
                </text>
              </motion.g>
            )}
          </AnimatePresence>

          {/* Backup Count */}
          {backupCount > 0 && (
            <text x="450" y="250" textAnchor="middle" fill="#14B8A6" fontSize="10">
              Total Backups: {backupCount}
            </text>
          )}
        </g>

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
          {phase === 'normal' && 'Cluster running normally'}
          {phase === 'backup-start' && 'Initiating backup...'}
          {phase === 'backing-up' && 'Taking snapshot of cluster resources'}
          {phase === 'backup-stored' && 'Backup safely stored in object storage'}
          {phase === 'disaster' && 'Disaster strikes - cluster destroyed!'}
          {phase === 'restore-start' && 'Initiating restore from backup...'}
          {phase === 'restoring' && 'Restoring cluster from snapshot'}
          {phase === 'restored' && 'Cluster fully restored from backup!'}
        </motion.text>

        {/* Arrow marker */}
        <defs>
          <marker id="veleroArrow" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
            <polygon points="0 0, 10 3, 0 6" fill="#14B8A6" />
          </marker>
        </defs>
      </svg>
    </div>
  );
}

export default VeleroAnimation;
