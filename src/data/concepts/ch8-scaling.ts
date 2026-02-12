import type { Concept } from '@/types/concept';

export const ch8Concepts: Concept[] = [
  {
    id: 'manual-scaling',
    name: 'Manual Scaling',
    chapter: 8,
    category: 'Scaling & Updates',
    metaphor: 'Adding or removing checkout lanes at a store',
    shortDescription: 'Manually adjust the number of pod replicas in a deployment',
    fullDescription: `Manual scaling is the simplest form of scaling in Kubernetes - you directly control how many replicas of your application run.

**When to Use Manual Scaling:** Use manual scaling when you have predictable traffic patterns or want full control over resource allocation. It's perfect for development environments, scheduled events (like sales), or when you understand your load patterns well.

**How It Works:** You update the replica count in your Deployment spec, and Kubernetes immediately works to match that desired state. The ReplicaSet controller creates or terminates pods as needed. This is instantaneous and doesn't require any metrics collection.

**Best Practices:** Start with manual scaling to understand your application's resource needs. Monitor CPU and memory usage to determine optimal replica counts. Consider using manual scaling as a baseline before implementing auto-scaling. Always test scaling operations in non-production environments first.`,
    visualDescription: 'Interactive slider controls replica count from 1-5. Pods appear or disappear as the slider moves, showing immediate scaling response.',
    yamlExample: `apiVersion: apps/v1
kind: Deployment
metadata:
  name: web-app
spec:
  replicas: 3  # Manually set to 3 replicas
  selector:
    matchLabels:
      app: web
  template:
    metadata:
      labels:
        app: web
    spec:
      containers:
      - name: nginx
        image: nginx:1.21
        ports:
        - containerPort: 80`,
    relatedConcepts: ['hpa', 'deployment', 'replicaset'],
    prerequisites: ['deployment', 'pod'],
    difficulty: 'beginner',
    icon: '🎛️',
    color: '#06B6D4',
    animationType: 'interactive',
    sandboxActions: ['Scale up', 'Scale down', 'Reset'],
  },
  {
    id: 'hpa',
    name: 'Horizontal Pod Autoscaler',
    chapter: 8,
    category: 'Scaling & Updates',
    metaphor: 'Automatic hiring and firing based on workload',
    shortDescription: 'Automatically scale pods based on CPU, memory, or custom metrics',
    fullDescription: `Horizontal Pod Autoscaler (HPA) automatically adjusts the number of pods in a deployment based on observed metrics like CPU utilization or custom application metrics.

**How HPA Works:** HPA periodically queries metrics (default every 15 seconds) and calculates the desired replica count using the formula: desired replicas = current replicas * (current metric value / target metric value). It then updates the deployment's replica count.

**Metric Types:** HPA supports resource metrics (CPU, memory), custom metrics (from your application), and external metrics (from outside Kubernetes). CPU is the most common, but you can scale on anything - request rate, queue length, or business metrics.

**Configuration:** Set minimum and maximum replica bounds to prevent over-scaling or under-provisioning. Configure target metrics with appropriate thresholds. Use stabilization windows to prevent flapping (rapid scale up/down cycles).

**Requirements:** The metrics server must be installed in your cluster. Pods must have resource requests defined for CPU/memory-based scaling. Consider using multiple HPAs for different metrics, but be cautious of conflicts.`,
    visualDescription: 'CPU gauge rises above target, triggering HPA to add pods. When CPU drops, HPA scales down. Shows min/max boundaries and current vs target metrics.',
    yamlExample: `apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: web-app-hpa
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: web-app
  minReplicas: 2
  maxReplicas: 8
  metrics:
  - type: Resource
    resource:
      name: cpu
      target:
        type: Utilization
        averageUtilization: 70  # Target 70% CPU`,
    relatedConcepts: ['manual-scaling', 'vpa', 'resource-requests-limits', 'metrics-server'],
    prerequisites: ['deployment', 'pod', 'resource-requests-limits'],
    difficulty: 'intermediate',
    icon: '📊',
    color: '#06B6D4',
    animationType: 'simulation',
    sandboxActions: ['Increase load', 'Decrease load', 'Reset'],
  },
  {
    id: 'vpa',
    name: 'Vertical Pod Autoscaler',
    chapter: 8,
    category: 'Scaling & Updates',
    metaphor: 'Upgrading employee computers based on their workload',
    shortDescription: 'Automatically adjust CPU and memory requests/limits for pods',
    fullDescription: `Vertical Pod Autoscaler (VPA) automatically adjusts the CPU and memory requests and limits for containers based on historical and current resource usage.

**VPA vs HPA:** While HPA scales the number of pods (horizontal), VPA scales the resources per pod (vertical). VPA is ideal when your application cannot be easily scaled horizontally, or when you want to optimize resource allocation without changing replica count.

**Update Modes:** VPA has three modes - Off (recommendation only), Initial (set resources on pod creation), and Auto (update running pods by recreating them). Auto mode causes pod restarts, so use carefully in production.

**How It Works:** VPA monitors pod resource usage over time, builds a recommendation model, and updates resource requests. The recommender component analyzes metrics, the updater evicts pods that need changes, and the admission controller applies new values.

**Cautions:** VPA and HPA can conflict on CPU/memory metrics - use them on different metrics or not together. VPA recreation causes downtime for single-replica deployments. Set appropriate upper/lower bounds to prevent excessive resource allocation.`,
    visualDescription: 'Pod starts with small CPU/memory resources. VPA analyzes usage and recommends larger resources. Pod is recreated with new resource values shown in before/after gauges.',
    yamlExample: `apiVersion: autoscaling.k8s.io/v1
kind: VerticalPodAutoscaler
metadata:
  name: web-app-vpa
spec:
  targetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: web-app
  updatePolicy:
    updateMode: Auto  # Auto-update pods
  resourcePolicy:
    containerPolicies:
    - containerName: nginx
      minAllowed:
        cpu: 100m
        memory: 128Mi
      maxAllowed:
        cpu: 2
        memory: 2Gi`,
    relatedConcepts: ['hpa', 'resource-requests-limits', 'qos-classes'],
    prerequisites: ['resource-requests-limits', 'pod'],
    difficulty: 'advanced',
    icon: '📈',
    color: '#06B6D4',
    animationType: 'simulation',
    sandboxActions: ['Start simulation', 'Reset'],
  },
  {
    id: 'cluster-autoscaler',
    name: 'Cluster Autoscaler',
    chapter: 8,
    category: 'Scaling & Updates',
    metaphor: 'Building management adding or removing floors based on tenant needs',
    shortDescription: 'Automatically add or remove nodes from the cluster based on demand',
    fullDescription: `Cluster Autoscaler automatically adjusts the size of your Kubernetes cluster by adding or removing nodes based on pod resource requirements and node utilization.

**Scale Up:** When pods cannot be scheduled due to insufficient resources (pending state), Cluster Autoscaler provisions new nodes. It simulates scheduling to determine the optimal node type and size, then requests the cloud provider to add nodes.

**Scale Down:** Cluster Autoscaler removes underutilized nodes when all pods can be rescheduled elsewhere. A node is considered for removal if its utilization is below a threshold (default 50%) for a period of time (default 10 minutes).

**Cloud Provider Integration:** Cluster Autoscaler works with cloud providers (AWS, GCP, Azure) to manage node groups or instance groups. It respects minimum and maximum node counts you configure in your cloud infrastructure.

**Protection Rules:** Certain pods prevent node scale-down - local storage pods, system pods without proper PodDisruptionBudget, and pods with the annotation cluster-autoscaler.kubernetes.io/safe-to-evict: false. Configure these carefully to balance protection and efficiency.

**Best Practices:** Set appropriate resource requests on pods - they drive scaling decisions. Use PodDisruptionBudgets to prevent simultaneous disruption. Monitor scaling events and adjust thresholds. Consider node affinity for workload placement.`,
    visualDescription: 'Pods remain pending due to lack of node capacity. Cluster Autoscaler adds a new node, and pending pods get scheduled. Later, an underutilized node is removed.',
    yamlExample: `# Cloud provider autoscaling group config
# (AWS Auto Scaling Group example)
apiVersion: v1
kind: ConfigMap
metadata:
  name: cluster-autoscaler-config
  namespace: kube-system
data:
  nodes: |
    - name: worker-pool
      minSize: 2
      maxSize: 10
      instanceType: t3.medium
---
# Deployment with resource requests
apiVersion: apps/v1
kind: Deployment
metadata:
  name: web-app
spec:
  replicas: 20
  template:
    spec:
      containers:
      - name: nginx
        resources:
          requests:
            cpu: 500m  # Drives node scaling`,
    relatedConcepts: ['hpa', 'resource-requests-limits', 'node-affinity'],
    prerequisites: ['node', 'pod', 'resource-requests-limits'],
    difficulty: 'advanced',
    icon: '🏗️',
    color: '#06B6D4',
    animationType: 'simulation',
    sandboxActions: ['Add workload', 'Remove workload', 'Reset'],
  },
  {
    id: 'resource-requests-limits',
    name: 'Resource Requests & Limits',
    chapter: 8,
    category: 'Scaling & Updates',
    metaphor: 'Guaranteed reservation and maximum capacity at a restaurant',
    shortDescription: 'Define minimum guaranteed and maximum allowed CPU/memory for containers',
    fullDescription: `Resource requests and limits control how much CPU and memory each container can use. Requests are guarantees, limits are maximum caps.

**Requests:** The amount of resources guaranteed to be available. The scheduler uses requests to decide which node can run a pod. If a node does not have enough unreserved resources to satisfy a pod's requests, the pod stays pending.

**Limits:** The maximum amount of resources a container can use. If a container exceeds its memory limit, it gets killed (OOMKilled). If it exceeds CPU limit, it gets throttled (slowed down but not killed).

**CPU Measurement:** CPU is measured in cores - 1000m (millicores) equals 1 CPU core. A request of 500m means half a core. CPU is compressible - throttling is acceptable.

**Memory Measurement:** Memory is measured in bytes (Ki, Mi, Gi). Memory is incompressible - if a container needs more, it cannot be throttled, only killed. Always set memory limits to prevent node exhaustion.

**Best Practices:** Start with monitoring to understand actual usage. Set requests based on typical usage, limits based on peak usage. For production, request should be close to limit for predictable performance. Avoid setting limits too low (causes throttling/OOM) or too high (wastes resources).`,
    visualDescription: 'Container with two gauges - green request bar (guaranteed) and red limit bar (maximum). Shows CPU throttling when approaching limit, and OOM kill when memory exceeds limit.',
    yamlExample: `apiVersion: v1
kind: Pod
metadata:
  name: resource-demo
spec:
  containers:
  - name: app
    image: nginx
    resources:
      requests:
        memory: "128Mi"  # Guaranteed minimum
        cpu: "250m"      # 0.25 CPU cores
      limits:
        memory: "256Mi"  # Maximum allowed
        cpu: "500m"      # 0.5 CPU cores`,
    relatedConcepts: ['qos-classes', 'hpa', 'vpa', 'liveness-readiness-probes'],
    prerequisites: ['pod', 'container'],
    difficulty: 'beginner',
    icon: '📏',
    color: '#06B6D4',
    animationType: 'interactive',
    sandboxActions: ['Increase CPU load', 'Increase memory', 'Reset'],
  },
  {
    id: 'qos-classes',
    name: 'QoS Classes',
    chapter: 8,
    category: 'Scaling & Updates',
    metaphor: 'Airline seating classes - first class, business, economy',
    shortDescription: 'Quality of Service classes determine pod eviction priority',
    fullDescription: `Kubernetes assigns every pod a Quality of Service (QoS) class based on resource requests and limits. QoS classes determine which pods get evicted first under resource pressure.

**Guaranteed:** The highest priority class. Every container must have equal CPU and memory requests and limits. These pods get the resources they requested and are last to be evicted. Use for critical production workloads.

**Burstable:** Middle priority class. At least one container has a CPU or memory request or limit, but not all containers have request equal to limit. These pods get their requested resources and can use more if available. Evicted after BestEffort pods.

**BestEffort:** Lowest priority class. No containers have any CPU or memory requests or limits. These pods use whatever resources are available and are first to be evicted under pressure. Use only for non-critical batch jobs.

**Eviction Order:** Under node resource pressure, Kubernetes evicts BestEffort pods first, then Burstable pods exceeding their requests, finally Guaranteed pods (only if system processes need resources).

**Best Practices:** Use Guaranteed for production services requiring predictable performance. Use Burstable for services that can tolerate variable performance. Use BestEffort only for truly optional workloads. Monitor eviction events to tune resource allocation.`,
    visualDescription: 'Three containers side by side representing each QoS class. Under resource pressure, shows eviction order: BestEffort evicted first, then Burstable, and Guaranteed last.',
    yamlExample: `# Guaranteed QoS
apiVersion: v1
kind: Pod
metadata:
  name: guaranteed-pod
spec:
  containers:
  - name: app
    resources:
      requests:
        memory: "256Mi"
        cpu: "500m"
      limits:
        memory: "256Mi"  # Equal to request
        cpu: "500m"      # Equal to request
---
# Burstable QoS
apiVersion: v1
kind: Pod
metadata:
  name: burstable-pod
spec:
  containers:
  - name: app
    resources:
      requests:
        memory: "128Mi"
        cpu: "250m"
      limits:
        memory: "256Mi"  # Higher than request
        cpu: "500m"
---
# BestEffort QoS
apiVersion: v1
kind: Pod
metadata:
  name: besteffort-pod
spec:
  containers:
  - name: app
    # No resources specified
    image: nginx`,
    relatedConcepts: ['resource-requests-limits', 'pod-priority-preemption'],
    prerequisites: ['resource-requests-limits', 'pod'],
    difficulty: 'intermediate',
    icon: '🏆',
    color: '#06B6D4',
    animationType: 'simulation',
    sandboxActions: ['Simulate pressure', 'Reset'],
  },
  {
    id: 'rolling-update',
    name: 'Rolling Update',
    chapter: 8,
    category: 'Scaling & Updates',
    metaphor: 'Replacing airplane parts while flying',
    shortDescription: 'Update pods gradually without downtime',
    fullDescription: `Rolling updates allow you to update pod templates in a Deployment without downtime by gradually replacing old pods with new ones.

**How It Works:** Kubernetes creates new pods with the updated template, waits for them to be ready, then terminates old pods. This process continues until all pods are updated. The update is controlled by maxSurge and maxUnavailable parameters.

**MaxSurge:** The maximum number of pods that can be created above the desired replica count during an update. A value of 1 means at most 1 extra pod. Higher values speed up updates but use more resources temporarily.

**MaxUnavailable:** The maximum number of pods that can be unavailable during an update. A value of 0 ensures no downtime (at least desired count always running). A value of 1 allows faster updates with brief capacity reduction.

**Readiness Probes:** Critical for rolling updates. Kubernetes waits for new pods to pass readiness checks before terminating old pods. Without readiness probes, users may hit broken pods during updates.

**Update Strategy:** The default strategy is RollingUpdate. You can also use Recreate (terminate all old pods then create new ones - causes downtime). Configure minReadySeconds to add a delay before considering a pod ready.

**Best Practices:** Always use readiness probes. Test updates in staging first. Set appropriate maxSurge and maxUnavailable for your availability requirements. Monitor update progress and be prepared to rollback if issues occur.`,
    visualDescription: 'Four blue v1 pods. One by one, a green v2 pod appears, becomes ready, then a blue pod disappears. Shows maxSurge/maxUnavailable in action with a progress bar.',
    yamlExample: `apiVersion: apps/v1
kind: Deployment
metadata:
  name: web-app
spec:
  replicas: 4
  strategy:
    type: RollingUpdate
    rollingUpdate:
      maxSurge: 1        # At most 5 pods during update
      maxUnavailable: 0  # Always 4+ pods available
  template:
    metadata:
      labels:
        app: web
        version: v2  # Updated version
    spec:
      containers:
      - name: nginx
        image: nginx:1.22  # New version
        readinessProbe:
          httpGet:
            path: /health
            port: 80
          initialDelaySeconds: 5
          periodSeconds: 5`,
    relatedConcepts: ['rollback', 'deployment', 'replicaset', 'liveness-readiness-probes'],
    prerequisites: ['deployment', 'replicaset', 'pod'],
    difficulty: 'intermediate',
    icon: '🔄',
    color: '#06B6D4',
    animationType: 'simulation',
    sandboxActions: ['Start update', 'Pause', 'Resume', 'Reset'],
  },
  {
    id: 'rollback',
    name: 'Rollback',
    chapter: 8,
    category: 'Scaling & Updates',
    metaphor: 'Undo button for software deployments',
    shortDescription: 'Revert to a previous deployment version',
    fullDescription: `Rollback allows you to revert a Deployment to a previous revision when an update causes issues. Kubernetes maintains a history of ReplicaSets for this purpose.

**Revision History:** Each time you update a Deployment, Kubernetes creates a new ReplicaSet and keeps the old ones. The revisionHistoryLimit setting (default 10) controls how many old ReplicaSets to retain.

**Rollback Process:** When you rollback, Kubernetes performs a rolling update to the previous ReplicaSet's pod template. This uses the same rolling update mechanism, ensuring no downtime during rollback.

**Rollback Commands:** Use kubectl rollout undo to rollback to the previous revision, or kubectl rollout undo --to-revision=N to rollback to a specific revision. Check revision history with kubectl rollout history.

**Automatic Rollback:** Kubernetes does not automatically rollback failed updates. You must monitor deployments and manually trigger rollbacks. Consider using progressive delivery tools for automatic rollback based on metrics.

**Best Practices:** Set appropriate revisionHistoryLimit - higher values provide more rollback options but use more resources. Add change-cause annotations to track what each revision contains. Test rollback procedures in staging. Monitor applications after rollback to ensure issues are resolved.

**Prevention:** Use proper testing, staging environments, and progressive delivery (canary/blue-green) to catch issues before they reach production. Rollback is a safety net, not a primary strategy.`,
    visualDescription: 'Revision history list showing v1, v2, v3. An undo button triggers rollback from v3 to v2, showing the rolling update process in reverse with revision numbers.',
    yamlExample: `# View rollout history
# kubectl rollout history deployment/web-app

# Rollback to previous version
# kubectl rollout undo deployment/web-app

# Rollback to specific revision
# kubectl rollout undo deployment/web-app --to-revision=2

# Deployment with revision history
apiVersion: apps/v1
kind: Deployment
metadata:
  name: web-app
  annotations:
    kubernetes.io/change-cause: "Update to version 2.0"
spec:
  replicas: 4
  revisionHistoryLimit: 10  # Keep 10 old ReplicaSets
  template:
    metadata:
      labels:
        app: web
        version: v2
    spec:
      containers:
      - name: nginx
        image: nginx:1.22`,
    relatedConcepts: ['rolling-update', 'deployment', 'replicaset'],
    prerequisites: ['deployment', 'rolling-update'],
    difficulty: 'intermediate',
    icon: '⏪',
    color: '#06B6D4',
    animationType: 'interactive',
    sandboxActions: ['Deploy v2', 'Deploy v3', 'Rollback', 'Reset'],
  },
  {
    id: 'canary-deployment',
    name: 'Canary Deployment',
    chapter: 8,
    category: 'Scaling & Updates',
    metaphor: 'Canary in a coal mine - test with a small group first',
    shortDescription: 'Gradually roll out updates by routing small traffic percentage to new version',
    fullDescription: `Canary deployment releases new versions to a small subset of users before rolling out to everyone. This allows you to test in production with minimal risk.

**How It Works:** You deploy the new version alongside the old version, then gradually shift traffic from old to new. If the new version has issues, you can quickly route all traffic back to the old version.

**Traffic Splitting:** Use a Service Mesh (Istio, Linkerd) or Ingress controller for precise traffic percentage control. Without these, you can approximate by running different replica counts (e.g., 9 old pods + 1 canary pod = ~10% traffic).

**Monitoring:** Canary deployments require careful monitoring of error rates, latency, and business metrics. Compare canary metrics to baseline. Set up alerts for anomalies. Use automated tools to decide whether to promote or rollback.

**Progressive Rollout:** Start with a small percentage (5-10%), monitor for issues, then gradually increase (25%, 50%, 75%, 100%). Each step should have a monitoring period. This minimizes blast radius of issues.

**Rollback:** If issues are detected, immediately route all traffic back to the stable version. The canary pods can stay running for investigation or be terminated.

**Best Practices:** Define success criteria before deployment (error rate thresholds, latency targets). Automate monitoring and decision-making where possible. Use feature flags in combination with canary for fine-grained control. Document rollback procedures.`,
    visualDescription: 'Four v1 pods and one v2 canary pod. Traffic split shows 80% to v1, 20% to v2. Health monitoring gradual increases v2 traffic percentage.',
    yamlExample: `# Two deployments running simultaneously
apiVersion: apps/v1
kind: Deployment
metadata:
  name: web-app-stable
spec:
  replicas: 4
  selector:
    matchLabels:
      app: web
      version: v1
  template:
    metadata:
      labels:
        app: web
        version: v1
    spec:
      containers:
      - name: nginx
        image: nginx:1.21
---
apiVersion: apps/v1
kind: Deployment
metadata:
  name: web-app-canary
spec:
  replicas: 1  # 20% traffic (1 out of 5 total)
  selector:
    matchLabels:
      app: web
      version: v2
  template:
    metadata:
      labels:
        app: web
        version: v2
    spec:
      containers:
      - name: nginx
        image: nginx:1.22
---
# Service selects both versions
apiVersion: v1
kind: Service
metadata:
  name: web-app
spec:
  selector:
    app: web  # Matches both v1 and v2
  ports:
  - port: 80`,
    relatedConcepts: ['blue-green-deployment', 'rolling-update', 'service-mesh'],
    prerequisites: ['deployment', 'service', 'rolling-update'],
    difficulty: 'advanced',
    icon: '🐤',
    color: '#06B6D4',
    animationType: 'simulation',
    sandboxActions: ['Deploy canary', 'Increase traffic', 'Rollback', 'Promote', 'Reset'],
  },
  {
    id: 'blue-green-deployment',
    name: 'Blue-Green Deployment',
    chapter: 8,
    category: 'Scaling & Updates',
    metaphor: 'Two stages - perform on one while other is live, then swap',
    shortDescription: 'Switch traffic instantly between two identical environments',
    fullDescription: `Blue-green deployment maintains two identical production environments - only one serves live traffic at a time. You deploy to the inactive environment, test it, then switch traffic instantly.

**How It Works:** Blue is the current production environment serving traffic. Green is the new version running in parallel but not receiving traffic. After testing green, you update the Service selector to point to green. Blue becomes the standby environment.

**Instant Cutover:** Unlike rolling updates or canary, blue-green switches all traffic at once. This is useful when gradual rollout is not possible (database schema changes, breaking API changes) or when you want to validate the entire new environment first.

**Testing Window:** Since green runs before receiving traffic, you can thoroughly test it in a production-identical environment. Run smoke tests, integration tests, and manual checks without affecting users.

**Rollback:** If issues occur after switching, immediately update the Service selector back to blue. Rollback is instant - just another selector change. This makes blue-green very safe for risky deployments.

**Resource Cost:** Blue-green requires double the resources temporarily - both environments run simultaneously. Once green is stable and you are confident, you can terminate blue to free resources (but consider keeping it for quick rollback).

**Best Practices:** Use separate databases or database versioning strategies. Automate the Service selector switch. Test the rollback procedure. Keep blue environment for at least a few hours after switching. Consider using Ingress for more sophisticated traffic management.`,
    visualDescription: 'Two complete environments side by side - Blue (v1) serving traffic and Green (v2) idle. Traffic switch button flips all traffic to Green instantly. Shows Service selector change.',
    yamlExample: `# Blue deployment (current production)
apiVersion: apps/v1
kind: Deployment
metadata:
  name: web-app-blue
spec:
  replicas: 4
  selector:
    matchLabels:
      app: web
      environment: blue
  template:
    metadata:
      labels:
        app: web
        environment: blue
        version: v1
    spec:
      containers:
      - name: nginx
        image: nginx:1.21
---
# Green deployment (new version)
apiVersion: apps/v1
kind: Deployment
metadata:
  name: web-app-green
spec:
  replicas: 4
  selector:
    matchLabels:
      app: web
      environment: green
  template:
    metadata:
      labels:
        app: web
        environment: green
        version: v2
    spec:
      containers:
      - name: nginx
        image: nginx:1.22
---
# Service - change selector to switch traffic
apiVersion: v1
kind: Service
metadata:
  name: web-app
spec:
  selector:
    app: web
    environment: blue  # Change to "green" to switch
  ports:
  - port: 80`,
    relatedConcepts: ['canary-deployment', 'rolling-update', 'service'],
    prerequisites: ['deployment', 'service', 'labels-selectors'],
    difficulty: 'advanced',
    icon: '🔵',
    color: '#06B6D4',
    animationType: 'interactive',
    sandboxActions: ['Switch to Green', 'Switch to Blue', 'Reset'],
  },
];
