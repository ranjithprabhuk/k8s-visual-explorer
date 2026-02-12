import type { ComponentType } from 'react';
import { ClusterFederationAnimation } from './ClusterFederationAnimation';
import { MultiClusterServicesAnimation } from './MultiClusterServicesAnimation';
import { ManagedKubernetesAnimation } from './ManagedKubernetesAnimation';
import { HybridCloudAnimation } from './HybridCloudAnimation';
import { EdgeComputingAnimation } from './EdgeComputingAnimation';
import { DevToolsAnimation } from './DevToolsAnimation';

export const ch13Animations: Record<string, ComponentType> = {
  'cluster-federation': ClusterFederationAnimation,
  'multi-cluster-services': MultiClusterServicesAnimation,
  'managed-kubernetes': ManagedKubernetesAnimation,
  'hybrid-cloud': HybridCloudAnimation,
  'edge-computing': EdgeComputingAnimation,
  'dev-tools': DevToolsAnimation,
};
