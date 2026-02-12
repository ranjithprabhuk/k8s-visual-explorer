import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface Span {
  service: string;
  operation: string;
  duration: number;
  startTime: number;
  color: string;
  icon: string;
}

export const DistributedTracingAnimation = () => {
  const [traceId, setTraceId] = useState('');
  const [activeSpan, setActiveSpan] = useState<number>(-1);
  const [isTracing, setIsTracing] = useState(false);
  const [completedTraces, setCompletedTraces] = useState(0);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  const spans: Span[] = [
    { service: 'Frontend', operation: 'GET /users', duration: 450, startTime: 0, color: 'bg-blue-500', icon: '🌐' },
    { service: 'API Gateway', operation: 'auth_check', duration: 180, startTime: 50, color: 'bg-purple-500', icon: '🔐' },
    { service: 'User Service', operation: 'fetch_user', duration: 220, startTime: 100, color: 'bg-green-500', icon: '👤' },
    { service: 'Database', operation: 'SELECT users', duration: 150, startTime: 150, color: 'bg-orange-500', icon: '💾' },
  ];

  const generateTraceId = () => {
    return Math.random().toString(36).substring(2, 10).toUpperCase();
  };

  useEffect(() => {
    const runTrace = () => {
      const newTraceId = generateTraceId();
      setTraceId(newTraceId);
      setIsTracing(true);
      setActiveSpan(-1);

      spans.forEach((span, index) => {
        const timer = setTimeout(() => {
          setActiveSpan(index);

          if (index === spans.length - 1) {
            const completeTimer = setTimeout(() => {
              setActiveSpan(-1);
              setIsTracing(false);
              setCompletedTraces((prev) => prev + 1);
            }, span.duration);
            timersRef.current.push(completeTimer);
          }
        }, span.startTime);

        timersRef.current.push(timer);
      });
    };

    const interval = setInterval(runTrace, 5000);
    runTrace();

    return () => {
      clearInterval(interval);
      timersRef.current.forEach(clearTimeout);
      timersRef.current = [];
    };
  }, []);

  const totalDuration = Math.max(...spans.map((s) => s.startTime + s.duration));

  return (
    <div className="flex flex-col items-center justify-center h-full space-y-6 p-4">
      <div className="text-center">
        <h3 className="text-lg font-semibold text-harbor-text flex items-center justify-center gap-2">
          <span>🔗</span>
          <span>Distributed Tracing</span>
        </h3>
        <p className="text-xs text-harbor-muted mt-1">Track requests across microservices</p>
      </div>

      <div className="bg-harbor-surface border border-harbor-border rounded-lg p-4 w-full max-w-2xl">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <span className="text-xs text-harbor-muted">Trace ID:</span>
            <span className="text-xs font-mono text-purple-400">{traceId || '--------'}</span>
          </div>
          <div className="flex items-center gap-2">
            <AnimatePresence>
              {isTracing && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  className="w-2 h-2 bg-green-500 rounded-full"
                />
              )}
            </AnimatePresence>
            <span className="text-xs text-harbor-muted">{isTracing ? 'Tracing...' : 'Idle'}</span>
          </div>
        </div>

        <div className="space-y-3">
          {spans.map((span, index) => {
            const isCurrent = activeSpan === index;
            return (
              <div key={index} className="relative">
                <div className="flex items-center gap-3 mb-1">
                  <div className="text-xl">{span.icon}</div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-sm font-semibold text-harbor-text">{span.service}</span>
                        <span className="text-xs text-harbor-muted ml-2">{span.operation}</span>
                      </div>
                      <span className="text-xs text-harbor-muted">{span.duration}ms</span>
                    </div>

                    <div className="relative h-6 bg-harbor-border/30 rounded mt-1">
                      <motion.div
                        className={`absolute h-full rounded ${span.color} flex items-center justify-end pr-2`}
                        initial={{ width: 0 }}
                        animate={{
                          width: `${(span.duration / totalDuration) * 100}%`,
                          left: `${(span.startTime / totalDuration) * 100}%`,
                        }}
                        transition={{ duration: 0.3 }}
                      >
                        <AnimatePresence>
                          {isCurrent && (
                            <motion.div
                              initial={{ scale: 0 }}
                              animate={{ scale: [1, 1.2, 1] }}
                              exit={{ scale: 0 }}
                              transition={{ duration: 0.5, repeat: Infinity }}
                              className="w-1.5 h-1.5 bg-white rounded-full"
                            />
                          )}
                        </AnimatePresence>
                      </motion.div>

                      <div className="absolute inset-0 flex items-center px-2">
                        <div className="text-[9px] text-harbor-muted">
                          {span.startTime}ms → {span.startTime + span.duration}ms
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {index < spans.length - 1 && (
                  <div className="absolute left-[26px] top-8 w-0.5 h-4 bg-harbor-border" />
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-4 pt-3 border-t border-harbor-border flex items-center justify-between text-xs">
          <span className="text-harbor-muted">Total Duration:</span>
          <span className="text-harbor-text font-semibold">{totalDuration}ms</span>
        </div>
      </div>

      <div className="bg-harbor-surface p-3 rounded-lg w-full max-w-2xl">
        <div className="grid grid-cols-3 gap-4 text-xs">
          <div className="flex justify-between">
            <span className="text-harbor-muted">Traces:</span>
            <span className="text-harbor-text">{completedTraces}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-harbor-muted">Spans/Trace:</span>
            <span className="text-harbor-text">{spans.length}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-harbor-muted">Backend:</span>
            <span className="text-harbor-text">Jaeger</span>
          </div>
        </div>
      </div>
    </div>
  );
};
