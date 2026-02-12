import type { ComponentType } from 'react';
import { VolumeAnimation } from './VolumeAnimation';
import { EmptyDirAnimation } from './EmptyDirAnimation';
import { HostPathAnimation } from './HostPathAnimation';
import { PersistentVolumeAnimation } from './PersistentVolumeAnimation';
import { PersistentVolumeClaimAnimation } from './PersistentVolumeClaimAnimation';
import { StorageClassAnimation } from './StorageClassAnimation';
import { DynamicProvisioningAnimation } from './DynamicProvisioningAnimation';
import { CsiAnimation } from './CsiAnimation';
import { VolumeSnapshotAnimation } from './VolumeSnapshotAnimation';
import { AccessModesAnimation } from './AccessModesAnimation';

export const ch6Animations: Record<string, ComponentType> = {
  volume: VolumeAnimation,
  emptydir: EmptyDirAnimation,
  hostpath: HostPathAnimation,
  'persistent-volume': PersistentVolumeAnimation,
  'persistent-volume-claim': PersistentVolumeClaimAnimation,
  'storage-class': StorageClassAnimation,
  'dynamic-provisioning': DynamicProvisioningAnimation,
  csi: CsiAnimation,
  'volume-snapshot': VolumeSnapshotAnimation,
  'access-modes': AccessModesAnimation,
};
