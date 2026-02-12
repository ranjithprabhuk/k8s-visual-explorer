import type { Concept } from '@/types/concept';

export const ch12Concepts: Concept[] = [
  {
    id: 'helm',
    name: 'Helm',
    shortDescription: 'Blueprint package manager',
    fullDescription: `**Helm** is the package manager for Kubernetes, often called the "apt/yum/homebrew for Kubernetes." It manages applications as **charts**, which are collections of pre-configured Kubernetes resources bundled together.

A **Helm chart** contains templates, default values, and metadata that define how an application should be deployed. You can customize deployments by providing your own values file, allowing the same chart to be used across different environments. Helm tracks **releases**, making it easy to upgrade, rollback, or uninstall applications as atomic operations.

**Helm 3** removed the server-side Tiller component, making it more secure and simpler to use. Charts can be stored in repositories (public or private) and shared across teams. Helm handles dependency management, allowing charts to depend on other charts (like a web app chart depending on a database chart).

Popular use cases include deploying complex applications (monitoring stacks, databases, CI/CD tools) with a single command, managing configuration across environments (dev/staging/prod), and maintaining version history of deployments for easy rollbacks.`,
    yamlExample: `# Install a chart
helm install my-redis bitnami/redis \\
  --set auth.password=secret \\
  --namespace production

# values.yaml
replicaCount: 3
image:
  repository: nginx
  tag: "1.21"
service:
  type: LoadBalancer
  port: 80

# Upgrade release
helm upgrade my-release ./my-chart --values values.yaml

# Rollback to previous version
helm rollback my-release 1`,
    metaphor: 'Blueprint Package',
    visualDescription: 'A packaged blueprint box opens to reveal configuration templates and default values. These combine to generate multiple Kubernetes resource manifests that deploy into the cluster as a single unit.',
    icon: '⛑️',
    chapter: 12,
    category: 'Ecosystem & Tools',
    difficulty: 'intermediate',
    color: '#14B8A6',
    relatedConcepts: ['kustomize', 'deployments', 'configmaps', 'secrets'],
    prerequisites: ['deployments', 'services', 'configmaps'],
    animationType: 'sequence',
  },
  {
    id: 'kustomize',
    name: 'Kustomize',
    shortDescription: 'Base + overlay configuration',
    fullDescription: `**Kustomize** is a template-free configuration management tool built into kubectl. It follows a **base + overlay** pattern where you define a common base configuration, then create environment-specific overlays that patch or modify the base without changing it.

Unlike template-based tools, Kustomize works with **plain YAML manifests**. You create a kustomization.yaml file that declares transformations: namePrefix, labels, replicas, images, ConfigMaps, and strategic merge patches. This approach keeps your base configuration clean and readable while allowing customization.

**Overlays** are stacked on top of bases to create environment-specific configurations. For example, a dev overlay might reduce replicas, a staging overlay might add debugging flags, and a production overlay might enable autoscaling and resource limits. All overlays share the same base, promoting consistency.

Kustomize is **declarative and version-controllable**. All transformations are defined in kustomization.yaml files stored alongside your manifests. Since kubectl has built-in support (kubectl apply -k), there's no extra tooling needed. It's excellent for teams that prefer pure YAML over templating languages.`,
    yamlExample: `# base/kustomization.yaml
resources:
  - deployment.yaml
  - service.yaml
commonLabels:
  app: myapp

# overlays/production/kustomization.yaml
bases:
  - ../../base
namePrefix: prod-
replicas:
  - name: myapp
    count: 5
patchesStrategicMerge:
  - resources.yaml

# Apply with kubectl
kubectl apply -k overlays/production/`,
    metaphor: 'Overlay System',
    visualDescription: 'A base blueprint sits at the center. Transparent overlay sheets labeled "dev," "staging," and "prod" stack on top, each adding or modifying specific sections. The final merged result appears as a complete configuration.',
    icon: '🎨',
    chapter: 12,
    category: 'Ecosystem & Tools',
    difficulty: 'intermediate',
    color: '#14B8A6',
    relatedConcepts: ['helm', 'configmaps', 'deployments', 'gitops'],
    prerequisites: ['deployments', 'configmaps', 'namespaces'],
    animationType: 'interactive',
  },
  {
    id: 'gitops',
    name: 'GitOps',
    shortDescription: 'Git as single source of truth',
    fullDescription: `**GitOps** is a paradigm where Git repositories serve as the **single source of truth** for infrastructure and application definitions. Every desired state change is made through Git commits, and automated agents ensure the cluster matches what's declared in Git.

The GitOps workflow is simple: developers commit changes to Git, a GitOps operator (like **ArgoCD** or **Flux**) detects the change, compares the desired state (in Git) with actual state (in cluster), and **reconciles** differences by applying changes. This creates an **audit trail**, rollback capability, and enforces review processes through pull requests.

**Drift detection** is a key feature. If someone manually changes the cluster (kubectl edit), the GitOps operator detects drift and can either alert or automatically revert to the Git-declared state. This ensures configuration consistency and prevents configuration drift over time.

Benefits include **disaster recovery** (entire cluster can be rebuilt from Git), collaboration (changes go through code review), security (no direct kubectl access needed), and compliance (complete audit trail of who changed what and when). It's particularly powerful for multi-environment deployments.`,
    yamlExample: `# Git repository structure
/
├── apps/
│   ├── frontend/
│   │   ├── deployment.yaml
│   │   └── service.yaml
│   └── backend/
│       ├── deployment.yaml
│       └── service.yaml
└── infrastructure/
    ├── namespaces.yaml
    └── rbac.yaml

# ArgoCD Application
apiVersion: argoproj.io/v1alpha1
kind: Application
metadata:
  name: myapp
spec:
  source:
    repoURL: https://github.com/myorg/k8s-config
    path: apps/frontend
    targetRevision: main
  destination:
    server: https://kubernetes.default.svc
    namespace: production
  syncPolicy:
    automated:
      prune: true
      selfHeal: true`,
    metaphor: 'Git Blueprint Vault',
    visualDescription: 'A Git repository acts as a secure vault containing all cluster blueprints. A monitoring agent watches for changes, detects differences between vault contents and the actual city, and automatically synchronizes them.',
    icon: '🔄',
    chapter: 12,
    category: 'Ecosystem & Tools',
    difficulty: 'intermediate',
    color: '#14B8A6',
    relatedConcepts: ['helm', 'kustomize', 'deployments', 'ci-cd'],
    prerequisites: ['deployments', 'services', 'configmaps'],
    animationType: 'simulation',
  },
  {
    id: 'service-mesh',
    name: 'Service Mesh',
    shortDescription: 'Underground tunnel network',
    fullDescription: `A **service mesh** is an infrastructure layer that handles service-to-service communication through **sidecar proxies** injected alongside each pod. Popular implementations include **Istio**, **Linkerd**, and **Consul**. The mesh provides observability, security, and traffic control without changing application code.

Each pod gets a sidecar proxy (typically **Envoy**) that intercepts all network traffic. These proxies form a **data plane** that handles actual request routing, while a **control plane** manages configuration and policy. This architecture enables advanced networking features: automatic retries, timeouts, circuit breaking, and load balancing.

**Security features** include automatic **mTLS** (mutual TLS) between services, ensuring encrypted communication without certificate management in your apps. The mesh can enforce authorization policies, rate limiting, and access control at the network level. Traffic is encrypted by default, and certificates are automatically rotated.

**Traffic management** capabilities allow canary deployments, A/B testing, and traffic splitting. You can route 10% of traffic to a new version while keeping 90% on stable, or route requests based on headers, paths, or user identity. The mesh provides detailed **telemetry** (latency, error rates, request volume) for every service interaction.`,
    yamlExample: `# Istio VirtualService - Traffic Splitting
apiVersion: networking.istio.io/v1beta1
kind: VirtualService
metadata:
  name: reviews
spec:
  hosts:
    - reviews
  http:
    - match:
        - headers:
            user:
              exact: "beta-tester"
      route:
        - destination:
            host: reviews
            subset: v2
    - route:
        - destination:
            host: reviews
            subset: v1
          weight: 90
        - destination:
            host: reviews
            subset: v2
          weight: 10

# DestinationRule - Circuit Breaking
apiVersion: networking.istio.io/v1beta1
kind: DestinationRule
metadata:
  name: reviews
spec:
  host: reviews
  trafficPolicy:
    connectionPool:
      tcp:
        maxConnections: 100
      http:
        http1MaxPendingRequests: 50
    outlierDetection:
      consecutiveErrors: 5
      interval: 30s
      baseEjectionTime: 30s`,
    metaphor: 'Underground Tunnel Network',
    visualDescription: 'Each building (pod) has a tunnel entrance with a security checkpoint (sidecar proxy). All communication flows through these encrypted tunnels, with traffic monitors showing request patterns, automatic rerouting around failures, and traffic splitting for testing.',
    icon: '🕸️',
    chapter: 12,
    category: 'Ecosystem & Tools',
    difficulty: 'advanced',
    color: '#14B8A6',
    relatedConcepts: ['services', 'ingress', 'network-policies', 'security'],
    prerequisites: ['services', 'pods', 'labels-selectors'],
    animationType: 'simulation',
  },
  {
    id: 'knative',
    name: 'Knative (Serverless)',
    shortDescription: 'Auto-materializing buildings',
    fullDescription: `**Knative** brings serverless capabilities to Kubernetes, allowing applications to **scale to zero** when idle and automatically scale up when traffic arrives. It abstracts away infrastructure concerns, letting developers focus on code while the platform handles scaling, networking, and versioning.

Knative has two main components: **Knative Serving** (for request-driven workloads) and **Knative Eventing** (for event-driven architectures). Serving manages automatic scaling based on request volume, traffic splitting between versions, and zero-downtime deployments. When no requests arrive for a period, pods scale to zero, consuming no resources.

**Cold starts** occur when a scaled-to-zero service receives a request. Knative must start a pod before processing the request, adding latency. However, this trade-off can save significant costs for infrequently used services. Knative caches recent scaling decisions to minimize cold start frequency for bursty traffic patterns.

**Revisions** are immutable snapshots of your service configuration. Each deployment creates a new revision. You can split traffic between revisions for blue-green deployments or canary releases. Knative handles routing, gradual rollouts, and rollbacks. It's ideal for event handlers, APIs with variable traffic, and development environments.`,
    yamlExample: `# Knative Service
apiVersion: serving.knative.dev/v1
kind: Service
metadata:
  name: hello-world
spec:
  template:
    metadata:
      annotations:
        autoscaling.knative.dev/target: "10"
        autoscaling.knative.dev/minScale: "0"
        autoscaling.knative.dev/maxScale: "100"
    spec:
      containers:
        - image: gcr.io/knative-samples/hello:latest
          env:
            - name: TARGET
              value: "World"

# Traffic splitting between revisions
apiVersion: serving.knative.dev/v1
kind: Service
metadata:
  name: hello-world
spec:
  traffic:
    - revisionName: hello-world-00001
      percent: 90
    - revisionName: hello-world-00002
      percent: 10
    - tag: latest
      latestRevision: true
      percent: 0`,
    metaphor: 'Auto-Materializing Buildings',
    visualDescription: 'Ghostly building outlines represent scaled-to-zero services. When a visitor (request) arrives, the building materializes rapidly, processes the visitor, then gradually fades back to ghostly form if no more visitors come.',
    icon: '⚡',
    chapter: 12,
    category: 'Ecosystem & Tools',
    difficulty: 'advanced',
    color: '#14B8A6',
    relatedConcepts: ['hpa', 'services', 'deployments', 'ingress'],
    prerequisites: ['deployments', 'services', 'hpa'],
    animationType: 'simulation',
  },
  {
    id: 'velero',
    name: 'Velero (Backup)',
    shortDescription: 'City photographer/backup system',
    fullDescription: `**Velero** is a backup and disaster recovery tool for Kubernetes clusters. It takes **snapshots** of cluster resources and persistent volumes, storing them in object storage (S3, GCS, Azure Blob). In case of disaster, cluster migration, or accidental deletion, Velero can restore your entire cluster or specific namespaces.

Velero backs up Kubernetes resources as **JSON manifests** and persistent volume data as **volume snapshots** or file copies. Backups can be **scheduled** (daily, weekly) or triggered on-demand. You can exclude specific resources, backup by namespace or label selector, and set retention policies to automatically delete old backups.

**Restore scenarios** include complete cluster rebuild after infrastructure failure, migrating workloads between clusters, recovering from accidental deletions (kubectl delete), and creating pre-production environments from production snapshots. Velero can restore to the same cluster or a different cluster, making it useful for cluster upgrades and migrations.

**Hooks** allow running commands before/after backup or restore operations. For example, you might flush database buffers before backup or run consistency checks after restore. Velero integrates with cloud provider snapshot APIs for efficient volume backups and supports custom plugin architectures for extended functionality.`,
    yamlExample: `# Install Velero with AWS S3
velero install \\
  --provider aws \\
  --bucket velero-backups \\
  --backup-location-config region=us-west-2 \\
  --snapshot-location-config region=us-west-2 \\
  --secret-file ./credentials-velero

# Create backup
apiVersion: velero.io/v1
kind: Backup
metadata:
  name: daily-backup
spec:
  includedNamespaces:
    - production
    - staging
  excludedResources:
    - secrets
  storageLocation: default
  ttl: 720h0m0s

# Schedule automated backups
apiVersion: velero.io/v1
kind: Schedule
metadata:
  name: daily-schedule
spec:
  schedule: "0 2 * * *"  # 2 AM daily
  template:
    includedNamespaces:
      - '*'
    storageLocation: default

# Restore from backup
velero restore create --from-backup daily-backup-20240115`,
    metaphor: 'City Photographer',
    visualDescription: 'A photographer captures snapshots of the entire city at regular intervals, storing photos in a secure archive. During a disaster, the photos serve as blueprints to rebuild the city exactly as it was at the snapshot time.',
    icon: '📸',
    chapter: 12,
    category: 'Ecosystem & Tools',
    difficulty: 'intermediate',
    color: '#14B8A6',
    relatedConcepts: ['persistent-volumes', 'statefulsets', 'disaster-recovery'],
    prerequisites: ['persistent-volumes', 'namespaces', 'storage-classes'],
    animationType: 'sequence',
  },
  {
    id: 'cost-management',
    name: 'Cost Management',
    shortDescription: 'Budget dashboard',
    fullDescription: `**Cost management** in Kubernetes involves tracking, analyzing, and optimizing cloud spending across cluster resources. Tools like **OpenCost**, **Kubecost**, and cloud provider billing dashboards break down costs by namespace, service, label, or team, providing visibility into where money is spent.

**Resource requests and limits** directly impact costs. Over-provisioning (setting high requests that go unused) wastes money on idle capacity. Under-provisioning causes performance issues and autoscaler thrashing. Cost tools show **actual utilization** versus requested resources, identifying optimization opportunities like right-sizing pods or using spot instances.

**Showback and chargeback** models allocate costs to teams or projects. Showback provides visibility without billing; chargeback actually charges teams for their usage. This encourages cost-conscious development: teams may use cheaper storage classes, optimize container images, or implement autoscaling more aggressively when costs are visible.

**Cost optimization strategies** include using **spot/preemptible instances** for fault-tolerant workloads (up to 70% cheaper), **rightsizing** pods based on actual usage patterns, **cluster autoscaling** to avoid idle nodes, **storage lifecycle policies** to delete unused volumes, and **reserved capacity** for predictable baseline workloads. Multi-year commitments can save 30-50% versus on-demand pricing.`,
    yamlExample: `# ResourceQuota - Budget enforcement
apiVersion: v1
kind: ResourceQuota
metadata:
  name: team-quota
  namespace: team-alpha
spec:
  hard:
    requests.cpu: "100"
    requests.memory: 200Gi
    limits.cpu: "200"
    limits.memory: 400Gi
    persistentvolumeclaims: "50"

# LimitRange - Default resource constraints
apiVersion: v1
kind: LimitRange
metadata:
  name: resource-defaults
  namespace: production
spec:
  limits:
    - default:
        cpu: "500m"
        memory: "512Mi"
      defaultRequest:
        cpu: "100m"
        memory: "128Mi"
      type: Container

# OpenCost allocation query
# View cost by namespace
kubectl cost namespace --window 7d

# View cost by label
kubectl cost label app=frontend --window 30d`,
    metaphor: 'Budget Dashboard',
    visualDescription: 'A dashboard displays resource usage mapped to costs in real-time. Each building shows its electricity bill, water usage, and maintenance costs. Color-coded alerts highlight wasteful buildings, and recommendations suggest right-sizing or consolidation.',
    icon: '💰',
    chapter: 12,
    category: 'Ecosystem & Tools',
    difficulty: 'intermediate',
    color: '#14B8A6',
    relatedConcepts: ['resource-quotas', 'limit-ranges', 'hpa', 'cluster-autoscaler'],
    prerequisites: ['resource-quotas', 'limit-ranges', 'namespaces'],
    animationType: 'interactive',
  },
];
