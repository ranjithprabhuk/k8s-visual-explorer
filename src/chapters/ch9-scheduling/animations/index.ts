import type { ComponentType } from 'react';
import { SchedulingPipelineAnimation } from './SchedulingPipelineAnimation';
import { NodeSelectorAnimation } from './NodeSelectorAnimation';
import { NodeAffinityAnimation } from './NodeAffinityAnimation';
import { PodAffinityAnimation } from './PodAffinityAnimation';
import { PodAntiAffinityAnimation } from './PodAntiAffinityAnimation';
import { TaintsTolerationsAnimation } from './TaintsTolerationsAnimation';
import { PodPriorityAnimation } from './PodPriorityAnimation';
import { TopologySpreadAnimation } from './TopologySpreadAnimation';

export const ch9Animations: Record<string, ComponentType> = {
  'scheduling-pipeline': SchedulingPipelineAnimation,
  'node-selector': NodeSelectorAnimation,
  'node-affinity': NodeAffinityAnimation,
  'pod-affinity': PodAffinityAnimation,
  'pod-anti-affinity': PodAntiAffinityAnimation,
  'taints-tolerations': TaintsTolerationsAnimation,
  'pod-priority': PodPriorityAnimation,
  'topology-spread': TopologySpreadAnimation,
};
