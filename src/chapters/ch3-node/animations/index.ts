import type { ComponentType } from 'react';
import { KubeletAnimation } from './KubeletAnimation';
import { KubeProxyAnimation } from './KubeProxyAnimation';
import { ContainerRuntimeAnimation } from './ContainerRuntimeAnimation';
import { CriAnimation } from './CriAnimation';
import { NodeStatusAnimation } from './NodeStatusAnimation';
import { HeartbeatAnimation } from './HeartbeatAnimation';
import { StaticPodsAnimation } from './StaticPodsAnimation';

export const ch3Animations: Record<string, ComponentType> = {
  kubelet: KubeletAnimation,
  'kube-proxy': KubeProxyAnimation,
  'container-runtime': ContainerRuntimeAnimation,
  cri: CriAnimation,
  'node-status': NodeStatusAnimation,
  heartbeat: HeartbeatAnimation,
  'static-pods': StaticPodsAnimation,
};
