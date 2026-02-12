import { useState } from 'react';
import { motion } from 'motion/react';

type Provider = 'eks' | 'gke' | 'aks';

export function ManagedKubernetesAnimation() {
  const [selectedProvider, setSelectedProvider] = useState<Provider>('eks');

  const providers = [
    { id: 'eks' as Provider, name: 'AWS EKS', color: '#FF9900', icon: '☁️' },
    { id: 'gke' as Provider, name: 'Google GKE', color: '#4285F4', icon: '☁️' },
    { id: 'aks' as Provider, name: 'Azure AKS', color: '#0078D4', icon: '☁️' },
  ];

  const currentProvider = providers.find((p) => p.id === selectedProvider)!;

  return (
    <div className="w-full h-96 bg-harbor-surface rounded-lg border border-harbor-border p-6 relative overflow-hidden">
      <div className="mb-4 flex gap-2">
        {providers.map((provider) => (
          <button
            key={provider.id}
            onClick={() => setSelectedProvider(provider.id)}
            className={`px-4 py-2 rounded transition-all ${
              selectedProvider === provider.id
                ? 'text-white shadow-lg'
                : 'bg-harbor-border text-harbor-text hover:bg-harbor-muted'
            }`}
            style={selectedProvider === provider.id ? { backgroundColor: provider.color } : {}}
          >
            {provider.icon} {provider.name}
          </button>
        ))}
      </div>

      <svg className="w-full h-full">
        {/* Shared Responsibility Divider */}
        <motion.line
          x1="50"
          y1="200"
          x2="550"
          y2="200"
          stroke="#D946EF"
          strokeWidth="2"
          strokeDasharray="8 4"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1 }}
        />
        <text x="560" y="205" fill="#D946EF" fontSize="10" fontWeight="bold">
          Shared Responsibility
        </text>

        {/* Cloud-Managed Section (Top) */}
        <motion.g initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <rect x="50" y="30" width="500" height="150" fill={currentProvider.color} opacity="0.15" rx="8" />
          <text x="300" y="55" textAnchor="middle" fill={currentProvider.color} fontSize="14" fontWeight="bold">
            Cloud Provider Manages
          </text>

          {/* Control Plane Components */}
          <g>
            <rect x="100" y="80" width="100" height="40" fill={currentProvider.color} opacity="0.8" rx="4" />
            <text x="150" y="100" textAnchor="middle" fill="white" fontSize="11" fontWeight="bold">
              API Server
            </text>
            <text x="150" y="113" textAnchor="middle" fill="white" fontSize="9">
              Managed
            </text>
          </g>

          <g>
            <rect x="220" y="80" width="100" height="40" fill={currentProvider.color} opacity="0.8" rx="4" />
            <text x="270" y="100" textAnchor="middle" fill="white" fontSize="11" fontWeight="bold">
              etcd
            </text>
            <text x="270" y="113" textAnchor="middle" fill="white" fontSize="9">
              Managed
            </text>
          </g>

          <g>
            <rect x="340" y="80" width="100" height="40" fill={currentProvider.color} opacity="0.8" rx="4" />
            <text x="390" y="100" textAnchor="middle" fill="white" fontSize="11" fontWeight="bold">
              Scheduler
            </text>
            <text x="390" y="113" textAnchor="middle" fill="white" fontSize="9">
              Managed
            </text>
          </g>

          <g>
            <rect x="160" y="130" width="100" height="40" fill={currentProvider.color} opacity="0.8" rx="4" />
            <text x="210" y="147" textAnchor="middle" fill="white" fontSize="11" fontWeight="bold">
              Controller
            </text>
            <text x="210" y="160" textAnchor="middle" fill="white" fontSize="9">
              Manager
            </text>
          </g>

          <g>
            <rect x="280" y="130" width="100" height="40" fill={currentProvider.color} opacity="0.8" rx="4" />
            <text x="330" y="150" textAnchor="middle" fill="white" fontSize="11" fontWeight="bold">
              HA & Backups
            </text>
          </g>
        </motion.g>

        {/* Customer-Managed Section (Bottom) */}
        <motion.g initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.3 }}>
          <rect x="50" y="220" width="500" height="130" fill="#10B981" opacity="0.15" rx="8" />
          <text x="300" y="245" textAnchor="middle" fill="#10B981" fontSize="14" fontWeight="bold">
            You Manage
          </text>

          {/* Worker Nodes */}
          <g>
            <rect x="100" y="260" width="80" height="70" fill="#059669" opacity="0.8" rx="4" />
            <text x="140" y="280" textAnchor="middle" fill="white" fontSize="11" fontWeight="bold">
              Node 1
            </text>
            <circle cx="140" cy="300" r="8" fill="#FBBF24" />
            <text x="140" y="320" textAnchor="middle" fill="white" fontSize="8">
              Pods
            </text>
          </g>

          <g>
            <rect x="200" y="260" width="80" height="70" fill="#059669" opacity="0.8" rx="4" />
            <text x="240" y="280" textAnchor="middle" fill="white" fontSize="11" fontWeight="bold">
              Node 2
            </text>
            <circle cx="240" cy="300" r="8" fill="#FBBF24" />
            <text x="240" y="320" textAnchor="middle" fill="white" fontSize="8">
              Pods
            </text>
          </g>

          <g>
            <rect x="300" y="260" width="80" height="70" fill="#059669" opacity="0.8" rx="4" />
            <text x="340" y="280" textAnchor="middle" fill="white" fontSize="11" fontWeight="bold">
              Node 3
            </text>
            <circle cx="340" cy="300" r="8" fill="#FBBF24" />
            <text x="340" y="320" textAnchor="middle" fill="white" fontSize="8">
              Pods
            </text>
          </g>

          {/* Workloads indicator */}
          <g>
            <rect x="400" y="270" width="130" height="50" fill="#D946EF" opacity="0.2" rx="4" />
            <text x="465" y="290" textAnchor="middle" fill="#D946EF" fontSize="10" fontWeight="bold">
              Your Workloads
            </text>
            <text x="465" y="305" textAnchor="middle" fill="#D946EF" fontSize="9">
              Applications
            </text>
          </g>
        </motion.g>
      </svg>

      <div className="absolute bottom-4 left-4 text-xs text-harbor-muted">
        <p>
          <span style={{ color: currentProvider.color }}>Cloud provider</span> manages control plane,
        </p>
        <p>
          <span className="text-green-600">you</span> manage workloads and worker nodes
        </p>
      </div>
    </div>
  );
}
