import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface LogEntry {
  id: number;
  message: string;
  level: 'info' | 'warn' | 'error';
  timestamp: string;
}

const LOG_TEMPLATES = [
  { message: 'Server started on port 8080', level: 'info' as const },
  { message: 'Incoming request: GET /api/users', level: 'info' as const },
  { message: 'Database connection established', level: 'info' as const },
  { message: 'Cache miss for key: user_123', level: 'warn' as const },
  { message: 'Slow query detected: 2.3s', level: 'warn' as const },
  { message: 'Failed to connect to Redis', level: 'error' as const },
  { message: 'Authentication successful for user: admin', level: 'info' as const },
  { message: 'Rate limit exceeded for IP: 192.168.1.1', level: 'warn' as const },
];

export const LoggingAnimation = () => {
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [isCollecting, setIsCollecting] = useState(false);
  const [collectedCount, setCollectedCount] = useState(0);
  const logIdRef = useRef(0);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    const addLog = () => {
      const template = LOG_TEMPLATES[Math.floor(Math.random() * LOG_TEMPLATES.length)];
      const now = new Date();
      const timestamp = now.toLocaleTimeString();

      const newLog: LogEntry = {
        id: logIdRef.current++,
        message: template.message,
        level: template.level,
        timestamp,
      };

      setLogs((prev) => [newLog, ...prev].slice(0, 8));
    };

    const interval = setInterval(addLog, 1500);
    addLog();

    return () => {
      clearInterval(interval);
      timersRef.current.forEach(clearTimeout);
      timersRef.current = [];
    };
  }, []);

  useEffect(() => {
    const collectInterval = setInterval(() => {
      setIsCollecting(true);
      setCollectedCount((prev) => prev + 1);

      const timer = setTimeout(() => {
        setIsCollecting(false);
      }, 800);

      timersRef.current.push(timer);
    }, 3000);

    return () => clearInterval(collectInterval);
  }, []);

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'info':
        return 'text-blue-400';
      case 'warn':
        return 'text-yellow-400';
      case 'error':
        return 'text-red-400';
      default:
        return 'text-harbor-text';
    }
  };


  return (
    <div className="flex flex-col items-center justify-center h-full space-y-4 p-4">
      <div className="text-center">
        <h3 className="text-lg font-semibold text-harbor-text flex items-center justify-center gap-2">
          <span>📝</span>
          <span>Container Logging Pipeline</span>
        </h3>
        <p className="text-xs text-harbor-muted mt-1">Stdout/stderr to centralized storage</p>
      </div>

      <div className="flex items-center gap-6">
        <motion.div
          className="flex flex-col items-center"
          animate={logs.length > 0 ? { scale: [1, 1.05, 1] } : {}}
          transition={{ duration: 0.5 }}
        >
          <div className="w-24 h-24 rounded-lg bg-purple-500/20 border-2 border-purple-500 flex items-center justify-center text-3xl mb-2">
            📦
          </div>
          <div className="text-xs text-harbor-muted">Container</div>
          <div className="text-[10px] text-harbor-muted">writing logs</div>
        </motion.div>

        <motion.div
          className="flex flex-col items-center"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="text-2xl">→</div>
        </motion.div>

        <motion.div
          className="flex flex-col items-center"
          animate={isCollecting ? { scale: [1, 1.1, 1] } : {}}
          transition={{ duration: 0.8 }}
        >
          <div
            className={`w-24 h-24 rounded-lg flex items-center justify-center text-3xl mb-2 transition-colors ${
              isCollecting ? 'bg-green-500/20 border-2 border-green-500' : 'bg-harbor-surface border-2 border-harbor-border'
            }`}
          >
            🚚
          </div>
          <div className="text-xs text-harbor-muted">DaemonSet</div>
          <div className="text-[10px] text-harbor-muted">collecting</div>
        </motion.div>

        <motion.div
          className="flex flex-col items-center"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
        >
          <div className="text-2xl">→</div>
        </motion.div>

        <div className="flex flex-col items-center">
          <div className="w-24 h-24 rounded-lg bg-blue-500/20 border-2 border-blue-500 flex items-center justify-center text-3xl mb-2">
            💾
          </div>
          <div className="text-xs text-harbor-muted">Central Logs</div>
          <div className="text-[10px] text-harbor-muted">{collectedCount} batches</div>
        </div>
      </div>

      <div className="w-full max-w-2xl bg-harbor-surface border border-harbor-border rounded-lg overflow-hidden">
        <div className="bg-harbor-border/30 px-3 py-2 border-b border-harbor-border flex items-center justify-between">
          <div className="text-xs font-semibold text-harbor-text">Container stdout/stderr</div>
          <div className="text-[10px] text-harbor-muted">kubectl logs mypod</div>
        </div>

        <div className="h-48 overflow-hidden font-mono">
          <AnimatePresence initial={false}>
            {logs.map((log) => (
              <motion.div
                key={log.id}
                initial={{ opacity: 0, x: -20, height: 0 }}
                animate={{ opacity: 1, x: 0, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="px-3 py-1.5 border-b border-harbor-border/30 flex items-start gap-2 text-[10px]"
              >
                <span className="text-harbor-muted shrink-0">{log.timestamp}</span>
                <span className={`font-semibold uppercase shrink-0 ${getLevelColor(log.level)}`}>[{log.level}]</span>
                <span className="text-harbor-text">{log.message}</span>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      <div className="bg-harbor-surface p-3 rounded-lg w-full max-w-2xl">
        <div className="grid grid-cols-3 gap-4 text-xs">
          <div className="flex justify-between">
            <span className="text-harbor-muted">Pattern:</span>
            <span className="text-harbor-text">Cluster-level</span>
          </div>
          <div className="flex justify-between">
            <span className="text-harbor-muted">Collector:</span>
            <span className="text-harbor-text">Fluent Bit</span>
          </div>
          <div className="flex justify-between">
            <span className="text-harbor-muted">Backend:</span>
            <span className="text-harbor-text">Elasticsearch</span>
          </div>
        </div>
      </div>
    </div>
  );
};
