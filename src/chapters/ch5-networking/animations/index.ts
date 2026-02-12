import type { ComponentType } from 'react';
import { ClusterIpAnimation } from './ClusterIpAnimation';
import { NodePortAnimation } from './NodePortAnimation';
import { LoadBalancerAnimation } from './LoadBalancerAnimation';
import { ExternalNameAnimation } from './ExternalNameAnimation';
import { HeadlessServiceAnimation } from './HeadlessServiceAnimation';
import { IngressAnimation } from './IngressAnimation';
import { IngressControllerAnimation } from './IngressControllerAnimation';
import { GatewayApiAnimation } from './GatewayApiAnimation';
import { NetworkPolicyAnimation } from './NetworkPolicyAnimation';
import { CoreDnsAnimation } from './CoreDnsAnimation';
import { EndpointSliceAnimation } from './EndpointSliceAnimation';

export const ch5Animations: Record<string, ComponentType> = {
  clusterip: ClusterIpAnimation,
  nodeport: NodePortAnimation,
  loadbalancer: LoadBalancerAnimation,
  externalname: ExternalNameAnimation,
  'headless-service': HeadlessServiceAnimation,
  ingress: IngressAnimation,
  'ingress-controller': IngressControllerAnimation,
  'gateway-api': GatewayApiAnimation,
  'network-policy': NetworkPolicyAnimation,
  coredns: CoreDnsAnimation,
  'endpoint-slice': EndpointSliceAnimation,
};
