import type { ComponentType } from 'react';
import { ConfigMapAnimation } from './ConfigMapAnimation';
import { SecretAnimation } from './SecretAnimation';
import { RbacAnimation } from './RbacAnimation';
import { ServiceAccountAnimation } from './ServiceAccountAnimation';
import { PodSecurityStandardsAnimation } from './PodSecurityStandardsAnimation';
import { AdmissionControllerAnimation } from './AdmissionControllerAnimation';
import { ResourceQuotaAnimation } from './ResourceQuotaAnimation';
import { LimitRangeAnimation } from './LimitRangeAnimation';

export const ch7Animations: Record<string, ComponentType> = {
  configmap: ConfigMapAnimation,
  secret: SecretAnimation,
  rbac: RbacAnimation,
  'service-account': ServiceAccountAnimation,
  'pod-security-standards': PodSecurityStandardsAnimation,
  'admission-controller': AdmissionControllerAnimation,
  'resource-quota': ResourceQuotaAnimation,
  'limit-range': LimitRangeAnimation,
};
