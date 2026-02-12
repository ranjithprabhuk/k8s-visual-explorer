import type { ComponentType } from 'react';
import { CrdAnimation } from './CrdAnimation';
import { CustomResourceAnimation } from './CustomResourceAnimation';
import { OperatorAnimation } from './OperatorAnimation';
import { FinalizerAnimation } from './FinalizerAnimation';
import { OwnerReferencesAnimation } from './OwnerReferencesAnimation';
import { AdmissionWebhooksAnimation } from './AdmissionWebhooksAnimation';
import { ApiGroupsAnimation } from './ApiGroupsAnimation';

export const ch11Animations: Record<string, ComponentType> = {
  crd: CrdAnimation,
  'custom-resource': CustomResourceAnimation,
  operator: OperatorAnimation,
  finalizer: FinalizerAnimation,
  'owner-references': OwnerReferencesAnimation,
  'admission-webhooks': AdmissionWebhooksAnimation,
  'api-groups': ApiGroupsAnimation,
};
