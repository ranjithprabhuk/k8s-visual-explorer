import type { ComponentType } from 'react';
import { ApiServerAnimation } from './ApiServerAnimation';
import { EtcdAnimation } from './EtcdAnimation';
import { SchedulerAnimation } from './SchedulerAnimation';
import { ControllerManagerAnimation } from './ControllerManagerAnimation';
import { CloudControllerAnimation } from './CloudControllerAnimation';
import { ReconciliationAnimation } from './ReconciliationAnimation';

export const ch2Animations: Record<string, ComponentType> = {
  'api-server': ApiServerAnimation,
  etcd: EtcdAnimation,
  scheduler: SchedulerAnimation,
  'controller-manager': ControllerManagerAnimation,
  'cloud-controller': CloudControllerAnimation,
  reconciliation: ReconciliationAnimation,
};
