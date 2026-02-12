import { motion } from 'motion/react';
import { useState, useEffect, useRef } from 'react';

const scheduleMarks = [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55];

export function CronJobAnimation() {
  const [currentMinute, setCurrentMinute] = useState(0);
  const [jobs, setJobs] = useState<{ id: number; status: 'running' | 'done' }[]>(
    []
  );
  const nextIdRef = useRef(1);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentMinute((prev) => {
        const next = (prev + 5) % 60;
        // Trigger job every 15 minutes (0, 15, 30, 45)
        if (next % 15 === 0) {
          const id = nextIdRef.current;
          nextIdRef.current += 1;
          setJobs((prevJobs) => {
            const completed = prevJobs.map((j) => ({ ...j, status: 'done' as const }));
            return [...completed.slice(-2), { id, status: 'running' as const }];
          });
        }
        return next;
      });
    }, 800);
    return () => clearInterval(interval);
  }, []);

  const angle = (currentMinute / 60) * 360 - 90;

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-4 gap-4">
      <motion.div
        className="text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <div className="text-xs font-bold text-cyan-400">
          CronJob: backup
        </div>
        <div className="text-[10px] font-mono text-harbor-muted">
          schedule: &quot;*/15 * * * *&quot;
        </div>
      </motion.div>

      {/* Clock face */}
      <div className="relative w-32 h-32">
        {/* Clock circle */}
        <div className="absolute inset-0 rounded-full border-2 border-harbor-border/40" />

        {/* Schedule marks */}
        {scheduleMarks.map((min) => {
          const markAngle = (min / 60) * 360 - 90;
          const isSchedule = min % 15 === 0;
          const rad = (markAngle * Math.PI) / 180;
          const x = 50 + 42 * Math.cos(rad);
          const y = 50 + 42 * Math.sin(rad);
          return (
            <div
              key={min}
              className="absolute text-[7px]"
              style={{
                left: `${x}%`,
                top: `${y}%`,
                transform: 'translate(-50%, -50%)',
                color: isSchedule ? '#06B6D4' : '#94A3B8',
                fontWeight: isSchedule ? 700 : 400,
                fontSize: isSchedule ? '9px' : '7px',
              }}
            >
              {isSchedule ? `⏰` : '·'}
            </div>
          );
        })}

        {/* Clock hand */}
        <motion.div
          className="absolute"
          style={{
            left: '50%',
            top: '50%',
            width: '40%',
            height: '2px',
            backgroundColor: '#06B6D4',
            transformOrigin: '0% 50%',
            borderRadius: '1px',
          }}
          animate={{ rotate: angle }}
          transition={{ duration: 0.3 }}
        />

        {/* Center dot */}
        <div
          className="absolute w-2 h-2 rounded-full bg-cyan-400"
          style={{ left: 'calc(50% - 4px)', top: 'calc(50% - 4px)' }}
        />

        {/* Current minute */}
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-[10px] text-harbor-muted mt-10 font-mono">
            :{String(currentMinute).padStart(2, '0')}
          </span>
        </div>
      </div>

      {/* Job history */}
      <div className="flex items-center gap-2">
        {jobs.map((job) => (
          <motion.div
            key={job.id}
            className="flex items-center gap-1 px-2 py-1 rounded border text-[9px]"
            style={{
              borderColor:
                job.status === 'running' ? '#06B6D440' : '#10B98140',
              backgroundColor:
                job.status === 'running'
                  ? 'rgba(6, 182, 212, 0.08)'
                  : 'rgba(16, 185, 129, 0.08)',
              color:
                job.status === 'running' ? '#06B6D4' : '#10B981',
            }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            {job.status === 'running' ? '🔄' : '✅'} Job #{job.id}
          </motion.div>
        ))}
        {jobs.length === 0 && (
          <span className="text-[9px] text-harbor-muted">
            Waiting for next schedule trigger...
          </span>
        )}
      </div>

      <motion.p
        className="text-[10px] text-harbor-muted"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        CronJobs create Jobs on a recurring schedule using cron syntax
      </motion.p>
    </div>
  );
}
