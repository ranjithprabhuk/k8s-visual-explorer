import type { Concept } from '@/types/concept';

export const ch9Concepts: Concept[] = [
  {
    id: 'scheduling-pipeline',
    name: 'Scheduling Pipeline',
    chapter: 9,
    category: 'Scheduling',
    metaphor: 'Assignment Office Pipeline',
    shortDescription: 'Three-stage process that determines where pods run',
    fullDescription: `The Kubernetes scheduler follows a three-stage pipeline to assign pods to nodes: **Filter**, **Score**, and **Bind**.

**Filter Phase**: The scheduler eliminates nodes that cannot run the pod. This includes checking resource requirements (CPU/memory), node selectors, affinity rules, and taints. Any node that fails a filter predicate is discarded.

**Score Phase**: Remaining nodes are ranked using scoring plugins. Each plugin assigns a score based on criteria like resource availability, spreading, affinity preferences, and custom priorities. Scores are weighted and summed to produce a final ranking.

**Bind Phase**: The highest-scoring node is selected and the pod is bound to it. This phase updates the API server with the binding decision. If binding fails, the scheduler retries with the next best node.

This pipeline ensures optimal pod placement while respecting all constraints and preferences defined in your workload specifications.`,
    visualDescription: 'Pod flows through three stages: Filter (eliminating unsuitable nodes with X marks), Score (ranking nodes with numbers), and Bind (connecting pod to winning node)',
    yamlExample: `# Scheduler processes this pod through the pipeline
apiVersion: v1
kind: Pod
metadata:
  name: pipeline-demo
spec:
  containers:
  - name: app
    image: nginx
    resources:
      requests:
        memory: "256Mi"
        cpu: "500m"
  nodeSelector:
    disktype: ssd`,
    relatedConcepts: ['node-selector', 'node-affinity', 'pod-priority'],
    prerequisites: [],
    difficulty: 'intermediate',
    icon: '🔧',
    color: '#84CC16',
    animationType: 'sequence',
  },
  {
    id: 'node-selector',
    name: 'Node Selector',
    chapter: 9,
    category: 'Scheduling',
    metaphor: 'Label Matcher',
    shortDescription: 'Simple label-based node selection mechanism',
    fullDescription: `**nodeSelector** is the simplest way to constrain pods to nodes with specific labels. It uses exact label matching to filter eligible nodes during scheduling.

**How It Works**: You add labels to nodes using standard Kubernetes labels, then specify those labels in your pod spec. The scheduler only considers nodes that have all the specified labels with matching values.

**Common Use Cases**: Selecting nodes with specific hardware (SSD storage, GPU availability), isolating workloads by environment (production vs staging), or directing pods to nodes in specific regions or availability zones.

**Limitations**: nodeSelector only supports AND logic (all labels must match) and exact equality. For more complex requirements like OR logic, preferences, or range operators, use Node Affinity instead.

This is the recommended starting point for node selection due to its simplicity and clarity.`,
    visualDescription: 'Four nodes with different labels (ssd, hdd, gpu). Pod with nodeSelector lights up only the matching nodes',
    yamlExample: `# First, label your nodes
# kubectl label nodes node-1 disktype=ssd

apiVersion: v1
kind: Pod
metadata:
  name: ssd-pod
spec:
  nodeSelector:
    disktype: ssd
  containers:
  - name: app
    image: nginx`,
    relatedConcepts: ['node-affinity', 'scheduling-pipeline'],
    prerequisites: [],
    difficulty: 'beginner',
    icon: '🏷️',
    color: '#84CC16',
    animationType: 'interactive',
  },
  {
    id: 'node-affinity',
    name: 'Node Affinity',
    chapter: 9,
    category: 'Scheduling',
    metaphor: 'Dock Preference Card',
    shortDescription: 'Advanced node selection with required and preferred rules',
    fullDescription: `**Node Affinity** provides expressive node selection with two modes: **requiredDuringSchedulingIgnoredDuringExecution** (hard requirement) and **preferredDuringSchedulingIgnoredDuringExecution** (soft preference).

**Required Affinity**: Acts as a hard constraint. The pod will not be scheduled unless matching nodes exist. Supports operators like In, NotIn, Exists, DoesNotExist, Gt, and Lt for flexible matching logic.

**Preferred Affinity**: Acts as a scoring preference with configurable weights (1-100). The scheduler tries to place pods on matching nodes but will use non-matching nodes if necessary. Multiple preferences can be combined with different weights.

**Advanced Features**: Supports multiple match expressions with OR logic, label value ranges, and existence checks. The "IgnoredDuringExecution" part means running pods are not evicted if node labels change.

Use node affinity when you need complex selection logic, soft preferences, or want to influence scheduling decisions without hard requirements.`,
    visualDescription: 'Toggle between Required mode (only SSD nodes highlighted) and Preferred mode (SSD nodes brighter, HDD nodes dimmed but available)',
    yamlExample: `apiVersion: v1
kind: Pod
metadata:
  name: affinity-pod
spec:
  affinity:
    nodeAffinity:
      requiredDuringSchedulingIgnoredDuringExecution:
        nodeSelectorTerms:
        - matchExpressions:
          - key: disktype
            operator: In
            values:
            - ssd
            - nvme
      preferredDuringSchedulingIgnoredDuringExecution:
      - weight: 100
        preference:
          matchExpressions:
          - key: region
            operator: In
            values:
            - us-west
  containers:
  - name: app
    image: nginx`,
    relatedConcepts: ['node-selector', 'pod-affinity', 'scheduling-pipeline'],
    prerequisites: ['node-selector'],
    difficulty: 'intermediate',
    icon: '🧲',
    color: '#84CC16',
    animationType: 'interactive',
  },
  {
    id: 'pod-affinity',
    name: 'Pod Affinity',
    chapter: 9,
    category: 'Scheduling',
    metaphor: 'Buddy System',
    shortDescription: 'Co-locate pods together based on labels',
    fullDescription: `**Pod Affinity** allows you to co-locate pods together on the same node or in the same topology domain (zone, region, rack) based on labels of already-running pods.

**Topology Key**: Defines the scope of co-location using node label keys. Common values include "kubernetes.io/hostname" (same node), "topology.kubernetes.io/zone" (same availability zone), or custom topology labels.

**Use Cases**: Place cache pods near application pods for low latency, group related microservices together, or ensure frontend and backend pods share the same network segment for performance.

**Required vs Preferred**: Like node affinity, supports both hard requirements (requiredDuringScheduling) and soft preferences (preferredDuringScheduling) with configurable weights.

**How It Works**: When scheduling a new pod, the scheduler finds existing pods matching the label selector, extracts their topology domain values, and constrains the new pod to nodes in matching domains.

Pod affinity helps optimize inter-pod communication latency and network topology awareness.`,
    visualDescription: 'New pod searching for "frontend" labeled pods. Lines connect to matching pods, new pod lands in same zone/node',
    yamlExample: `apiVersion: v1
kind: Pod
metadata:
  name: backend-pod
spec:
  affinity:
    podAffinity:
      requiredDuringSchedulingIgnoredDuringExecution:
      - labelSelector:
          matchExpressions:
          - key: app
            operator: In
            values:
            - frontend
        topologyKey: topology.kubernetes.io/zone
      preferredDuringSchedulingIgnoredDuringExecution:
      - weight: 100
        podAffinityTerm:
          labelSelector:
            matchExpressions:
            - key: tier
              operator: In
              values:
              - cache
          topologyKey: kubernetes.io/hostname
  containers:
  - name: app
    image: myapp`,
    relatedConcepts: ['pod-anti-affinity', 'topology-spread', 'node-affinity'],
    prerequisites: ['node-affinity'],
    difficulty: 'intermediate',
    icon: '🤝',
    color: '#84CC16',
    animationType: 'interactive',
  },
  {
    id: 'pod-anti-affinity',
    name: 'Pod Anti-Affinity',
    chapter: 9,
    category: 'Scheduling',
    metaphor: 'Separation Order',
    shortDescription: 'Spread pods apart for high availability',
    fullDescription: `**Pod Anti-Affinity** prevents pods from being scheduled together, ensuring they are spread across different nodes or topology domains for high availability and fault tolerance.

**High Availability**: The primary use case is preventing all replicas of a critical service from running on the same node or in the same failure domain. If a node or zone fails, other replicas remain available.

**Topology Spread**: Use different topology keys to control spread granularity. "kubernetes.io/hostname" spreads across nodes, "topology.kubernetes.io/zone" spreads across availability zones, custom keys enable rack-level or data-center-level spreading.

**Required vs Preferred**: Required anti-affinity enforces hard separation (pods will not schedule if constraint cannot be met). Preferred anti-affinity tries to spread but allows co-location if necessary to maintain desired replica count.

**Performance Considerations**: Anti-affinity can increase scheduling time and may prevent scaling if insufficient topology domains exist. Use preferred anti-affinity for flexibility when hard guarantees are not critical.

Essential for production deployments requiring resilience against node or zone failures.`,
    visualDescription: 'Three replicas of same app (matching labels) spread across different nodes. Shield symbols show separation',
    yamlExample: `apiVersion: apps/v1
kind: Deployment
metadata:
  name: web-app
spec:
  replicas: 3
  selector:
    matchLabels:
      app: web
  template:
    metadata:
      labels:
        app: web
    spec:
      affinity:
        podAntiAffinity:
          requiredDuringSchedulingIgnoredDuringExecution:
          - labelSelector:
              matchExpressions:
              - key: app
                operator: In
                values:
                - web
            topologyKey: kubernetes.io/hostname
      containers:
      - name: web
        image: nginx`,
    relatedConcepts: ['pod-affinity', 'topology-spread', 'node-affinity'],
    prerequisites: ['pod-affinity'],
    difficulty: 'intermediate',
    icon: '↔️',
    color: '#84CC16',
    animationType: 'simulation',
  },
  {
    id: 'taints-tolerations',
    name: 'Taints & Tolerations',
    chapter: 9,
    category: 'Scheduling',
    metaphor: 'Warning Sign & Pass',
    shortDescription: 'Node restrictions with pod-level exceptions',
    fullDescription: `**Taints** mark nodes as restricted, while **tolerations** allow specific pods to ignore those restrictions. This enables dedicated nodes for special workloads while keeping regular pods away.

**Three Taint Effects**: **NoSchedule** (hard block, prevents new pods), **PreferNoSchedule** (soft preference, avoid if possible), and **NoExecute** (evicts existing pods that lack tolerations).

**Common Use Cases**: Dedicating GPU nodes to ML workloads, isolating production from test workloads, reserving nodes for system components, or marking nodes with special hardware requirements.

**How It Works**: Nodes are tainted using kubectl taint command or node specs. Pods specify tolerations in their spec to match taint keys, values, and effects. Only pods with matching tolerations can schedule on tainted nodes.

**Automatic Taints**: Kubernetes automatically taints nodes with conditions like NotReady, MemoryPressure, or DiskPressure. System pods often have built-in tolerations for these conditions.

**Time-Based Eviction**: NoExecute taints support tolerationSeconds, allowing pods to remain on tainted nodes for a grace period before eviction.

Taints and tolerations provide reverse node selection: nodes repel pods unless explicitly allowed.`,
    visualDescription: 'Node with warning sign (taint). Regular pods bounce off. Pod with matching toleration (pass badge) is accepted',
    yamlExample: `# Taint a node
# kubectl taint nodes node-1 gpu=true:NoSchedule

apiVersion: v1
kind: Pod
metadata:
  name: gpu-pod
spec:
  tolerations:
  - key: "gpu"
    operator: "Equal"
    value: "true"
    effect: "NoSchedule"
  containers:
  - name: ml-app
    image: tensorflow
    resources:
      limits:
        nvidia.com/gpu: 1`,
    relatedConcepts: ['node-selector', 'node-affinity', 'pod-priority'],
    prerequisites: ['node-selector'],
    difficulty: 'intermediate',
    icon: '⚠️',
    color: '#84CC16',
    animationType: 'interactive',
    sandboxActions: ['Apply Taint', 'Add Toleration', 'Test NoExecute'],
  },
  {
    id: 'pod-priority',
    name: 'Pod Priority & Preemption',
    chapter: 9,
    category: 'Scheduling',
    metaphor: 'VIP Queue',
    shortDescription: 'Prioritize critical pods and evict lower-priority ones',
    fullDescription: `**Pod Priority** assigns importance levels to pods using PriorityClasses. **Preemption** allows high-priority pods to evict lower-priority pods when cluster resources are insufficient.

**PriorityClasses**: Define priority levels with integer values (higher is more important). System-Critical pods use priorities above 1 billion. User workloads typically range from 0 to 1000. Each PriorityClass has a name and optional preemption policy.

**Preemption Process**: When a high-priority pod cannot schedule due to resource constraints, the scheduler identifies nodes where evicting lower-priority pods would create sufficient space. It selects the node requiring the fewest evictions and triggers graceful termination of victim pods.

**Use Cases**: Ensuring critical services (monitoring, security, control plane components) always run, implementing multi-tenancy with guaranteed resources for premium users, or maintaining minimum replica counts for essential workloads.

**Preemption Policies**: PreemptLowerPriority (default, allows preemption) or Never (pod waits without triggering evictions). The globalDefault field designates the default priority for pods without explicit priorityClassName.

**Considerations**: Aggressive preemption can cause service disruptions. Use Pod Disruption Budgets alongside priorities to maintain availability guarantees during preemption events.`,
    visualDescription: 'VIP pod arrives at full cluster. Lowest-priority pod ejected (fades out), VIP pod takes its place. Priority ladder shown',
    yamlExample: `apiVersion: scheduling.k8s.io/v1
kind: PriorityClass
metadata:
  name: high-priority
value: 1000
globalDefault: false
description: "High priority for critical apps"
---
apiVersion: v1
kind: Pod
metadata:
  name: critical-pod
spec:
  priorityClassName: high-priority
  containers:
  - name: app
    image: nginx
    resources:
      requests:
        memory: "512Mi"
        cpu: "1"`,
    relatedConcepts: ['scheduling-pipeline', 'taints-tolerations', 'topology-spread'],
    prerequisites: ['scheduling-pipeline'],
    difficulty: 'advanced',
    icon: '👑',
    color: '#84CC16',
    animationType: 'sequence',
  },
  {
    id: 'topology-spread',
    name: 'Topology Spread Constraints',
    chapter: 9,
    category: 'Scheduling',
    metaphor: 'Even Distribution Map',
    shortDescription: 'Evenly distribute pods across topology domains',
    fullDescription: `**Topology Spread Constraints** provide fine-grained control over pod distribution across failure domains like zones, regions, nodes, or custom topology keys. This ensures balanced spreading for high availability and resource utilization.

**maxSkew**: Defines the maximum allowed difference between the domain with the most pods and the domain with the fewest pods. A maxSkew of 1 means perfect balance (difference of at most one pod), while larger values allow more imbalance.

**whenUnsatisfiable**: Controls behavior when constraints cannot be met. **DoNotSchedule** (hard constraint, pod remains pending) or **ScheduleAnyway** (soft constraint, scheduler tries best effort but proceeds regardless).

**Topology Key**: Node label key defining domains to spread across. Common keys include "topology.kubernetes.io/zone" (availability zones), "kubernetes.io/hostname" (individual nodes), or "topology.kubernetes.io/region" (geographic regions).

**Label Selector**: Identifies which pods count toward the distribution calculation. Usually matches the pod's own labels to spread replicas of the same workload.

**Advantages Over Anti-Affinity**: More precise control with maxSkew tuning, better handling of uneven domain sizes, and graceful degradation with ScheduleAnyway mode. Preferred over podAntiAffinity for spreading use cases.

Essential for multi-zone deployments requiring balanced load distribution and fault tolerance.`,
    visualDescription: 'Three zones with uneven pod counts (5, 2, 1). Constraint applied, pods redistribute to (3, 3, 2) within maxSkew',
    yamlExample: `apiVersion: apps/v1
kind: Deployment
metadata:
  name: balanced-app
spec:
  replicas: 6
  selector:
    matchLabels:
      app: balanced
  template:
    metadata:
      labels:
        app: balanced
    spec:
      topologySpreadConstraints:
      - maxSkew: 1
        topologyKey: topology.kubernetes.io/zone
        whenUnsatisfiable: DoNotSchedule
        labelSelector:
          matchLabels:
            app: balanced
      containers:
      - name: app
        image: nginx`,
    relatedConcepts: ['pod-anti-affinity', 'node-affinity', 'scheduling-pipeline'],
    prerequisites: ['pod-anti-affinity'],
    difficulty: 'advanced',
    icon: '🌐',
    color: '#84CC16',
    animationType: 'simulation',
  },
];
