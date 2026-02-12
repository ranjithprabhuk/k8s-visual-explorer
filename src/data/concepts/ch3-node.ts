import type { Concept } from '@/types/concept';

export const ch3Concepts: Concept[] = [
  {
    id: 'kubelet',
    name: 'kubelet',
    chapter: 3,
    category: 'Node Components',
    metaphor: 'Dock Foreman',
    shortDescription:
      'An agent running on every node that ensures containers are running in pods as instructed by the control plane.',
    fullDescription: `The kubelet is the primary "node agent" that runs on every worker node. It receives pod specifications (PodSpecs) from the API server and ensures that the containers described in those specs are running and healthy.

Key responsibilities:
- **Pod lifecycle management** — Creates, starts, stops, and restarts containers
- **Health checking** — Runs liveness, readiness, and startup probes
- **Status reporting** — Reports pod and node status back to the API server
- **Resource monitoring** — Tracks CPU, memory, and disk usage on the node
- **Image management** — Pulls container images as needed
- **Volume mounting** — Attaches storage volumes to pods

The kubelet doesn't manage containers not created by Kubernetes. It talks to the container runtime through the Container Runtime Interface (CRI).

It also manages static pods — pods defined by files on the node rather than through the API server.`,
    visualDescription:
      'A dock foreman character receives assignment papers from City Hall, instructs the crane operator to load/unload containers, checks on container health, and reports status back.',
    yamlExample: `# kubelet configuration (kubelet-config.yaml)
apiVersion: kubelet.config.k8s.io/v1beta1
kind: KubeletConfiguration
clusterDNS:
  - 10.96.0.10
clusterDomain: cluster.local
maxPods: 110
containerRuntimeEndpoint: unix:///run/containerd/containerd.sock

# kubelet manages pods by watching the API server:
# 1. API server: "Run this pod on your node"
# 2. kubelet: pulls images, creates containers
# 3. kubelet: monitors containers continuously
# 4. kubelet: reports status back to API server

# Check kubelet status on a node:
# systemctl status kubelet
# journalctl -u kubelet -f`,
    relatedConcepts: ['node', 'container-runtime', 'kube-proxy', 'pod'],
    prerequisites: ['node', 'pod'],
    difficulty: 'intermediate',
    icon: 'UserCog',
    color: '#F59E0B',
    animationType: 'sequence',
  },
  {
    id: 'kube-proxy',
    name: 'kube-proxy',
    chapter: 3,
    category: 'Node Components',
    metaphor: 'Traffic Director at Each Dock',
    shortDescription:
      'A network proxy running on each node that maintains network rules allowing pods to communicate with each other and the outside world.',
    fullDescription: `kube-proxy is a network proxy that runs on each node in the cluster. It maintains network rules on nodes that allow network communication to your pods from inside or outside the cluster.

When you create a Service, kube-proxy programs the node's networking rules so that traffic sent to the Service's virtual IP gets forwarded to one of the backing pods.

kube-proxy can operate in different modes:

- **iptables mode** (default) — Programs iptables rules for each Service. Random pod selection. Efficient for moderate service counts.
- **IPVS mode** — Uses Linux IPVS (IP Virtual Server) for load balancing. Supports more algorithms (round-robin, least connections, etc.). Better for large clusters.
- **nftables mode** — Uses nftables, the successor to iptables. Available since Kubernetes 1.29.

kube-proxy watches the API server for Service and Endpoint changes and updates networking rules accordingly.`,
    visualDescription:
      'A traffic cop at the dock entrance with a routing table. Incoming trucks (packets) arrive and the cop directs them to the correct container based on the rules.',
    yamlExample: `# kube-proxy is usually deployed as a DaemonSet
apiVersion: apps/v1
kind: DaemonSet
metadata:
  name: kube-proxy
  namespace: kube-system
spec:
  selector:
    matchLabels:
      k8s-app: kube-proxy
  template:
    spec:
      containers:
        - name: kube-proxy
          image: registry.k8s.io/kube-proxy:v1.28.0
          command:
            - /usr/local/bin/kube-proxy
            - --config=/var/lib/kube-proxy/config.conf

# How kube-proxy works:
# 1. Service created: ClusterIP 10.96.0.100 → pods A, B, C
# 2. kube-proxy creates iptables rules on every node:
#    10.96.0.100:80 → randomly pick pod A, B, or C
# 3. Traffic to 10.96.0.100 is load-balanced`,
    relatedConcepts: ['kubelet', 'node', 'container-runtime'],
    prerequisites: ['node'],
    difficulty: 'intermediate',
    icon: 'ArrowLeftRight',
    color: '#EC4899',
    animationType: 'sequence',
  },
  {
    id: 'container-runtime',
    name: 'Container Runtime',
    chapter: 3,
    category: 'Node Components',
    metaphor: 'Crane Operator',
    shortDescription:
      'The software responsible for running containers — pulls images, creates containers, and manages their lifecycle.',
    fullDescription: `The container runtime is the software that actually runs containers on each node. When the kubelet needs to start a container, it tells the container runtime what image to pull and how to configure the container.

Common container runtimes:
- **containerd** — Industry standard, used by Docker, lightweight and focused
- **CRI-O** — Built specifically for Kubernetes, minimal and OCI-compliant

The container runtime handles:
1. **Image pulling** — Downloads container images from registries
2. **Container creation** — Sets up the isolated environment (namespaces, cgroups)
3. **Container execution** — Starts the application process inside the container
4. **Lifecycle management** — Stops, pauses, resumes containers
5. **Resource enforcement** — Applies CPU/memory limits via cgroups

Note: Docker (dockershim) was removed in Kubernetes 1.24. Docker images still work — they're OCI-compatible. Only the runtime changed from Docker to containerd/CRI-O.`,
    visualDescription:
      'A crane operator at the dock. Different crane types (containerd, CRI-O) all use the same standard controls (CRI). The operator lifts, places, and manages containers on the dock.',
    yamlExample: `# Check which runtime is running:
# kubectl get nodes -o wide
# NAME      STATUS   ROLES    VERSION   CONTAINER-RUNTIME
# node-1    Ready    worker   v1.28.0   containerd://1.7.2
# node-2    Ready    worker   v1.28.0   containerd://1.7.2

# containerd configuration (/etc/containerd/config.toml)
# [plugins."io.containerd.grpc.v1.cri"]
#   sandbox_image = "registry.k8s.io/pause:3.9"
#   [plugins."io.containerd.grpc.v1.cri".containerd]
#     default_runtime_name = "runc"
#     [plugins."io.containerd.grpc.v1.cri".containerd.runtimes.runc]
#       runtime_type = "io.containerd.runc.v2"

# Runtime class for special workloads
apiVersion: node.k8s.io/v1
kind: RuntimeClass
metadata:
  name: gvisor
handler: runsc`,
    relatedConcepts: ['kubelet', 'cri', 'node'],
    prerequisites: ['kubelet'],
    difficulty: 'intermediate',
    icon: 'Cog',
    color: '#10B981',
    animationType: 'sequence',
  },
  {
    id: 'cri',
    name: 'CRI (Container Runtime Interface)',
    chapter: 3,
    category: 'Node Components',
    metaphor: 'Standard Crane Controls',
    shortDescription:
      'A plugin interface that allows the kubelet to work with any container runtime without needing to know its internals.',
    fullDescription: `The Container Runtime Interface (CRI) is a standard API that defines how the kubelet communicates with container runtimes. It's a gRPC-based interface that any runtime can implement.

Before CRI, Kubernetes had to maintain code for each container runtime directly in the kubelet. CRI decouples them — now any runtime that implements the CRI interface works with Kubernetes.

The CRI defines two main services:

**RuntimeService** — Container lifecycle operations:
- \`RunPodSandbox\` — Create the pod's network namespace
- \`CreateContainer\` — Create a container within a sandbox
- \`StartContainer\` — Start a created container
- \`StopContainer\` — Stop a running container
- \`RemoveContainer\` — Delete a container

**ImageService** — Image management:
- \`PullImage\` — Download a container image
- \`ListImages\` — List available images
- \`RemoveImage\` — Delete a cached image

This is why Docker removal in Kubernetes 1.24 wasn't a crisis — containerd (which Docker used internally) already implemented CRI.`,
    visualDescription:
      'A standard control panel interface that any crane operator can use. Different crane types plug into the same control panel, making them interchangeable.',
    yamlExample: `# CRI is configured at the kubelet level
# kubelet flag: --container-runtime-endpoint

# For containerd:
# --container-runtime-endpoint=unix:///run/containerd/containerd.sock

# For CRI-O:
# --container-runtime-endpoint=unix:///var/run/crio/crio.sock

# CRI communication flow:
# 1. kubelet receives PodSpec from API server
# 2. kubelet calls CRI → RuntimeService.RunPodSandbox()
# 3. kubelet calls CRI → ImageService.PullImage("nginx:1.25")
# 4. kubelet calls CRI → RuntimeService.CreateContainer()
# 5. kubelet calls CRI → RuntimeService.StartContainer()
# 6. Container is now running!

# Inspect CRI with crictl:
# crictl pods        # List pod sandboxes
# crictl ps          # List containers
# crictl images      # List images`,
    relatedConcepts: ['container-runtime', 'kubelet'],
    prerequisites: ['container-runtime'],
    difficulty: 'advanced',
    icon: 'Plug',
    color: '#8B5CF6',
    animationType: 'sequence',
  },
  {
    id: 'node-status',
    name: 'Node Status & Conditions',
    chapter: 3,
    category: 'Node Components',
    metaphor: 'Dock Dashboard Gauges',
    shortDescription:
      'A set of health indicators reported by each node — Ready, MemoryPressure, DiskPressure, PIDPressure.',
    fullDescription: `Every node in Kubernetes reports a set of conditions that describe its health. The kubelet updates these conditions and the node controller in the control plane monitors them.

**Node Conditions:**

| Condition | Healthy | Description |
|-----------|---------|-------------|
| **Ready** | True | Node is healthy and ready to accept pods |
| **MemoryPressure** | False | Node memory is running low |
| **DiskPressure** | False | Node disk space is running low |
| **PIDPressure** | False | Too many processes on the node |
| **NetworkUnavailable** | False | Node network is not configured correctly |

When **Ready** becomes False or Unknown, the node controller:
1. Waits for a grace period (default 40 seconds)
2. Marks the node as NotReady
3. After a longer timeout (default 5 minutes), starts evicting pods

Node **capacity** and **allocatable** resources are also reported:
- **Capacity**: Total resources on the node
- **Allocatable**: Resources available for pods (capacity minus system reserved)`,
    visualDescription:
      'A dashboard on the dock showing multiple gauges: a green/red Ready light, a water level gauge (Memory), a warehouse capacity meter (Disk), and a worker count display (PIDs).',
    yamlExample: `# Check node conditions
# kubectl describe node worker-1

# Node status output:
# Conditions:
#   Type                 Status  Reason
#   ----                 ------  ------
#   MemoryPressure       False   KubeletHasSufficientMemory
#   DiskPressure         False   KubeletHasNoDiskPressure
#   PIDPressure          False   KubeletHasSufficientPID
#   Ready                True    KubeletReady
#
# Capacity:
#   cpu:                4
#   memory:             16384Mi
#   pods:               110
#
# Allocatable:
#   cpu:                3800m
#   memory:             15200Mi
#   pods:               110

# Get nodes with conditions
kubectl get nodes -o wide
kubectl top nodes  # Requires metrics-server`,
    relatedConcepts: ['kubelet', 'heartbeat', 'node'],
    prerequisites: ['node', 'kubelet'],
    difficulty: 'intermediate',
    icon: 'Activity',
    color: '#EF4444',
    animationType: 'interactive',
  },
  {
    id: 'heartbeat',
    name: 'Node Heartbeats',
    chapter: 3,
    category: 'Node Components',
    metaphor: 'Pulse Signal to City Hall',
    shortDescription:
      'Periodic signals sent by each node to the control plane to indicate the node is alive and functioning.',
    fullDescription: `Node heartbeats are how Kubernetes knows that a node is still alive. The kubelet sends two types of heartbeats:

**1. NodeStatus updates:**
- Sent every 10 seconds (configurable via \`--node-status-update-frequency\`)
- Contains full node status (conditions, capacity, addresses)
- Relatively expensive — includes all node metadata

**2. Lease objects:**
- Sent every 10 seconds (configurable)
- Lightweight — just a lease renewal in \`kube-node-lease\` namespace
- Introduced in Kubernetes 1.14 to reduce API server load

The **node controller** (in controller-manager) monitors these heartbeats:
- If no heartbeat is received for 40 seconds → node condition becomes Unknown
- After 5 minutes of Unknown → pods are evicted and rescheduled

This mechanism is critical for cluster reliability. When a node fails (hardware crash, network partition), the cluster detects it through missed heartbeats and moves workloads to healthy nodes.`,
    visualDescription:
      'A pulse/heartbeat signal travels from the dock to City Hall every few seconds. When heartbeats stop, an alarm sounds and the dock is marked with a warning sign.',
    yamlExample: `# Lease objects in kube-node-lease namespace
# kubectl get leases -n kube-node-lease
# NAME       HOLDER     AGE
# worker-1   worker-1   10d
# worker-2   worker-2   10d

# Lease object detail
apiVersion: coordination.k8s.io/v1
kind: Lease
metadata:
  name: worker-1
  namespace: kube-node-lease
spec:
  holderIdentity: worker-1
  leaseDurationSeconds: 40
  renewTime: "2024-01-15T10:30:00Z"

# What happens when heartbeats stop:
# 0s    — Last heartbeat received
# 40s   — Node condition → Unknown
# 5m    — Pod eviction begins
# Pods rescheduled to healthy nodes`,
    relatedConcepts: ['kubelet', 'node-status', 'controller-manager'],
    prerequisites: ['kubelet', 'node-status'],
    difficulty: 'intermediate',
    icon: 'HeartPulse',
    color: '#F97316',
    animationType: 'sequence',
  },
  {
    id: 'static-pods',
    name: 'Static Pods',
    chapter: 3,
    category: 'Node Components',
    metaphor: 'Permanently Docked Containers',
    shortDescription:
      'Pods managed directly by the kubelet from local manifest files, without the API server being involved.',
    fullDescription: `Static pods are managed directly by the kubelet on a specific node, without the API server observing them. Unlike regular pods, static pods are defined by files on the node's filesystem (typically in \`/etc/kubernetes/manifests/\`).

The kubelet watches this directory and automatically:
- Creates pods for any manifests found
- Restarts them if they crash
- Removes them if the manifest file is deleted

**Key characteristics:**
- Not managed by any controller (no ReplicaSet, Deployment, etc.)
- Always bound to the specific node
- The kubelet creates a "mirror pod" in the API server so \`kubectl get pods\` can see them
- Cannot be deleted via the API server — you must remove the manifest file

**Common use:** Control plane components themselves! On kubeadm-managed clusters:
- \`kube-apiserver\` is a static pod
- \`etcd\` is a static pod
- \`kube-controller-manager\` is a static pod
- \`kube-scheduler\` is a static pod

This creates a bootstrapping solution — the kubelet can start the control plane without a running API server.`,
    visualDescription:
      'Containers bolted directly to the dock with anchor chains. Unlike regular containers that are managed by City Hall, these are managed by the dock foreman from local instruction sheets.',
    yamlExample: `# Static pod manifest location
# Default: /etc/kubernetes/manifests/
# Configured via kubelet flag:
#   --pod-manifest-path=/etc/kubernetes/manifests/

# Example static pod: /etc/kubernetes/manifests/nginx.yaml
apiVersion: v1
kind: Pod
metadata:
  name: static-nginx
  labels:
    role: static
spec:
  containers:
    - name: nginx
      image: nginx:1.25
      ports:
        - containerPort: 80

# kubelet automatically creates this pod
# A mirror pod appears in the API server:
# kubectl get pods
# NAME                       READY   STATUS
# static-nginx-worker-1      1/1     Running

# Deleting via kubectl won't work:
# kubectl delete pod static-nginx-worker-1
# → Mirror pod deleted, but recreated immediately
# Must remove the file from the node to stop it`,
    relatedConcepts: ['kubelet', 'api-server', 'pod'],
    prerequisites: ['kubelet'],
    difficulty: 'advanced',
    icon: 'Pin',
    color: '#84CC16',
    animationType: 'sequence',
  },
];
