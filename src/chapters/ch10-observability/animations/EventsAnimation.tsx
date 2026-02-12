import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface Event {
  id: number;
  type: 'Normal' | 'Warning';
  reason: string;
  message: string;
  component: string;
  timestamp: string;
}

const EVENT_TEMPLATES = [
  { type: 'Normal' as const, reason: 'Scheduled', message: 'Successfully assigned default/mypod to node-1', component: 'scheduler' },
  { type: 'Normal' as const, reason: 'Pulling', message: 'Pulling image nginx:1.21', component: 'kubelet' },
  { type: 'Normal' as const, reason: 'Pulled', message: 'Successfully pulled image nginx:1.21', component: 'kubelet' },
  { type: 'Normal' as const, reason: 'Created', message: 'Created container nginx', component: 'kubelet' },
  { type: 'Normal' as const, reason: 'Started', message: 'Started container nginx', component: 'kubelet' },
  { type: 'Warning' as const, reason: 'BackOff', message: 'Back-off restarting failed container', component: 'kubelet' },
  { type: 'Warning' as const, reason: 'FailedScheduling', message: 'No nodes are available', component: 'scheduler' },
  { type: 'Warning' as const, reason: 'Unhealthy', message: 'Liveness probe failed: HTTP probe failed', component: 'kubelet' },
  { type: 'Normal' as const, reason: 'NodeReady', message: 'Node node-1 status is now: NodeReady', component: 'node-controller' },
  { type: 'Warning' as const, reason: 'NodeNotReady', message: 'Node node-2 status is now: NodeNotReady', component: 'node-controller' },
  { type: 'Normal' as const, reason: 'VolumeMount', message: 'Mounted volume pvc-123', component: 'kubelet' },
  { type: 'Normal' as const, reason: 'ScalingReplicaSet', message: 'Scaled up replica set to 3', component: 'deployment-controller' },
];

export const EventsAnimation = () => {
  const [events, setEvents] = useState<Event[]>([]);
  const [eventCount, setEventCount] = useState(0);
  const eventIdRef = useRef(0);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    const addEvent = () => {
      const template = EVENT_TEMPLATES[Math.floor(Math.random() * EVENT_TEMPLATES.length)];
      const now = new Date();
      const timestamp = now.toLocaleTimeString();

      const newEvent: Event = {
        id: eventIdRef.current++,
        type: template.type,
        reason: template.reason,
        message: template.message,
        component: template.component,
        timestamp,
      };

      setEvents((prev) => [newEvent, ...prev].slice(0, 6));
      setEventCount((prev) => prev + 1);

      const removeTimer = setTimeout(() => {
        setEvents((prev) => prev.filter((e) => e.id !== newEvent.id));
      }, 12000);

      timersRef.current.push(removeTimer);
    };

    const interval = setInterval(addEvent, 2000);
    addEvent();
    const timer1 = setTimeout(addEvent, 500);
    const timer2 = setTimeout(addEvent, 1000);
    timersRef.current.push(timer1, timer2);

    return () => {
      clearInterval(interval);
      timersRef.current.forEach(clearTimeout);
      timersRef.current = [];
    };
  }, []);

  return (
    <div className="flex flex-col items-center justify-center h-full space-y-4 p-4">
      <div className="text-center">
        <h3 className="text-lg font-semibold text-harbor-text flex items-center justify-center gap-2">
          <span>📰</span>
          <span>Kubernetes Events</span>
        </h3>
        <p className="text-xs text-harbor-muted mt-1">Cluster activity stream (1h TTL)</p>
      </div>

      <div className="w-full max-w-2xl bg-harbor-surface border border-harbor-border rounded-lg overflow-hidden">
        <div className="bg-harbor-border/30 px-4 py-2 border-b border-harbor-border">
          <div className="grid grid-cols-[80px_100px_120px_1fr] gap-3 text-[10px] font-semibold text-harbor-muted uppercase">
            <div>Time</div>
            <div>Type</div>
            <div>Reason</div>
            <div>Message</div>
          </div>
        </div>

        <div className="h-64 overflow-hidden">
          <AnimatePresence initial={false}>
            {events.map((event, index) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: -20, height: 0 }}
                animate={{ opacity: 1, y: 0, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className={`border-b border-harbor-border/50 ${
                  index === 0 ? 'bg-purple-500/5' : ''
                }`}
              >
                <div className="grid grid-cols-[80px_100px_120px_1fr] gap-3 px-4 py-2 text-xs items-center">
                  <div className="text-harbor-muted text-[10px]">{event.timestamp}</div>
                  <div className="flex items-center gap-1">
                    <div
                      className={`w-1.5 h-1.5 rounded-full ${
                        event.type === 'Normal' ? 'bg-blue-400' : 'bg-yellow-400'
                      }`}
                    />
                    <span
                      className={`text-[10px] font-semibold ${
                        event.type === 'Normal' ? 'text-blue-400' : 'text-yellow-400'
                      }`}
                    >
                      {event.type}
                    </span>
                  </div>
                  <div className="text-harbor-text text-[10px] font-mono">{event.reason}</div>
                  <div className="text-harbor-muted text-[10px] truncate">{event.message}</div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {events.length === 0 && (
            <div className="flex items-center justify-center h-full text-harbor-muted text-sm">
              Waiting for events...
            </div>
          )}
        </div>
      </div>

      <div className="bg-harbor-surface p-3 rounded-lg w-full max-w-2xl">
        <div className="grid grid-cols-3 gap-4 text-xs">
          <div className="flex justify-between">
            <span className="text-harbor-muted">Total Events:</span>
            <span className="text-harbor-text">{eventCount}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-harbor-muted">TTL:</span>
            <span className="text-harbor-text">1 hour</span>
          </div>
          <div className="flex justify-between">
            <span className="text-harbor-muted">Visible:</span>
            <span className="text-harbor-text">{events.length}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
