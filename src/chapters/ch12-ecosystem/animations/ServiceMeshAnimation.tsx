import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface Service {
  id: string;
  name: string;
  x: number;
  y: number;
}

interface Request {
  id: string;
  from: string;
  to: string;
  encrypted: boolean;
}

const services: Service[] = [
  { id: 'frontend', name: 'Frontend', x: 100, y: 150 },
  { id: 'api', name: 'API', x: 300, y: 150 },
  { id: 'db', name: 'Database', x: 500, y: 150 },
];

export function ServiceMeshAnimation() {
  const [activeRequests, setActiveRequests] = useState<Request[]>([]);
  const [showMetrics, setShowMetrics] = useState(false);
  const [trafficSplit, setTrafficSplit] = useState(false);
  const requestCountRef = useRef(0);
  const timerRef = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => {
    const sequence = async () => {
      setActiveRequests([]);
      setShowMetrics(false);
      setTrafficSplit(false);
      await wait(1500);

      sendRequest('frontend', 'api');
      await wait(800);

      sendRequest('api', 'db');
      await wait(1000);

      setShowMetrics(true);
      await wait(2000);

      setTrafficSplit(true);
      sendRequest('frontend', 'api');
      await wait(800);

      sendRequest('frontend', 'api');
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

  const sendRequest = (from: string, to: string) => {
    const id = `req-${requestCountRef.current++}`;
    setActiveRequests((prev) => [...prev, { id, from, to, encrypted: true }]);
    setTimeout(() => {
      setActiveRequests((prev) => prev.filter((r) => r.id !== id));
    }, 1500);
  };

  const getServicePosition = (serviceId: string) => {
    const service = services.find((s) => s.id === serviceId);
    return service ? { x: service.x, y: service.y } : { x: 0, y: 0 };
  };

  return (
    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-harbor-darker to-[#0a3a3a]">
      <svg viewBox="0 0 600 350" className="w-full h-full">
        <defs>
          <linearGradient id="meshGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#14B8A6" />
            <stop offset="100%" stopColor="#0D9488" />
          </linearGradient>
          <filter id="meshGlow">
            <feGaussianBlur stdDeviation="2" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Mesh Network Lines */}
        <g opacity="0.3">
          <line x1="100" y1="150" x2="300" y2="150" stroke="#14B8A6" strokeWidth="1" strokeDasharray="5,5" />
          <line x1="300" y1="150" x2="500" y2="150" stroke="#14B8A6" strokeWidth="1" strokeDasharray="5,5" />
        </g>

        {/* Services with Sidecars */}
        {services.map((service, index) => (
          <motion.g
            key={service.id}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.2, duration: 0.5 }}
          >
            {/* Service Pod */}
            <rect
              x={service.x - 40}
              y={service.y - 30}
              width="80"
              height="60"
              rx="8"
              fill="#1E293B"
              stroke="#475569"
              strokeWidth="2"
            />
            <text x={service.x} y={service.y - 5} textAnchor="middle" fill="#CBD5E1" fontSize="12" fontWeight="bold">
              {service.name}
            </text>

            {/* Sidecar Proxy */}
            <rect
              x={service.x - 35}
              y={service.y + 5}
              width="70"
              height="20"
              rx="4"
              fill="url(#meshGradient)"
              opacity="0.8"
              filter="url(#meshGlow)"
            />
            <text x={service.x} y={service.y + 19} textAnchor="middle" fill="white" fontSize="9" fontWeight="bold">
              Envoy Proxy
            </text>

            {/* Sidecar Icon */}
            <circle cx={service.x - 45} cy={service.y} r="8" fill="#14B8A6" opacity="0.6" />
            <text x={service.x - 45} y={service.y + 4} textAnchor="middle" fill="white" fontSize="10">
              🔒
            </text>
          </motion.g>
        ))}

        {/* Encrypted Requests */}
        <AnimatePresence>
          {activeRequests.map((request) => {
            const fromPos = getServicePosition(request.from);
            const toPos = getServicePosition(request.to);
            return (
              <motion.g
                key={request.id}
                initial={{ x: fromPos.x, opacity: 0 }}
                animate={{ x: toPos.x, opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.5, ease: 'easeInOut' }}
              >
                <circle cx={0} cy={fromPos.y} r="6" fill="#10B981" filter="url(#meshGlow)">
                  <animate attributeName="r" values="6;8;6" dur="0.5s" repeatCount="indefinite" />
                </circle>
                <text x={0} y={fromPos.y + 4} textAnchor="middle" fill="white" fontSize="8">
                  🔐
                </text>
              </motion.g>
            );
          })}
        </AnimatePresence>

        {/* Metrics Panel */}
        <AnimatePresence>
          {showMetrics && (
            <motion.g initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              <rect x="420" y="220" width="160" height="100" rx="6" fill="#1E293B" stroke="#14B8A6" strokeWidth="2" />
              <text x="500" y="240" textAnchor="middle" fill="#14B8A6" fontSize="12" fontWeight="bold">
                Telemetry
              </text>
              <text x="430" y="260" fill="#CBD5E1" fontSize="9">
                ✓ mTLS: Enabled
              </text>
              <text x="430" y="275" fill="#CBD5E1" fontSize="9">
                ⚡ Latency: 45ms
              </text>
              <text x="430" y="290" fill="#CBD5E1" fontSize="9">
                📊 Success Rate: 99.8%
              </text>
              <text x="430" y="305" fill="#CBD5E1" fontSize="9">
                🔄 Req/sec: 1,250
              </text>
            </motion.g>
          )}
        </AnimatePresence>

        {/* Traffic Split Indicator */}
        <AnimatePresence>
          {trafficSplit && (
            <motion.g initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }}>
              <rect x="20" y="220" width="160" height="100" rx="6" fill="#1E293B" stroke="#F59E0B" strokeWidth="2" />
              <text x="100" y="240" textAnchor="middle" fill="#F59E0B" fontSize="12" fontWeight="bold">
                Traffic Split
              </text>
              <rect x="30" y="250" width="70" height="12" fill="#10B981" rx="2" />
              <text x="65" y="260" textAnchor="middle" fill="white" fontSize="9">
                v1: 90%
              </text>
              <rect x="30" y="268" width="20" height="12" fill="#3B82F6" rx="2" />
              <text x="65" y="278" textAnchor="middle" fill="#CBD5E1" fontSize="9">
                v2: 10%
              </text>
              <text x="100" y="300" textAnchor="middle" fill="#94A3B8" fontSize="8" fontStyle="italic">
                Canary deployment
              </text>
            </motion.g>
          )}
        </AnimatePresence>

        {/* Title */}
        <motion.text
          x="300"
          y="40"
          textAnchor="middle"
          fill="#14B8A6"
          fontSize="16"
          fontWeight="bold"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          Service Mesh - Encrypted Communication
        </motion.text>

        {/* Description */}
        <motion.text
          x="300"
          y="330"
          textAnchor="middle"
          fill="#94A3B8"
          fontSize="11"
          fontStyle="italic"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.5 }}
        >
          Sidecar proxies handle mTLS, observability, and traffic management
        </motion.text>
      </svg>
    </div>
  );
}

export default ServiceMeshAnimation;
