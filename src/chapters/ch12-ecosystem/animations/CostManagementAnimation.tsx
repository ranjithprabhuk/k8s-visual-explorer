import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface Resource {
  id: string;
  name: string;
  type: string;
  requested: number;
  used: number;
  cost: number;
  efficiency: number;
}

const initialResources: Resource[] = [
  { id: '1', name: 'frontend', type: 'cpu', requested: 4, used: 1.2, cost: 48, efficiency: 30 },
  { id: '2', name: 'api', type: 'cpu', requested: 8, used: 3.5, cost: 96, efficiency: 44 },
  { id: '3', name: 'database', type: 'cpu', requested: 16, used: 14, cost: 192, efficiency: 88 },
  { id: '4', name: 'worker', type: 'cpu', requested: 2, used: 0.3, cost: 24, efficiency: 15 },
];

export function CostManagementAnimation() {
  const [resources, setResources] = useState<Resource[]>(initialResources);
  const [selectedResource, setSelectedResource] = useState<string | null>(null);
  const [showRecommendations, setShowRecommendations] = useState(false);
  const [totalCost, setTotalCost] = useState(360);
  const [optimizedCost, setOptimizedCost] = useState(360);
  const timerRef = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => {
    const sequence = async () => {
      setResources(initialResources);
      setSelectedResource(null);
      setShowRecommendations(false);
      setTotalCost(360);
      setOptimizedCost(360);
      await wait(2000);

      setSelectedResource('1');
      await wait(1500);

      setShowRecommendations(true);
      setOptimizedCost(240);
      await wait(3000);

      setSelectedResource('4');
      await wait(2000);

      setShowRecommendations(false);
      setSelectedResource(null);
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

  const getEfficiencyColor = (efficiency: number): string => {
    if (efficiency >= 70) return '#10B981';
    if (efficiency >= 40) return '#F59E0B';
    return '#EF4444';
  };

  return (
    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-harbor-darker to-[#0a3a3a] p-4">
      <svg viewBox="0 0 700 400" className="w-full h-full">
        <defs>
          <linearGradient id="costGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#14B8A6" />
            <stop offset="100%" stopColor="#0D9488" />
          </linearGradient>
          <filter id="costGlow">
            <feGaussianBlur stdDeviation="2" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Title */}
        <text x="350" y="30" textAnchor="middle" fill="#14B8A6" fontSize="18" fontWeight="bold">
          Cost Management Dashboard
        </text>

        {/* Cost Summary */}
        <g>
          <rect x="20" y="50" width="200" height="100" rx="6" fill="#1E293B" stroke="#14B8A6" strokeWidth="2" />
          <text x="120" y="75" textAnchor="middle" fill="#14B8A6" fontSize="14" fontWeight="bold">
            Monthly Cost
          </text>
          <motion.text
            x="120"
            y="110"
            textAnchor="middle"
            fill="#CBD5E1"
            fontSize="28"
            fontWeight="bold"
            key={totalCost}
            initial={{ scale: 1.2, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            ${totalCost}
          </motion.text>
          <text x="120" y="135" textAnchor="middle" fill="#94A3B8" fontSize="10">
            Current spend
          </text>
        </g>

        {/* Potential Savings */}
        <AnimatePresence>
          {showRecommendations && (
            <motion.g
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <rect x="240" y="50" width="200" height="100" rx="6" fill="#1E293B" stroke="#10B981" strokeWidth="2" />
              <text x="340" y="75" textAnchor="middle" fill="#10B981" fontSize="14" fontWeight="bold">
                Potential Savings
              </text>
              <text x="340" y="110" textAnchor="middle" fill="#10B981" fontSize="28" fontWeight="bold">
                ${totalCost - optimizedCost}
              </text>
              <text x="340" y="135" textAnchor="middle" fill="#94A3B8" fontSize="10">
                {Math.round(((totalCost - optimizedCost) / totalCost) * 100)}% reduction
              </text>
            </motion.g>
          )}
        </AnimatePresence>

        {/* Resource Breakdown */}
        <text x="20" y="180" fill="#14B8A6" fontSize="14" fontWeight="bold">
          Resource Utilization
        </text>

        {resources.map((resource, index) => {
          const isSelected = selectedResource === resource.id;
          return (
            <motion.g
              key={resource.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              {/* Resource Card */}
              <rect
                x="20"
                y={200 + index * 45}
                width="420"
                height="38"
                rx="4"
                fill={isSelected ? '#1E293B' : '#0F172A'}
                stroke={isSelected ? getEfficiencyColor(resource.efficiency) : '#334155'}
                strokeWidth={isSelected ? '3' : '1'}
                filter={isSelected ? 'url(#costGlow)' : undefined}
              />

              {/* Resource Name */}
              <text x="30" y={220 + index * 45} fill="#CBD5E1" fontSize="12" fontWeight="bold">
                {resource.name}
              </text>

              {/* Usage Bar */}
              <rect x="120" y={208 + index * 45} width="200" height="20" rx="3" fill="#334155" />
              <motion.rect
                x="120"
                y={208 + index * 45}
                width={(resource.used / resource.requested) * 200}
                height="20"
                rx="3"
                fill={getEfficiencyColor(resource.efficiency)}
                initial={{ width: 0 }}
                animate={{ width: (resource.used / resource.requested) * 200 }}
                transition={{ duration: 1, delay: index * 0.1 + 0.5 }}
              />
              <text x="220" y={222 + index * 45} textAnchor="middle" fill="white" fontSize="9">
                {resource.used} / {resource.requested} cores
              </text>

              {/* Efficiency Badge */}
              <circle cx="350" cy={218 + index * 45} r="12" fill={getEfficiencyColor(resource.efficiency)} opacity="0.3" />
              <text x="350" y={222 + index * 45} textAnchor="middle" fill={getEfficiencyColor(resource.efficiency)} fontSize="10" fontWeight="bold">
                {resource.efficiency}%
              </text>

              {/* Cost */}
              <text x="400" y={222 + index * 45} fill="#CBD5E1" fontSize="11" fontWeight="bold">
                ${resource.cost}/mo
              </text>
            </motion.g>
          );
        })}

        {/* Recommendations Panel */}
        <AnimatePresence>
          {showRecommendations && selectedResource && (
            <motion.g
              initial={{ opacity: 0, scale: 0.9, x: 50 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.9, x: 50 }}
              transition={{ type: 'spring', stiffness: 200 }}
            >
              <rect x="460" y="200" width="220" height="180" rx="6" fill="#1E293B" stroke="#F59E0B" strokeWidth="2" filter="url(#costGlow)" />
              <text x="570" y="225" textAnchor="middle" fill="#F59E0B" fontSize="14" fontWeight="bold">
                💡 Recommendations
              </text>

              {selectedResource === '1' && (
                <>
                  <text x="470" y="250" fill="#CBD5E1" fontSize="10" fontWeight="bold">
                    Frontend Pod
                  </text>
                  <text x="470" y="270" fill="#94A3B8" fontSize="9">
                    • Reduce CPU request:
                  </text>
                  <text x="480" y="285" fill="#10B981" fontSize="9">
                    4 cores → 2 cores
                  </text>
                  <text x="470" y="305" fill="#94A3B8" fontSize="9">
                    • Use burstable QoS
                  </text>
                  <text x="470" y="325" fill="#94A3B8" fontSize="9">
                    • Enable HPA
                  </text>
                  <rect x="470" y="335" width="160" height="30" rx="4" fill="#10B981" opacity="0.2" />
                  <text x="550" y="355" textAnchor="middle" fill="#10B981" fontSize="11" fontWeight="bold">
                    Save $24/month
                  </text>
                </>
              )}

              {selectedResource === '4' && (
                <>
                  <text x="470" y="250" fill="#CBD5E1" fontSize="10" fontWeight="bold">
                    Worker Pod
                  </text>
                  <text x="470" y="270" fill="#94A3B8" fontSize="9">
                    • Very low utilization (15%)
                  </text>
                  <text x="470" y="290" fill="#94A3B8" fontSize="9">
                    • Consider spot instances
                  </text>
                  <text x="470" y="310" fill="#94A3B8" fontSize="9">
                    • Or scale to zero with
                  </text>
                  <text x="480" y="325" fill="#14B8A6" fontSize="9">
                    Knative
                  </text>
                  <rect x="470" y="335" width="160" height="30" rx="4" fill="#10B981" opacity="0.2" />
                  <text x="550" y="355" textAnchor="middle" fill="#10B981" fontSize="11" fontWeight="bold">
                    Save $18/month
                  </text>
                </>
              )}
            </motion.g>
          )}
        </AnimatePresence>

        {/* Legend */}
        <g>
          <text x="20" y="385" fill="#94A3B8" fontSize="10">
            Efficiency:
          </text>
          <circle cx="80" cy="382" r="5" fill="#10B981" />
          <text x="88" y="385" fill="#94A3B8" fontSize="9">
            Good ≥70%
          </text>
          <circle cx="150" cy="382" r="5" fill="#F59E0B" />
          <text x="158" y="385" fill="#94A3B8" fontSize="9">
            Fair 40-69%
          </text>
          <circle cx="230" cy="382" r="5" fill="#EF4444" />
          <text x="238" y="385" fill="#94A3B8" fontSize="9">
            Poor &lt;40%
          </text>
        </g>
      </svg>
    </div>
  );
}

export default CostManagementAnimation;
