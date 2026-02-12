import type { ComponentType } from 'react';
import { ClusterAnimation } from './ClusterAnimation';
import { NodeAnimation } from './NodeAnimation';
import { PodAnimation } from './PodAnimation';
import { ContainerAnimation } from './ContainerAnimation';

export const ch1Animations: Record<string, ComponentType> = {
  cluster: ClusterAnimation,
  node: NodeAnimation,
  pod: PodAnimation,
  container: ContainerAnimation,
};
