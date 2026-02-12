import type { ComponentType } from 'react';
import { DeploymentAnimation } from './DeploymentAnimation';
import { ReplicaSetAnimation } from './ReplicaSetAnimation';
import { StatefulSetAnimation } from './StatefulSetAnimation';
import { DaemonSetAnimation } from './DaemonSetAnimation';
import { JobAnimation } from './JobAnimation';
import { CronJobAnimation } from './CronJobAnimation';
import { PodLifecycleAnimation } from './PodLifecycleAnimation';
import { InitContainerAnimation } from './InitContainerAnimation';
import { SidecarAnimation } from './SidecarAnimation';
import { EphemeralContainerAnimation } from './EphemeralContainerAnimation';

export const ch4Animations: Record<string, ComponentType> = {
  deployment: DeploymentAnimation,
  replicaset: ReplicaSetAnimation,
  statefulset: StatefulSetAnimation,
  daemonset: DaemonSetAnimation,
  job: JobAnimation,
  cronjob: CronJobAnimation,
  'pod-lifecycle': PodLifecycleAnimation,
  'init-container': InitContainerAnimation,
  sidecar: SidecarAnimation,
  'ephemeral-container': EphemeralContainerAnimation,
};
