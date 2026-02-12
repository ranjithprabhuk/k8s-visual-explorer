import type { ComponentType } from 'react';
import { LivenessProbeAnimation } from './LivenessProbeAnimation';
import { ReadinessProbeAnimation } from './ReadinessProbeAnimation';
import { StartupProbeAnimation } from './StartupProbeAnimation';
import { ProbeTypesAnimation } from './ProbeTypesAnimation';
import { MetricsServerAnimation } from './MetricsServerAnimation';
import { EventsAnimation } from './EventsAnimation';
import { LoggingAnimation } from './LoggingAnimation';
import { DistributedTracingAnimation } from './DistributedTracingAnimation';

export const ch10Animations: Record<string, ComponentType> = {
  'liveness-probe': LivenessProbeAnimation,
  'readiness-probe': ReadinessProbeAnimation,
  'startup-probe': StartupProbeAnimation,
  'probe-types': ProbeTypesAnimation,
  'metrics-server': MetricsServerAnimation,
  events: EventsAnimation,
  logging: LoggingAnimation,
  'distributed-tracing': DistributedTracingAnimation,
};
