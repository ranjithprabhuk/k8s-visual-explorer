import { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';

export function ResourceRequestsLimitsAnimation() {
  const [cpuUsage, setCpuUsage] = useState(30);
  const [memoryUsage, setMemoryUsage] = useState(40);
  const [cpuThrottled, setCpuThrottled] = useState(false);
  const [oomKilled, setOomKilled] = useState(false);
  const throttleTimerRef = useRef<ReturnType<typeof setTimeout>>();
  const oomTimerRef = useRef<ReturnType<typeof setTimeout>>();

  const cpuRequest = 25;
  const cpuLimit = 50;
  const memoryRequest = 30;
  const memoryLimit = 60;

  useEffect(() => {
    return () => {
      if (throttleTimerRef.current) clearTimeout(throttleTimerRef.current);
      if (oomTimerRef.current) clearTimeout(oomTimerRef.current);
    };
  }, []);

  const increaseCpu = () => {
    setCpuUsage((prev) => {
      const newValue = Math.min(100, prev + 20);
      if (newValue >= cpuLimit) {
        setCpuThrottled(true);
        throttleTimerRef.current = setTimeout(() => setCpuThrottled(false), 2000);
      }
      return newValue;
    });
  };

  const increaseMemory = () => {
    setMemoryUsage((prev) => {
      const newValue = Math.min(100, prev + 20);
      if (newValue > memoryLimit) {
        setOomKilled(true);
        oomTimerRef.current = setTimeout(() => {
          setOomKilled(false);
          setMemoryUsage(40);
        }, 2000);
      }
      return newValue;
    });
  };

  const reset = () => {
    setCpuUsage(30);
    setMemoryUsage(40);
    setCpuThrottled(false);
    setOomKilled(false);
  };

  const ResourceGauge = ({
    label,
    usage,
    request,
    limit,
    unit,
  }: {
    label: string;
    usage: number;
    request: number;
    limit: number;
    unit: string;
  }) => (
    <div className="space-y-3">
      <div className="text-center text-sm font-semibold text-harbor-text">{label}</div>
      <div className="relative w-48 h-6 bg-harbor-border/30 rounded-full overflow-hidden">
        <motion.div
          className="absolute h-full bg-[#10B981]"
          style={{ width: `${request}%` }}
        />
        <motion.div
          className="absolute h-full bg-[#06B6D4]"
          style={{ width: `${usage}%` }}
          transition={{ duration: 0.3 }}
        />
        <div
          className="absolute h-full border-r-2 border-yellow-500"
          style={{ left: `${request}%` }}
        />
        <div
          className="absolute h-full border-r-2 border-red-500"
          style={{ left: `${limit}%` }}
        />
      </div>
      <div className="flex justify-between text-[10px]">
        <span className="text-[#10B981]">Request: {request}{unit}</span>
        <span className="text-[#06B6D4]">Usage: {usage}{unit}</span>
        <span className="text-red-500">Limit: {limit}{unit}</span>
      </div>
    </div>
  );

  return (
    <div className="w-full h-full flex flex-col items-center justify-center gap-8 p-8">
      <div className="text-center space-y-2">
        <h3 className="text-lg font-semibold text-harbor-text">
          Resource Requests & Limits
        </h3>
        <p className="text-sm text-harbor-muted">
          Guaranteed resources and maximum caps
        </p>
      </div>

      <div className="space-y-6">
        {oomKilled ? (
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-center space-y-4"
          >
            <div className="text-6xl">💥</div>
            <div className="text-lg font-bold text-red-500">OOMKilled</div>
            <div className="text-xs text-harbor-muted">Container exceeded memory limit</div>
          </motion.div>
        ) : (
          <>
            <div className="flex items-center gap-8">
              <div className="text-4xl">📦</div>
              <div className="space-y-6">
                <ResourceGauge
                  label="CPU"
                  usage={cpuUsage}
                  request={cpuRequest}
                  limit={cpuLimit}
                  unit="m"
                />
                <ResourceGauge
                  label="Memory"
                  usage={memoryUsage}
                  request={memoryRequest}
                  limit={memoryLimit}
                  unit="Mi"
                />
              </div>
            </div>

            {cpuThrottled && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center p-3 bg-yellow-500/20 border border-yellow-500 rounded-lg"
              >
                <div className="text-xs text-yellow-500">
                  ⚠️ CPU Throttled - Approaching limit
                </div>
              </motion.div>
            )}
          </>
        )}
      </div>

      <div className="flex gap-3">
        <button
          onClick={increaseCpu}
          disabled={oomKilled}
          className="text-[10px] px-3 py-1 rounded-full bg-harbor-border/50 text-harbor-muted hover:bg-harbor-border transition-colors disabled:opacity-40"
        >
          Increase CPU Load
        </button>
        <button
          onClick={increaseMemory}
          disabled={oomKilled}
          className="text-[10px] px-3 py-1 rounded-full bg-harbor-border/50 text-harbor-muted hover:bg-harbor-border transition-colors disabled:opacity-40"
        >
          Increase Memory
        </button>
        <button
          onClick={reset}
          className="text-[10px] px-3 py-1 rounded-full bg-harbor-border/50 text-harbor-muted hover:bg-harbor-border transition-colors disabled:opacity-40"
        >
          Reset
        </button>
      </div>

      <div className="flex gap-6 text-[10px] text-harbor-subtle">
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 bg-[#10B981] rounded"></div>
          <span>Request (Guaranteed)</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 bg-[#06B6D4] rounded"></div>
          <span>Current Usage</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 bg-red-500 rounded"></div>
          <span>Limit (Maximum)</span>
        </div>
      </div>
    </div>
  );
}
