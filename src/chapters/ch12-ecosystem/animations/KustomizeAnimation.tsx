import { useState } from 'react';
import { motion } from 'motion/react';

type Environment = 'dev' | 'staging' | 'prod';

interface Overlay {
  env: Environment;
  color: string;
  changes: string[];
}

const overlays: Overlay[] = [
  { env: 'dev', color: '#3B82F6', changes: ['replicas: 1', 'debug: true', 'resources: low'] },
  { env: 'staging', color: '#F59E0B', changes: ['replicas: 2', 'monitoring: true', 'resources: medium'] },
  { env: 'prod', color: '#14B8A6', changes: ['replicas: 5', 'autoscaling: true', 'resources: high'] },
];

export function KustomizeAnimation() {
  const [selectedEnv, setSelectedEnv] = useState<Environment>('dev');

  const currentOverlay = overlays.find((o) => o.env === selectedEnv)!;

  return (
    <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-harbor-darker to-[#0a3a3a] p-6">
      {/* Environment Selector */}
      <div className="flex gap-3 mb-8">
        {overlays.map((overlay) => (
          <button
            key={overlay.env}
            onClick={() => setSelectedEnv(overlay.env)}
            className={`px-4 py-2 rounded-lg font-bold text-sm transition-all ${
              selectedEnv === overlay.env
                ? 'bg-opacity-100 scale-110 shadow-lg'
                : 'bg-opacity-30 hover:bg-opacity-50 scale-100'
            }`}
            style={{
              backgroundColor: selectedEnv === overlay.env ? overlay.color : '#1E293B',
              color: selectedEnv === overlay.env ? 'white' : '#94A3B8',
            }}
          >
            {overlay.env.toUpperCase()}
          </button>
        ))}
      </div>

      <svg viewBox="0 0 600 300" className="w-full h-full max-h-[400px]">
        <defs>
          <filter id="overlayGlow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Base Configuration */}
        <g>
          <rect x="50" y="80" width="160" height="140" rx="8" fill="#1E293B" stroke="#64748B" strokeWidth="2" />
          <text x="130" y="105" textAnchor="middle" fill="#CBD5E1" fontSize="14" fontWeight="bold">
            Base Config
          </text>
          <text x="70" y="130" fill="#94A3B8" fontSize="11">
            apiVersion: apps/v1
          </text>
          <text x="70" y="145" fill="#94A3B8" fontSize="11">
            kind: Deployment
          </text>
          <text x="70" y="160" fill="#94A3B8" fontSize="11">
            name: myapp
          </text>
          <text x="70" y="175" fill="#94A3B8" fontSize="11">
            image: nginx:latest
          </text>
          <text x="70" y="190" fill="#94A3B8" fontSize="11">
            replicas: 2
          </text>
          <text x="70" y="205" fill="#94A3B8" fontSize="11">
            port: 80
          </text>
        </g>

        {/* Plus Symbol */}
        <text x="240" y="155" textAnchor="middle" fill="#14B8A6" fontSize="28" fontWeight="bold">
          +
        </text>

        {/* Environment Overlay */}
        <motion.g
          key={selectedEnv}
          initial={{ opacity: 0, scale: 0.8, y: -20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.5, type: 'spring' }}
        >
          <rect
            x="280"
            y="80"
            width="160"
            height="140"
            rx="8"
            fill="#1E293B"
            stroke={currentOverlay.color}
            strokeWidth="3"
            opacity="0.9"
            filter="url(#overlayGlow)"
          />
          <rect x="280" y="80" width="160" height="30" rx="8" fill={currentOverlay.color} opacity="0.3" />
          <text x="360" y="100" textAnchor="middle" fill={currentOverlay.color} fontSize="14" fontWeight="bold">
            {selectedEnv.toUpperCase()} Overlay
          </text>
          {currentOverlay.changes.map((change, index) => (
            <motion.text
              key={change}
              x="290"
              y={130 + index * 20}
              fill="#CBD5E1"
              fontSize="11"
              fontWeight="bold"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 + 0.2, duration: 0.3 }}
            >
              {change}
            </motion.text>
          ))}
        </motion.g>

        {/* Arrow */}
        <motion.line
          x1="460"
          y1="150"
          x2="510"
          y2="150"
          stroke="#14B8A6"
          strokeWidth="3"
          markerEnd="url(#kustomizeArrow)"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        />

        {/* Final Output */}
        <motion.g
          key={`output-${selectedEnv}`}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8, duration: 0.5 }}
        >
          <rect x="520" y="100" width="70" height="100" rx="6" fill={currentOverlay.color} opacity="0.2" />
          <rect
            x="520"
            y="100"
            width="70"
            height="100"
            rx="6"
            fill="none"
            stroke={currentOverlay.color}
            strokeWidth="2"
            filter="url(#overlayGlow)"
          />
          <text x="555" y="125" textAnchor="middle" fill="#CBD5E1" fontSize="10" fontWeight="bold">
            Final
          </text>
          <text x="555" y="140" textAnchor="middle" fill="#CBD5E1" fontSize="10" fontWeight="bold">
            Config
          </text>
          <text x="555" y="165" textAnchor="middle" fill={currentOverlay.color} fontSize="24">
            📄
          </text>
          <text x="555" y="190" textAnchor="middle" fill="#94A3B8" fontSize="8">
            {selectedEnv}
          </text>
        </motion.g>

        {/* Description */}
        <motion.text
          x="300"
          y="270"
          textAnchor="middle"
          fill="#14B8A6"
          fontSize="13"
          fontStyle="italic"
          key={`desc-${selectedEnv}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.5 }}
        >
          Base configuration merged with {selectedEnv} overlay
        </motion.text>

        {/* Arrow marker */}
        <defs>
          <marker id="kustomizeArrow" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
            <polygon points="0 0, 10 3, 0 6" fill="#14B8A6" />
          </marker>
        </defs>
      </svg>
    </div>
  );
}

export default KustomizeAnimation;
