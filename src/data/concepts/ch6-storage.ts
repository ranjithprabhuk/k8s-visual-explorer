import type { Concept } from '@/types/concept';

export const ch6Concepts: Concept[] = [
  {
    id: 'volume',
    name: 'Volume',
    chapter: 6,
    category: 'Storage',
    metaphor: 'Storage shelf shared between containers',
    shortDescription: 'A storage location that can be mounted into containers, persisting data beyond individual container lifetimes.',
    fullDescription: `A **Volume** in Kubernetes is like a **shared storage shelf** inside a pod that all containers can access. Unlike container filesystems which disappear when containers restart, volumes persist for the lifetime of the pod.

Think of it as a **common filing cabinet** in an office. Multiple workers (containers) can store and retrieve documents from the same cabinet. When one worker leaves and a replacement arrives, the files are still there. However, if the entire office closes (pod deleted), the cabinet is removed.

Volumes solve the problem of **data sharing** between containers in the same pod and provide **ephemeral persistence** - data survives container restarts but not pod deletion. They come in many types (emptyDir, hostPath, configMap, secret, persistentVolumeClaim) each suited for different use cases.

Common use cases include sharing data between a main application and a sidecar, providing configuration files, or mounting persistent storage into applications.`,
    visualDescription: 'A storage shelf inside a pod with two containers accessing it. Files appear on the shelf and both containers can read/write. When a container restarts, the shelf remains. When the pod is deleted, the shelf disappears.',
    yamlExample: `apiVersion: v1
kind: Pod
metadata:
  name: shared-storage-pod
spec:
  containers:
  - name: writer
    image: busybox
    command: ['sh', '-c', 'echo "Hello" > /data/message.txt; sleep 3600']
    volumeMounts:
    - name: shared-data
      mountPath: /data
  - name: reader
    image: busybox
    command: ['sh', '-c', 'cat /data/message.txt; sleep 3600']
    volumeMounts:
    - name: shared-data
      mountPath: /data
  volumes:
  - name: shared-data
    emptyDir: {}`,
    relatedConcepts: ['emptydir', 'persistent-volume-claim', 'pod', 'container'],
    prerequisites: ['pod', 'container'],
    difficulty: 'beginner',
    icon: '📁',
    color: '#F97316',
    animationType: 'simulation',
    sandboxActions: ['Create pod with shared volume', 'Write data', 'Read from other container', 'Restart container']
  },
  {
    id: 'emptydir',
    name: 'emptyDir',
    chapter: 6,
    category: 'Storage',
    metaphor: 'Ephemeral scratch space',
    shortDescription: 'A temporary directory that exists as long as the pod exists, starting empty when the pod is created.',
    fullDescription: `An **emptyDir** volume is like a **temporary workspace** that Kubernetes creates when a pod starts and deletes when the pod ends. As the name suggests, it starts completely empty.

Imagine a **whiteboard in a meeting room**. When the meeting (pod) starts, the board is clean (empty). Participants (containers) can write notes, draw diagrams, and share information. Everyone in the meeting can see and modify the content. When the meeting ends, the board is erased.

emptyDir is perfect for **scratch space**, **caching**, or **sharing data between containers** during processing. The data is stored on the node's disk (or in memory if you specify medium: Memory), making it faster than network storage but still shared between containers.

Use emptyDir when you need temporary storage for computation, caching compiled assets, or passing data between init containers and main containers. The data is lost when the pod is removed, making it unsuitable for anything you need to persist.`,
    visualDescription: 'An empty shelf appears when a pod is created. Two containers in the pod write and read files on the shelf. When the pod is deleted, the shelf and all its contents vanish completely.',
    yamlExample: `apiVersion: v1
kind: Pod
metadata:
  name: cache-pod
spec:
  containers:
  - name: app
    image: nginx
    volumeMounts:
    - name: cache-volume
      mountPath: /cache
  - name: cache-warmer
    image: busybox
    command: ['sh', '-c', 'echo "cached data" > /cache/data.txt; sleep 3600']
    volumeMounts:
    - name: cache-volume
      mountPath: /cache
  volumes:
  - name: cache-volume
    emptyDir: {}
    # Use memory-backed storage:
    # emptyDir:
    #   medium: Memory
    #   sizeLimit: 100Mi`,
    relatedConcepts: ['volume', 'pod', 'hostpath', 'persistent-volume'],
    prerequisites: ['volume', 'pod'],
    difficulty: 'beginner',
    icon: '📂',
    color: '#F97316',
    animationType: 'sequence',
    sandboxActions: ['Create pod', 'Write to emptyDir', 'Read from emptyDir', 'Delete pod']
  },
  {
    id: 'hostpath',
    name: 'hostPath',
    chapter: 6,
    category: 'Storage',
    metaphor: 'Rope bridge to node storage',
    shortDescription: 'A volume that mounts a file or directory from the host node into the pod, creating a direct link to node storage.',
    fullDescription: `A **hostPath** volume creates a **direct connection** between a pod and the underlying node's filesystem. It's like building a **rope bridge** from a container directly to the node's hard drive.

Think of it as **borrowing storage** from the landlord (node). Instead of getting your own storage unit, you're storing boxes directly in the landlord's basement. This is fast and convenient, but creates tight coupling - if you move to a different building (node), your stuff isn't there anymore.

hostPath is **powerful but dangerous**. Containers can read and write files on the node, potentially accessing sensitive data or breaking the node. It also makes pods **non-portable** - the pod expects specific files or directories to exist on the node.

Use hostPath **sparingly** and only when necessary - typically for system-level pods like log collectors (accessing /var/log), or development scenarios. For production applications, prefer PersistentVolumes which are portable and don't expose node internals.`,
    visualDescription: 'A container connected to a node directory via a glowing rope bridge. Files written in the container appear on the node. A warning sign indicates portability issues. When the pod moves to another node, the bridge breaks.',
    yamlExample: `apiVersion: v1
kind: Pod
metadata:
  name: hostpath-pod
spec:
  containers:
  - name: log-reader
    image: busybox
    command: ['sh', '-c', 'tail -f /host-logs/syslog']
    volumeMounts:
    - name: node-logs
      mountPath: /host-logs
      readOnly: true
  volumes:
  - name: node-logs
    hostPath:
      path: /var/log
      type: Directory  # Ensure directory exists
      # Other types: DirectoryOrCreate, File, FileOrCreate, Socket, CharDevice, BlockDevice`,
    relatedConcepts: ['volume', 'node', 'persistent-volume', 'emptydir'],
    prerequisites: ['volume', 'node', 'pod'],
    difficulty: 'intermediate',
    icon: '🔗',
    color: '#F97316',
    animationType: 'interactive',
    sandboxActions: ['Mount node directory', 'Write from container', 'View on node', 'Show portability warning']
  },
  {
    id: 'persistent-volume',
    name: 'PersistentVolume',
    chapter: 6,
    category: 'Storage',
    metaphor: 'Permanent warehouse',
    shortDescription: 'A cluster-level storage resource provisioned by an administrator, representing actual storage infrastructure.',
    fullDescription: `A **PersistentVolume (PV)** is like a **permanent warehouse** in your harbor city that exists independently of any ship (pod). It's a piece of **actual storage** - maybe a network drive, cloud disk, or storage array - represented as a Kubernetes resource.

Think of PVs as **real estate** managed by the harbor authority (cluster admin). Just as warehouses exist whether or not anyone is renting them, PVs exist whether or not any pod is using them. They have specific **capacities**, **access modes**, and **reclaim policies** that define how they behave.

PVs are **cluster-level resources** (not namespaced), provisioned by administrators or dynamically created by StorageClasses. They abstract away storage implementation details - pods don't care if it's an AWS EBS volume, NFS share, or local disk.

The **reclaim policy** determines what happens when a PV is released: **Retain** keeps the data for manual recovery, **Delete** removes the underlying storage, and **Recycle** (deprecated) performs basic scrubbing. PVs represent the **supply side** of storage, while PersistentVolumeClaims represent the **demand side**.`,
    visualDescription: 'A large warehouse building with capacity signs (10Gi), access mode labels (RWO), and a reclaim policy tag. The warehouse stands independently, not attached to any pod. It shows available/bound status.',
    yamlExample: `apiVersion: v1
kind: PersistentVolume
metadata:
  name: pv-warehouse-01
spec:
  capacity:
    storage: 10Gi
  volumeMode: Filesystem
  accessModes:
    - ReadWriteOnce  # Single node can mount read-write
  persistentVolumeReclaimPolicy: Retain  # Keep data after release
  storageClassName: manual
  # Storage backend (choose one):
  hostPath:  # For testing only
    path: /mnt/data
  # nfs:
  #   server: nfs-server.example.com
  #   path: /exports/data
  # awsElasticBlockStore:
  #   volumeID: vol-0abc123
  #   fsType: ext4`,
    relatedConcepts: ['persistent-volume-claim', 'storage-class', 'access-modes', 'dynamic-provisioning'],
    prerequisites: ['volume', 'node'],
    difficulty: 'intermediate',
    icon: '🏭',
    color: '#F97316',
    animationType: 'simulation',
    sandboxActions: ['Create PV', 'Show capacity', 'Set reclaim policy', 'View status']
  },
  {
    id: 'persistent-volume-claim',
    name: 'PersistentVolumeClaim',
    chapter: 6,
    category: 'Storage',
    metaphor: 'Rental agreement',
    shortDescription: 'A user request for storage that binds to a PersistentVolume, acting as a rental agreement for warehouse space.',
    fullDescription: `A **PersistentVolumeClaim (PVC)** is like a **rental agreement** where an application requests storage without knowing the specific warehouse details. It's the **demand side** of Kubernetes storage, matching user needs to available PersistentVolumes.

Imagine **submitting a rental application**: "I need 5 GB of storage, only I should access it (ReadWriteOnce), and I prefer fast storage (SSD StorageClass)." The harbor authority (Kubernetes) finds a matching warehouse (PV) and creates a binding - you get a key (claim) to access that specific warehouse.

PVCs are **namespaced resources** that pods reference to mount storage. The beauty is **abstraction** - developers create PVCs without worrying about whether it's AWS, GCP, or on-premises storage. The claim describes **requirements** (size, access mode, storage class), and Kubernetes handles matching.

Once **bound**, a PVC and PV are in a **1:1 relationship** until the claim is deleted. Pods mount PVCs (not PVs directly), providing a clean separation between storage provisioning and consumption. This is the **foundation** of persistent storage in Kubernetes.`,
    visualDescription: 'A rental agreement document flying through the air, matching requirements against available PVs. When a match is found, a glowing binding line connects the PVC to a PV. A pod then mounts the PVC.',
    yamlExample: `apiVersion: v1
kind: PersistentVolumeClaim
metadata:
  name: data-claim
  namespace: default
spec:
  accessModes:
    - ReadWriteOnce  # Must match PV access mode
  resources:
    requests:
      storage: 5Gi  # Minimum size needed
  storageClassName: fast-ssd  # Optional: specify storage tier
  # selector:  # Optional: match specific PV labels
  #   matchLabels:
  #     environment: production
---
apiVersion: v1
kind: Pod
metadata:
  name: app-with-storage
spec:
  containers:
  - name: app
    image: nginx
    volumeMounts:
    - name: data-volume
      mountPath: /usr/share/nginx/html
  volumes:
  - name: data-volume
    persistentVolumeClaim:
      claimName: data-claim`,
    relatedConcepts: ['persistent-volume', 'storage-class', 'pod', 'access-modes', 'dynamic-provisioning'],
    prerequisites: ['persistent-volume', 'pod'],
    difficulty: 'intermediate',
    icon: '📋',
    color: '#F97316',
    animationType: 'interactive',
    sandboxActions: ['Create PVC', 'Match to PV', 'Bind volumes', 'Mount in pod']
  },
  {
    id: 'storage-class',
    name: 'StorageClass',
    chapter: 6,
    category: 'Storage',
    metaphor: 'Warehouse tier (Bronze/Silver/Gold)',
    shortDescription: 'A way to define different storage tiers with varying performance and cost characteristics for dynamic provisioning.',
    fullDescription: `A **StorageClass** defines **different tiers of storage** available in your cluster, like **Bronze, Silver, and Gold** warehouse options. It's the menu of storage options administrators provide, each with different performance, durability, and cost characteristics.

Think of it like **storage service tiers**: Bronze might be slow spinning disks (HDD) for backups, Silver could be standard SSDs for normal workloads, and Gold might be ultra-fast NVMe drives for databases. Each tier has a **provisioner** - the service that actually creates the storage.

StorageClasses enable **dynamic provisioning** - instead of administrators manually creating PVs, a PVC requesting a StorageClass automatically triggers PV creation. The StorageClass specifies the **provisioner** (aws-ebs, gcp-pd, csi-driver) and **parameters** specific to that backend.

You can set a **default StorageClass** so PVCs without a specified class automatically use it. Different StorageClasses might have different **reclaim policies**, **volume binding modes** (immediate vs waiting for pod), and **allowVolumeExpansion** settings. This gives users choice while hiding infrastructure complexity.`,
    visualDescription: 'Three warehouse tiers displayed side by side: Bronze (slow HDD), Silver (medium SSD), Gold (fast NVMe). Each shows speed indicators and pricing. When a PVC selects a tier, the provisioner creates a warehouse of that type.',
    yamlExample: `apiVersion: storage.k8s.io/v1
kind: StorageClass
metadata:
  name: fast-ssd
  annotations:
    storageclass.kubernetes.io/is-default-class: "true"  # Make default
provisioner: kubernetes.io/aws-ebs  # Or gcp-pd, azure-disk, csi-driver
parameters:
  type: gp3  # AWS-specific: general purpose SSD
  iops: "3000"
  throughput: "125"
  encrypted: "true"
allowVolumeExpansion: true  # Allow resizing
reclaimPolicy: Delete  # Delete storage when claim is deleted
volumeBindingMode: WaitForFirstConsumer  # Delay binding until pod scheduled
---
# Usage in PVC:
apiVersion: v1
kind: PersistentVolumeClaim
metadata:
  name: fast-data
spec:
  accessModes:
    - ReadWriteOnce
  storageClassName: fast-ssd  # Request specific tier
  resources:
    requests:
      storage: 10Gi`,
    relatedConcepts: ['dynamic-provisioning', 'persistent-volume', 'persistent-volume-claim', 'csi'],
    prerequisites: ['persistent-volume', 'persistent-volume-claim'],
    difficulty: 'intermediate',
    icon: '🏷️',
    color: '#F97316',
    animationType: 'interactive',
    sandboxActions: ['View storage tiers', 'Select class', 'Create PV with provisioner', 'Compare performance']
  },
  {
    id: 'dynamic-provisioning',
    name: 'Dynamic Provisioning',
    chapter: 6,
    category: 'Storage',
    metaphor: 'Auto-build warehouse on demand',
    shortDescription: 'Automatic creation of PersistentVolumes when a PersistentVolumeClaim is created, eliminating manual provisioning.',
    fullDescription: `**Dynamic Provisioning** is like having a **construction crew** that automatically builds warehouses (PVs) when rental agreements (PVCs) are submitted. Instead of administrators manually creating storage, Kubernetes builds it on demand.

Imagine **just-in-time warehousing**: When a ship (pod) needs storage, instead of hoping a pre-built warehouse exists, the system automatically constructs one matching the exact specifications in the rental agreement. The construction happens **automatically** based on the StorageClass specified.

This is powered by **provisioners** - plugins that know how to create storage on specific backends. The AWS provisioner calls AWS APIs to create EBS volumes, the GCP provisioner creates PersistentDisks, and CSI drivers handle third-party storage systems.

Dynamic provisioning **eliminates manual work**, ensures storage matches requirements exactly, and prevents over-provisioning. Administrators define StorageClasses with parameters, developers create PVCs requesting those classes, and Kubernetes handles the rest. This is the **modern way** to handle storage in Kubernetes.`,
    visualDescription: 'A PVC appears with requirements. Arrows point to a StorageClass which triggers a provisioner. The provisioner (construction crane) builds a new PV matching the specs. The PVC automatically binds to the new PV.',
    yamlExample: `# Step 1: Admin creates StorageClass
apiVersion: storage.k8s.io/v1
kind: StorageClass
metadata:
  name: auto-storage
provisioner: kubernetes.io/gce-pd  # GCP persistent disk
parameters:
  type: pd-standard
  replication-type: regional-pd
allowVolumeExpansion: true
---
# Step 2: User creates PVC (no pre-existing PV needed!)
apiVersion: v1
kind: PersistentVolumeClaim
metadata:
  name: auto-claim
spec:
  accessModes:
    - ReadWriteOnce
  storageClassName: auto-storage  # Reference the class
  resources:
    requests:
      storage: 10Gi
# Kubernetes automatically:
# 1. Sees the PVC references "auto-storage"
# 2. Calls the GCE provisioner
# 3. Creates a GCP PersistentDisk
# 4. Creates a PV representing that disk
# 5. Binds the PVC to the new PV`,
    relatedConcepts: ['storage-class', 'persistent-volume', 'persistent-volume-claim', 'csi'],
    prerequisites: ['persistent-volume', 'persistent-volume-claim', 'storage-class'],
    difficulty: 'intermediate',
    icon: '🏗️',
    color: '#F97316',
    animationType: 'sequence',
    sandboxActions: ['Create PVC', 'Trigger provisioner', 'Watch PV creation', 'Auto-bind']
  },
  {
    id: 'csi',
    name: 'CSI (Container Storage Interface)',
    chapter: 6,
    category: 'Storage',
    metaphor: 'Standard warehouse plug',
    shortDescription: 'A standard interface that allows any storage vendor to integrate with Kubernetes using a plugin architecture.',
    fullDescription: `**CSI (Container Storage Interface)** is like a **universal power plug standard** for storage systems. Instead of every storage vendor needing custom Kubernetes integration, they can write a CSI driver that plugs into the standard interface.

Think of it as **warehouse plug compatibility**: Whether you're connecting to an AWS warehouse (EBS), GCP warehouse (PersistentDisk), NetApp storage, or a custom solution, they all use the **same plug shape** (CSI). Kubernetes doesn't need to know the internal details of each storage system.

Before CSI, storage plugins were **built into Kubernetes**, making it hard to add new storage types and requiring Kubernetes releases for updates. CSI **externalizes** storage drivers - they're separate containers running in your cluster, communicating with Kubernetes via gRPC.

A CSI driver consists of **three components**: the Controller (handles volume creation/deletion), Node (handles mounting on nodes), and Identity (provides driver metadata). Major cloud providers and storage vendors now offer CSI drivers, making storage integration **standardized and extensible**.`,
    visualDescription: 'A standard plug interface in the center. Different storage providers (AWS EBS, GCP PD, Azure Disk, Ceph, NetApp) all connect through the same CSI plug. Kubernetes sees a uniform interface regardless of the backend.',
    yamlExample: `# StorageClass using a CSI driver
apiVersion: storage.k8s.io/v1
kind: StorageClass
metadata:
  name: csi-storage
provisioner: ebs.csi.aws.com  # CSI driver name
parameters:
  type: gp3
  encrypted: "true"
  fsType: ext4
allowVolumeExpansion: true
volumeBindingMode: WaitForFirstConsumer
---
# CSI driver components (typically installed via Helm)
# Example: AWS EBS CSI Driver creates:
# - DaemonSet for node plugin (mounts volumes)
# - Deployment for controller plugin (creates volumes)
# - CSIDriver object for registration
apiVersion: storage.k8s.io/v1
kind: CSIDriver
metadata:
  name: ebs.csi.aws.com
spec:
  attachRequired: true
  podInfoOnMount: false
  volumeLifecycleModes:
    - Persistent
    - Ephemeral`,
    relatedConcepts: ['storage-class', 'dynamic-provisioning', 'persistent-volume', 'volume-snapshot'],
    prerequisites: ['storage-class', 'dynamic-provisioning'],
    difficulty: 'advanced',
    icon: '🔌',
    color: '#F97316',
    animationType: 'interactive',
    sandboxActions: ['Show CSI interface', 'Connect provider', 'Create volume via CSI', 'Mount in pod']
  },
  {
    id: 'volume-snapshot',
    name: 'Volume Snapshots',
    chapter: 6,
    category: 'Storage',
    metaphor: 'Camera flash of warehouse contents',
    shortDescription: 'Point-in-time copies of persistent volumes that can be used for backup or to create new volumes.',
    fullDescription: `**Volume Snapshots** are like taking a **photograph** of your warehouse contents at a specific moment. They capture the exact state of a PersistentVolume, allowing you to restore that state later or create new volumes from it.

Imagine a **warehouse camera system**: You take a snapshot (photo) before making risky changes. If something goes wrong, you can restore from the snapshot, getting back everything exactly as it was. You can also use snapshots as templates - take a photo of a configured warehouse and create multiple identical copies.

Snapshots are **space-efficient** - they only store changes from the base volume (copy-on-write), not full copies. They're created via **VolumeSnapshot** resources, which reference VolumeSnapshotClasses (similar to StorageClasses) that define the snapshot backend and parameters.

Common use cases include **backup before updates**, **cloning environments** (dev to staging), **disaster recovery**, and creating test datasets. Snapshots require CSI driver support - not all storage backends support them. They represent **Kubernetes-native backup** without external tools.`,
    visualDescription: 'A PV warehouse with data inside. A camera flash creates a snapshot (frozen image). The snapshot can restore the PV to that state or create a new PV clone. Show backup and restore flows.',
    yamlExample: `# VolumeSnapshotClass defines snapshot behavior
apiVersion: snapshot.storage.k8s.io/v1
kind: VolumeSnapshotClass
metadata:
  name: fast-snapshot
driver: ebs.csi.aws.com
deletionPolicy: Delete  # Or Retain
parameters:
  type: standard
---
# Create a snapshot of existing PVC
apiVersion: snapshot.storage.k8s.io/v1
kind: VolumeSnapshot
metadata:
  name: data-snapshot-20260212
spec:
  volumeSnapshotClassName: fast-snapshot
  source:
    persistentVolumeClaimName: data-claim  # PVC to snapshot
---
# Restore from snapshot to new PVC
apiVersion: v1
kind: PersistentVolumeClaim
metadata:
  name: restored-data
spec:
  accessModes:
    - ReadWriteOnce
  storageClassName: fast-ssd
  resources:
    requests:
      storage: 10Gi
  dataSource:  # Restore from snapshot
    name: data-snapshot-20260212
    kind: VolumeSnapshot
    apiGroup: snapshot.storage.k8s.io`,
    relatedConcepts: ['persistent-volume', 'persistent-volume-claim', 'csi', 'storage-class'],
    prerequisites: ['persistent-volume', 'persistent-volume-claim', 'csi'],
    difficulty: 'advanced',
    icon: '📸',
    color: '#F97316',
    animationType: 'sequence',
    sandboxActions: ['Create snapshot', 'View snapshot data', 'Restore from snapshot', 'Clone volume']
  },
  {
    id: 'access-modes',
    name: 'Access Modes',
    chapter: 6,
    category: 'Storage',
    metaphor: 'RWO/ROX/RWX key system',
    shortDescription: 'Defines how many nodes can mount a volume and whether they can read or write to it.',
    fullDescription: `**Access Modes** define the **security key system** for warehouse access - who can enter and what they can do. They specify how many nodes can mount a volume simultaneously and whether access is read-only or read-write.

Think of **three types of keys**: **ReadWriteOnce (RWO)** is a single key that only one person can use - one node can mount the volume for reading and writing. **ReadOnlyMany (ROX)** is like viewing windows - many nodes can look in but no one can modify. **ReadWriteMany (RWX)** is multiple keys allowing many nodes to read and write simultaneously.

**RWO** is the most common because most storage systems (like cloud block storage) can only attach to one node at a time. It's perfect for databases where only one instance should write. **ROX** suits scenarios like serving static assets - many web servers reading the same content. **RWX** requires special storage (NFS, CephFS) and enables truly shared filesystems.

Access modes are **constraints** - they describe what the volume supports, not what you want to do. A PVC requests an access mode, and Kubernetes matches it to a compatible PV. Mismatched access modes prevent binding.`,
    visualDescription: 'Three scenarios side by side: RWO shows a single node with a key accessing a volume (read/write). ROX shows multiple nodes with viewing windows (read-only). RWX shows multiple nodes with keys (all read/write).',
    yamlExample: `# ReadWriteOnce (RWO) - Single node read-write
apiVersion: v1
kind: PersistentVolumeClaim
metadata:
  name: database-storage
spec:
  accessModes:
    - ReadWriteOnce  # Only one node can mount read-write
  resources:
    requests:
      storage: 10Gi
  storageClassName: fast-ssd
---
# ReadOnlyMany (ROX) - Multiple nodes read-only
apiVersion: v1
kind: PersistentVolumeClaim
metadata:
  name: static-assets
spec:
  accessModes:
    - ReadOnlyMany  # Many nodes can mount read-only
  resources:
    requests:
      storage: 5Gi
  storageClassName: nfs-storage
---
# ReadWriteMany (RWX) - Multiple nodes read-write
apiVersion: v1
kind: PersistentVolumeClaim
metadata:
  name: shared-workspace
spec:
  accessModes:
    - ReadWriteMany  # Many nodes can mount read-write
  resources:
    requests:
      storage: 20Gi
  storageClassName: cephfs  # Requires shared filesystem`,
    relatedConcepts: ['persistent-volume', 'persistent-volume-claim', 'storage-class', 'node'],
    prerequisites: ['persistent-volume', 'node'],
    difficulty: 'beginner',
    icon: '🔑',
    color: '#F97316',
    animationType: 'interactive',
    sandboxActions: ['Toggle RWO mode', 'Toggle ROX mode', 'Toggle RWX mode', 'Show node access']
  }
];
