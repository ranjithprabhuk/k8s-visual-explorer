import type { ComponentType } from 'react';
import HelmAnimation from './HelmAnimation';
import KustomizeAnimation from './KustomizeAnimation';
import GitopsAnimation from './GitopsAnimation';
import ServiceMeshAnimation from './ServiceMeshAnimation';
import KnativeAnimation from './KnativeAnimation';
import VeleroAnimation from './VeleroAnimation';
import CostManagementAnimation from './CostManagementAnimation';

export const ch12Animations: Record<string, ComponentType> = {
  helm: HelmAnimation,
  kustomize: KustomizeAnimation,
  gitops: GitopsAnimation,
  'service-mesh': ServiceMeshAnimation,
  knative: KnativeAnimation,
  velero: VeleroAnimation,
  'cost-management': CostManagementAnimation,
};
