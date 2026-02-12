import type { ComponentType } from 'react';
import { ManualScalingAnimation } from './ManualScalingAnimation';
import { HpaAnimation } from './HpaAnimation';
import { VpaAnimation } from './VpaAnimation';
import { ClusterAutoscalerAnimation } from './ClusterAutoscalerAnimation';
import { ResourceRequestsLimitsAnimation } from './ResourceRequestsLimitsAnimation';
import { QosClassesAnimation } from './QosClassesAnimation';
import { RollingUpdateAnimation } from './RollingUpdateAnimation';
import { RollbackAnimation } from './RollbackAnimation';
import { CanaryDeploymentAnimation } from './CanaryDeploymentAnimation';
import { BlueGreenDeploymentAnimation } from './BlueGreenDeploymentAnimation';

export const ch8Animations: Record<string, ComponentType> = {
  'manual-scaling': ManualScalingAnimation,
  hpa: HpaAnimation,
  vpa: VpaAnimation,
  'cluster-autoscaler': ClusterAutoscalerAnimation,
  'resource-requests-limits': ResourceRequestsLimitsAnimation,
  'qos-classes': QosClassesAnimation,
  'rolling-update': RollingUpdateAnimation,
  rollback: RollbackAnimation,
  'canary-deployment': CanaryDeploymentAnimation,
  'blue-green-deployment': BlueGreenDeploymentAnimation,
};
