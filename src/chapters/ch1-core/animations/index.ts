import type { ComponentType } from 'react';
import { ClusterAnimation } from './ClusterAnimation';
import { NodeAnimation } from './NodeAnimation';
import { PodAnimation } from './PodAnimation';
import { ContainerAnimation } from './ContainerAnimation';
import { NamespaceAnimation } from './NamespaceAnimation';
import { LabelSelectorAnimation } from './LabelSelectorAnimation';
import { AnnotationAnimation } from './AnnotationAnimation';
import { KubectlAnimation } from './KubectlAnimation';

export const ch1Animations: Record<string, ComponentType> = {
  cluster: ClusterAnimation,
  node: NodeAnimation,
  pod: PodAnimation,
  container: ContainerAnimation,
  namespace: NamespaceAnimation,
  'label-selector': LabelSelectorAnimation,
  annotation: AnnotationAnimation,
  kubectl: KubectlAnimation,
};
