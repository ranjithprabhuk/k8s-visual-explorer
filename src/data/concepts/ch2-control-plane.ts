import type { Concept } from '@/types/concept';

export const ch2Concepts: Concept[] = [
  {
    id: 'api-server',
    name: 'kube-apiserver',
    chapter: 2,
    category: 'Control Plane',
    metaphor: "Mayor's Reception Desk",
    shortDescription:
      'The front door to the cluster — every request (from kubectl, controllers, or other components) passes through the API server.',
    fullDescription: `The kube-apiserver is the central management entity of the Kubernetes control plane. It exposes the Kubernetes API and is the only component that directly communicates with etcd.

Every operation in Kubernetes — whether you're creating a pod, checking node status, or updating a service — goes through the API server. It handles:

1. **Authentication** — Who are you? (certificates, tokens, OIDC)
2. **Authorization** — Are you allowed to do this? (RBAC, ABAC)
3. **Admission Control** — Should we modify or reject this request? (webhooks, policies)
4. **Validation** — Is the request well-formed?
5. **Persistence** — Store the result in etcd

The API server is designed to scale horizontally — you can run multiple instances behind a load balancer for high availability.`,
    visualDescription:
      'Characters line up at the reception desk with requests. The receptionist validates each request through authentication, authorization, and admission checkpoints before processing.',
    yamlExample: `# Accessing the API server
# Via kubectl (most common)
kubectl get pods --v=8  # Shows API calls

# Direct API call
curl -k https://<api-server>:6443/api/v1/namespaces/default/pods \\
  --header "Authorization: Bearer $TOKEN"

# API server manifest (self-hosted)
apiVersion: v1
kind: Pod
metadata:
  name: kube-apiserver
  namespace: kube-system
spec:
  containers:
    - name: kube-apiserver
      image: registry.k8s.io/kube-apiserver:v1.28.0
      command:
        - kube-apiserver
        - --etcd-servers=https://127.0.0.1:2379
        - --service-cluster-ip-range=10.96.0.0/12
        - --authorization-mode=Node,RBAC`,
    relatedConcepts: ['etcd', 'scheduler', 'controller-manager', 'kubectl'],
    prerequisites: ['cluster'],
    difficulty: 'intermediate',
    icon: 'Building2',
    color: '#8B5CF6',
    animationType: 'sequence',
  },
  {
    id: 'etcd',
    name: 'etcd',
    chapter: 2,
    category: 'Control Plane',
    metaphor: 'City Records Archive / Vault',
    shortDescription:
      'A distributed key-value store that serves as the single source of truth for the entire cluster state.',
    fullDescription: `etcd is a consistent and highly-available key-value store used as Kubernetes' backing store for all cluster data. Every object you create — pods, services, deployments, secrets — is stored in etcd.

Key properties:
- **Distributed**: Runs as a cluster (typically 3 or 5 members) for fault tolerance
- **Consistent**: Uses the Raft consensus algorithm — all members agree on the same state
- **Watch API**: Components can watch for changes and react in real-time
- **Sequential**: Every write gets a unique, monotonically increasing revision number

Only the API server communicates directly with etcd. All other components (scheduler, controllers, kubelet) go through the API server. This design provides a single point of access control and audit.

Data is stored as key-value pairs under the \`/registry\` prefix, e.g., \`/registry/pods/default/nginx-pod\`.`,
    visualDescription:
      'A grand archive vault with multiple scribes writing simultaneously. Each scribe has an identical ledger, and they verify their copies match. A Raft consensus animation shows them agreeing on entries.',
    yamlExample: `# etcd is typically self-hosted as a static pod
apiVersion: v1
kind: Pod
metadata:
  name: etcd
  namespace: kube-system
spec:
  containers:
    - name: etcd
      image: registry.k8s.io/etcd:3.5.9-0
      command:
        - etcd
        - --data-dir=/var/lib/etcd
        - --listen-client-urls=https://127.0.0.1:2379
        - --initial-cluster-state=new

# Inspecting etcd data (for debugging)
# etcdctl get /registry/pods/default --prefix --keys-only
# etcdctl endpoint status --write-out=table`,
    relatedConcepts: ['api-server', 'controller-manager'],
    prerequisites: ['api-server'],
    difficulty: 'intermediate',
    icon: 'Database',
    color: '#F59E0B',
    animationType: 'sequence',
  },
  {
    id: 'scheduler',
    name: 'kube-scheduler',
    chapter: 2,
    category: 'Control Plane',
    metaphor: 'Dock Assignment Officer',
    shortDescription:
      'Watches for newly created pods with no assigned node, and selects the best node for them to run on.',
    fullDescription: `The kube-scheduler watches the API server for new pods that have no node assigned (their \`spec.nodeName\` is empty). For each unscheduled pod, the scheduler selects the optimal node using a two-phase process:

**Phase 1 — Filtering:**
Eliminates nodes that can't run the pod. Checks include:
- Does the node have enough CPU/memory?
- Does the node match the pod's nodeSelector?
- Are taints tolerated?
- Do affinity rules match?

**Phase 2 — Scoring:**
Ranks remaining nodes on a 0-100 scale using criteria like:
- How balanced will resource usage be after placing the pod?
- Does this node match preferred affinity rules?
- Is this node already running related pods?

**Binding:**
The highest-scoring node wins. The scheduler writes the binding decision to the API server, which updates etcd.

If no node passes the filtering phase, the pod remains in Pending state until conditions change.`,
    visualDescription:
      'An officer reviews new containers, checks a capacity board for each dock, crosses out unsuitable docks (filtering), scores remaining ones (scoring), and assigns the best match (binding).',
    yamlExample: `# Pod with scheduling hints
apiVersion: v1
kind: Pod
metadata:
  name: gpu-workload
spec:
  nodeSelector:
    gpu: "true"
  containers:
    - name: ml-training
      image: training:v1
      resources:
        requests:
          cpu: "2"
          memory: "4Gi"
          nvidia.com/gpu: "1"
        limits:
          cpu: "4"
          memory: "8Gi"
          nvidia.com/gpu: "1"

# The scheduler will:
# 1. Filter: only nodes with gpu=true label
# 2. Filter: only nodes with available GPU
# 3. Score: prefer least-loaded matching node
# 4. Bind: assign pod to winning node`,
    relatedConcepts: ['api-server', 'node', 'pod'],
    prerequisites: ['api-server', 'node', 'pod'],
    difficulty: 'intermediate',
    icon: 'ListChecks',
    color: '#10B981',
    animationType: 'sequence',
  },
  {
    id: 'controller-manager',
    name: 'kube-controller-manager',
    chapter: 2,
    category: 'Control Plane',
    metaphor: 'City Inspector Teams',
    shortDescription:
      'Runs a collection of controller loops that watch the cluster state and work to move it toward the desired state.',
    fullDescription: `The kube-controller-manager runs a set of controllers — each is a separate control loop that watches the shared state of the cluster through the API server and makes changes to move the current state toward the desired state.

Key controllers include:

- **Node Controller** — Monitors node health, marks nodes as NotReady when heartbeats stop, evicts pods from failed nodes
- **Replication Controller** — Ensures the right number of pod replicas are running for every ReplicaSet
- **Endpoints Controller** — Populates Endpoints objects (links Services to Pods)
- **Service Account Controller** — Creates default ServiceAccounts for new namespaces
- **Job Controller** — Watches for Jobs and creates Pods to run them to completion

Each controller follows the **reconciliation pattern**: compare desired state (from spec) with actual state (from status), then take action to close any gap. This is the heart of Kubernetes' self-healing capability.`,
    visualDescription:
      'Multiple inspector characters patrol the city: one counts containers (replication), one checks dock health (node), one updates maps (endpoints). When an inspector finds a discrepancy, they trigger corrective action.',
    yamlExample: `# The reconciliation loop in action:
# 1. You declare desired state
apiVersion: apps/v1
kind: Deployment
metadata:
  name: web
spec:
  replicas: 3  # Desired: 3 pods
  selector:
    matchLabels:
      app: web
  template:
    metadata:
      labels:
        app: web
    spec:
      containers:
        - name: web
          image: nginx:1.25

# 2. Controller sees: desired=3, actual=0
# 3. Creates 3 pods to reconcile
# 4. If a pod dies: desired=3, actual=2
# 5. Controller creates 1 more pod`,
    relatedConcepts: ['api-server', 'reconciliation', 'etcd'],
    prerequisites: ['api-server'],
    difficulty: 'intermediate',
    icon: 'Settings',
    color: '#EC4899',
    animationType: 'sequence',
  },
  {
    id: 'cloud-controller',
    name: 'cloud-controller-manager',
    chapter: 2,
    category: 'Control Plane',
    metaphor: 'Embassy / Cloud Liaison Office',
    shortDescription:
      'Integrates the cluster with the underlying cloud provider for load balancers, storage, and node management.',
    fullDescription: `The cloud-controller-manager is an optional control plane component that embeds cloud-specific control logic. It lets you link your cluster to your cloud provider's API without tying the core Kubernetes code to any specific cloud.

It runs cloud-specific controllers:

- **Node Controller** — Checks with the cloud whether a node still exists after it stops responding
- **Route Controller** — Sets up routes in the cloud infrastructure so containers on different nodes can communicate
- **Service Controller** — Creates, updates, and deletes cloud load balancers when you create a Service of type LoadBalancer

If you're running Kubernetes on bare metal or in a non-cloud environment, you don't need this component. In managed Kubernetes (EKS, GKE, AKS), the cloud provider runs it for you.`,
    visualDescription:
      'An embassy building with cloud provider flags (AWS, GCP, Azure). Officials inside handle cloud-specific requests like creating load balancers and managing cloud nodes.',
    yamlExample: `# When you create a LoadBalancer service,
# the cloud-controller-manager handles it:
apiVersion: v1
kind: Service
metadata:
  name: web-public
spec:
  type: LoadBalancer  # Triggers cloud controller
  selector:
    app: web
  ports:
    - port: 80
      targetPort: 8080

# The cloud controller will:
# 1. Call cloud API to create a load balancer
# 2. Assign an external IP
# 3. Configure health checks
# 4. Route traffic to NodePorts

# Result:
# status:
#   loadBalancer:
#     ingress:
#       - ip: 203.0.113.50`,
    relatedConcepts: ['controller-manager', 'api-server'],
    prerequisites: ['controller-manager'],
    difficulty: 'intermediate',
    icon: 'Cloud',
    color: '#06B6D4',
    animationType: 'sequence',
  },
  {
    id: 'reconciliation',
    name: 'Reconciliation Loop',
    chapter: 2,
    category: 'Control Plane',
    metaphor: 'The City Self-Repair System',
    shortDescription:
      'The core pattern of Kubernetes — continuously comparing desired state with actual state and taking action to close the gap.',
    fullDescription: `The reconciliation loop is the fundamental pattern that makes Kubernetes self-healing. Every controller runs this same loop:

\`\`\`
while true:
  desired = read desired state from API (spec)
  actual  = observe actual state (status)
  if desired != actual:
    take action to make actual match desired
  sleep(interval)
\`\`\`

**Example — ReplicaSet controller:**
1. Desired state: 3 replicas
2. Actual state: 2 running pods (one crashed)
3. Gap detected: need 1 more pod
4. Action: create 1 new pod
5. New actual state: 3 running pods — reconciled!

This pattern is why you declare **what** you want (desired state) rather than **how** to get there. Kubernetes figures out the steps automatically. If a node dies, pods get rescheduled. If a container crashes, it gets restarted. If someone manually deletes a pod, the controller creates a replacement.

The reconciliation loop is event-driven using watches — controllers don't poll on a fixed interval but react to changes from the API server's watch stream.`,
    visualDescription:
      'A split-screen showing "Desired State" (3 pods) vs "Actual State" (2 pods). An inspector detects the gap, triggers a new pod creation, and the states converge. The loop repeats continuously.',
    yamlExample: `# Reconciliation in action:
# Step 1: Declare desired state
apiVersion: apps/v1
kind: Deployment
metadata:
  name: web
spec:
  replicas: 3

# Step 2: Check actual state
# kubectl get pods -l app=web
# NAME      READY   STATUS    RESTARTS
# web-abc   1/1     Running   0
# web-def   1/1     Running   0
# web-ghi   1/1     Running   0

# Step 3: Delete one pod (simulate failure)
# kubectl delete pod web-abc

# Step 4: Controller detects gap
# Desired: 3, Actual: 2
# Action: create new pod

# Step 5: New pod appears
# web-xyz   1/1     Running   0  ← new!
# web-def   1/1     Running   0
# web-ghi   1/1     Running   0`,
    relatedConcepts: ['controller-manager', 'api-server', 'etcd'],
    prerequisites: ['controller-manager'],
    difficulty: 'intermediate',
    icon: 'RefreshCw',
    color: '#F97316',
    animationType: 'simulation',
  },
];
