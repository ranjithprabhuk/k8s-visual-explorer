import type { Concept } from '@/types/concept';

export const ch7Concepts: Concept[] = [
  {
    id: 'configmap',
    name: 'ConfigMap',
    chapter: 7,
    category: 'Configuration & Security',
    metaphor: 'Public Bulletin Board',
    shortDescription: 'Store non-sensitive configuration data as key-value pairs that pods can read.',
    fullDescription: `A **ConfigMap** is like a public bulletin board in Harbor City where anyone can post and read notices. It stores **non-sensitive configuration data** as key-value pairs that your applications can consume without rebuilding container images.

**Why ConfigMaps Matter:** They decouple configuration from application code, allowing you to change settings without redeploying. You can store anything from simple flags to entire config files. Pods read ConfigMaps through **environment variables** or **mounted volumes**.

**Real-World Usage:** Store database URLs, feature flags, application settings, or config files like nginx.conf. Update the ConfigMap and restart pods to pick up changes. For sensitive data like passwords, use Secrets instead.

**Best Practices:** Keep ConfigMaps small and focused. Use descriptive keys. Remember that ConfigMap data is **not encrypted** at rest. Combine with environment-specific overlays using tools like Kustomize for managing configurations across dev/staging/prod.`,
    visualDescription: 'A public bulletin board with posted notices. Pods walk up and read specific notices they need. When notices are updated, pods can refresh their view.',
    yamlExample: `apiVersion: v1
kind: ConfigMap
metadata:
  name: app-config
  namespace: default
data:
  database_url: "postgres://db.example.com:5432"
  max_connections: "100"
  feature_flags: |
    enableBeta=true
    enableAnalytics=false
---
apiVersion: v1
kind: Pod
metadata:
  name: app-pod
spec:
  containers:
  - name: app
    image: myapp:1.0
    env:
    - name: DATABASE_URL
      valueFrom:
        configMapKeyRef:
          name: app-config
          key: database_url
    volumeMounts:
    - name: config
      mountPath: /etc/config
  volumes:
  - name: config
    configMap:
      name: app-config`,
    relatedConcepts: ['secret', 'pod', 'volume'],
    prerequisites: ['pod'],
    difficulty: 'beginner',
    icon: '📌',
    color: '#EF4444',
    animationType: 'interactive',
    sandboxActions: ['Create ConfigMap', 'Mount as Env', 'Mount as Volume', 'Update Config'],
  },
  {
    id: 'secret',
    name: 'Secret',
    chapter: 7,
    category: 'Configuration & Security',
    metaphor: 'Locked Safe',
    shortDescription: 'Store sensitive information like passwords and tokens with base64 encoding.',
    fullDescription: `A **Secret** is like a locked safe in Harbor City where sensitive documents are stored. Only authorized pods with the right key can access the contents. Secrets store **passwords, tokens, SSH keys**, and other sensitive data that should never be in plain text.

**Security Features:** Secrets are **base64 encoded** (not encrypted by default, but obscured). They can be encrypted at rest using encryption providers. Kubernetes transmits Secrets securely to nodes only when a pod needs them, and they're stored in tmpfs (RAM) on nodes, never written to disk.

**Types of Secrets:** Generic secrets (arbitrary key-value pairs), Docker registry credentials, TLS certificates, and service account tokens. Each type has specific use cases and automatic handling by Kubernetes.

**Critical Understanding:** Base64 is **encoding, not encryption**. Anyone with cluster access can decode Secrets. Use RBAC to restrict access, enable encryption at rest, and consider external secret management solutions like HashiCorp Vault or AWS Secrets Manager for production environments.`,
    visualDescription: 'A locked safe with base64-encoded documents inside. Authorized pods receive a key, unlock the safe, and decode the contents. Guards ensure only authorized access.',
    yamlExample: `apiVersion: v1
kind: Secret
metadata:
  name: db-credentials
  namespace: default
type: Opaque
data:
  username: YWRtaW4=  # base64 encoded "admin"
  password: cGFzc3dvcmQxMjM=  # base64 encoded "password123"
---
apiVersion: v1
kind: Pod
metadata:
  name: db-client
spec:
  containers:
  - name: client
    image: postgres-client:latest
    env:
    - name: DB_USERNAME
      valueFrom:
        secretKeyRef:
          name: db-credentials
          key: username
    - name: DB_PASSWORD
      valueFrom:
        secretKeyRef:
          name: db-credentials
          key: password`,
    relatedConcepts: ['configmap', 'pod', 'service-account', 'rbac'],
    prerequisites: ['configmap', 'pod'],
    difficulty: 'beginner',
    icon: '🔒',
    color: '#EF4444',
    animationType: 'interactive',
    sandboxActions: ['Create Secret', 'Decode Base64', 'Mount as Env', 'Test Access'],
  },
  {
    id: 'rbac',
    name: 'RBAC',
    chapter: 7,
    category: 'Configuration & Security',
    metaphor: 'Badge System',
    shortDescription: 'Role-Based Access Control using Roles and RoleBindings to grant permissions.',
    fullDescription: `**RBAC (Role-Based Access Control)** is Harbor City's badge system. Just like security badges grant access to different areas, RBAC defines **who can do what** in your cluster. It uses **Roles** (permission sets) and **RoleBindings** (assigning roles to users/service accounts).

**Core Components:** A **Role** defines permissions (verbs like get, list, create) on resources (pods, services, secrets). A **RoleBinding** connects a Role to subjects (users, groups, or service accounts). **ClusterRole** and **ClusterRoleBinding** work cluster-wide instead of namespace-scoped.

**Common Patterns:** Create a "reader" role with get/list permissions for developers. Create a "deployer" role with create/update/delete for CI/CD systems. Use service accounts for applications, not user credentials. Follow **least privilege principle** - grant only necessary permissions.

**Security Impact:** Properly configured RBAC is your first line of defense. It prevents unauthorized access, limits blast radius of compromised credentials, and enables audit trails. Review bindings regularly, remove stale access, and use tools like kubectl auth can-i to test permissions.`,
    visualDescription: 'A badge checkpoint system. Users arrive and receive badges (RoleBindings) connected to permission sets (Roles). Guards check badges before allowing access to resources.',
    yamlExample: `apiVersion: rbac.authorization.k8s.io/v1
kind: Role
metadata:
  name: pod-reader
  namespace: default
rules:
- apiGroups: [""]
  resources: ["pods"]
  verbs: ["get", "list", "watch"]
---
apiVersion: rbac.authorization.k8s.io/v1
kind: RoleBinding
metadata:
  name: read-pods
  namespace: default
subjects:
- kind: ServiceAccount
  name: my-app
  namespace: default
roleRef:
  kind: Role
  name: pod-reader
  apiGroup: rbac.authorization.k8s.io`,
    relatedConcepts: ['service-account', 'pod-security-standards', 'admission-controller'],
    prerequisites: ['pod', 'namespace'],
    difficulty: 'intermediate',
    icon: '🎫',
    color: '#EF4444',
    animationType: 'interactive',
    sandboxActions: ['Create Role', 'Create Binding', 'Test Access', 'View Permissions'],
  },
  {
    id: 'service-account',
    name: 'ServiceAccount',
    chapter: 7,
    category: 'Configuration & Security',
    metaphor: 'Robot ID Badge',
    shortDescription: 'Identity for pods to authenticate with the Kubernetes API server.',
    fullDescription: `A **ServiceAccount** is like an ID badge for robot workers in Harbor City. Every pod gets an identity (default or custom) that it uses to **authenticate with the Kubernetes API**. This allows applications running in pods to interact with the cluster.

**Automatic Provisioning:** Every namespace has a "default" ServiceAccount automatically assigned to pods. Kubernetes mounts a token at /var/run/secrets/kubernetes.io/serviceaccount/ in each pod. This token authenticates API requests made by the application.

**Custom ServiceAccounts:** Create custom ServiceAccounts for specific applications with tailored RBAC permissions. For example, a monitoring app needs read access to nodes and pods, while a deployment tool needs create/update permissions. Separate ServiceAccounts enable **granular access control**.

**Security Considerations:** Disable automounting tokens for pods that don't need API access (set automountServiceAccountToken: false). Use RBAC to limit ServiceAccount permissions. Rotate tokens regularly. Consider using workload identity systems (like AWS IRSA or GCP Workload Identity) for cloud-provider authentication.`,
    visualDescription: 'Robot workers automatically receiving ID badges. Each badge has different access levels. Robots use badges to prove identity when accessing cluster resources.',
    yamlExample: `apiVersion: v1
kind: ServiceAccount
metadata:
  name: monitoring-sa
  namespace: default
---
apiVersion: rbac.authorization.k8s.io/v1
kind: ClusterRole
metadata:
  name: monitoring-reader
rules:
- apiGroups: [""]
  resources: ["nodes", "pods", "services"]
  verbs: ["get", "list", "watch"]
---
apiVersion: rbac.authorization.k8s.io/v1
kind: ClusterRoleBinding
metadata:
  name: monitoring-reader-binding
subjects:
- kind: ServiceAccount
  name: monitoring-sa
  namespace: default
roleRef:
  kind: ClusterRole
  name: monitoring-reader
  apiGroup: rbac.authorization.k8s.io
---
apiVersion: v1
kind: Pod
metadata:
  name: monitoring-pod
spec:
  serviceAccountName: monitoring-sa
  containers:
  - name: monitor
    image: monitoring:latest`,
    relatedConcepts: ['rbac', 'pod', 'secret'],
    prerequisites: ['pod', 'rbac'],
    difficulty: 'intermediate',
    icon: '🤖',
    color: '#EF4444',
    animationType: 'sequence',
    sandboxActions: ['Create ServiceAccount', 'Assign to Pod', 'View Token', 'Test API Access'],
  },
  {
    id: 'pod-security-standards',
    name: 'Pod Security Standards',
    chapter: 7,
    category: 'Configuration & Security',
    metaphor: 'Safety Zones',
    shortDescription: 'Three security tiers (Privileged, Baseline, Restricted) defining pod safety requirements.',
    fullDescription: `**Pod Security Standards** define three security tiers in Harbor City: construction zones (Privileged), standard work areas (Baseline), and clean rooms (Restricted). Each tier has progressively **stricter safety requirements** for pods.

**The Three Tiers:** **Privileged** allows everything - needed for system components like CNI plugins. **Baseline** prevents known privilege escalations while keeping friction low - good for most applications. **Restricted** enforces current pod hardening best practices - requires non-root users, drops all capabilities, and more.

**Enforcement Modes:** Standards can be enforced in three modes - **enforce** (reject violating pods), **audit** (log violations), and **warn** (show warnings). You can mix modes per namespace, like enforcing Baseline while auditing for Restricted compliance.

**Migration Strategy:** Start with audit mode to understand violations. Gradually tighten to Baseline enforce for most namespaces. Reserve Privileged for system namespaces (kube-system). Work toward Restricted for security-sensitive workloads. Use tools like Polaris to scan existing workloads.`,
    visualDescription: 'Three distinct zones with different safety requirements. Privileged zone has minimal restrictions, Baseline has standard protections, Restricted has maximum security controls. Pods must meet zone requirements to enter.',
    yamlExample: `apiVersion: v1
kind: Namespace
metadata:
  name: production
  labels:
    pod-security.kubernetes.io/enforce: baseline
    pod-security.kubernetes.io/audit: restricted
    pod-security.kubernetes.io/warn: restricted
---
# This pod meets Baseline but not Restricted
apiVersion: v1
kind: Pod
metadata:
  name: baseline-pod
  namespace: production
spec:
  containers:
  - name: app
    image: myapp:1.0
    securityContext:
      allowPrivilegeEscalation: false
      capabilities:
        drop: ["ALL"]
---
# This pod meets Restricted
apiVersion: v1
kind: Pod
metadata:
  name: restricted-pod
  namespace: production
spec:
  securityContext:
    runAsNonRoot: true
    seccompProfile:
      type: RuntimeDefault
  containers:
  - name: app
    image: myapp:1.0
    securityContext:
      allowPrivilegeEscalation: false
      capabilities:
        drop: ["ALL"]
      runAsNonRoot: true`,
    relatedConcepts: ['pod', 'admission-controller', 'rbac'],
    prerequisites: ['pod'],
    difficulty: 'intermediate',
    icon: '🛡️',
    color: '#EF4444',
    animationType: 'interactive',
    sandboxActions: ['Test Privileged', 'Test Baseline', 'Test Restricted', 'View Violations'],
  },
  {
    id: 'admission-controller',
    name: 'Admission Controllers',
    chapter: 7,
    category: 'Configuration & Security',
    metaphor: 'Customs Inspection',
    shortDescription: 'Pipeline of checks that validate or mutate API requests before persisting objects.',
    fullDescription: `**Admission Controllers** are like customs inspection lines in Harbor City's port. Every resource entering the cluster passes through a **pipeline of checks** that can **validate** (approve/reject) or **mutate** (modify) the request before it's stored.

**Built-in Controllers:** Kubernetes includes many built-in admission controllers like **NamespaceLifecycle** (prevents creating resources in terminating namespaces), **LimitRanger** (enforces limits), **ResourceQuota** (enforces quotas), and **PodSecurity** (enforces pod security standards). These are compiled into the API server.

**Webhooks (Dynamic Admission Control):** **Validating webhooks** receive requests and return allow/deny decisions. **Mutating webhooks** modify requests before validation (like adding sidecar containers or default values). Webhooks enable custom policies without modifying Kubernetes code.

**Real-World Examples:** Policy engines like OPA Gatekeeper, Kyverno, or Cosign image verification run as webhooks. They enforce company policies like "all images must be from trusted registries" or "all pods must have resource limits." Istio uses mutating webhooks to inject Envoy sidecars automatically.`,
    visualDescription: 'A customs inspection pipeline. Requests enter, pass through mutating inspectors (who stamp and modify documents), then through validating inspectors (who approve or reject). Approved requests enter the cluster.',
    yamlExample: `apiVersion: admissionregistration.k8s.io/v1
kind: ValidatingWebhookConfiguration
metadata:
  name: pod-policy-validator
webhooks:
- name: validate.pods.policy.example.com
  clientConfig:
    service:
      name: policy-webhook
      namespace: policy-system
      path: "/validate"
    caBundle: LS0tLS1... # base64 CA cert
  rules:
  - operations: ["CREATE", "UPDATE"]
    apiGroups: [""]
    apiVersions: ["v1"]
    resources: ["pods"]
  admissionReviewVersions: ["v1"]
  sideEffects: None
---
apiVersion: admissionregistration.k8s.io/v1
kind: MutatingWebhookConfiguration
metadata:
  name: pod-defaults-mutator
webhooks:
- name: mutate.pods.defaults.example.com
  clientConfig:
    service:
      name: defaults-webhook
      namespace: policy-system
      path: "/mutate"
    caBundle: LS0tLS1... # base64 CA cert
  rules:
  - operations: ["CREATE"]
    apiGroups: [""]
    apiVersions: ["v1"]
    resources: ["pods"]
  admissionReviewVersions: ["v1"]
  sideEffects: None`,
    relatedConcepts: ['pod-security-standards', 'resource-quota', 'limit-range'],
    prerequisites: ['pod', 'service'],
    difficulty: 'advanced',
    icon: '🛃',
    color: '#EF4444',
    animationType: 'sequence',
    sandboxActions: ['Send Request', 'Mutate', 'Validate', 'View Result'],
  },
  {
    id: 'resource-quota',
    name: 'ResourceQuota',
    chapter: 7,
    category: 'Configuration & Security',
    metaphor: 'District Budget',
    shortDescription: 'Set namespace-level limits on aggregate resource consumption and object counts.',
    fullDescription: `A **ResourceQuota** is like a district budget display in Harbor City showing how much of the allocated resources have been spent. It sets **hard limits** on the total resources (CPU, memory, storage) and object counts (pods, services, ConfigMaps) a namespace can consume.

**Why Quotas Matter:** In multi-tenant clusters, quotas prevent one team from monopolizing resources. They enforce fair sharing, prevent accidental resource exhaustion, and enable capacity planning. Without quotas, a single runaway deployment could starve other applications.

**Types of Quotas:** **Compute quotas** limit CPU and memory requests/limits. **Storage quotas** limit persistent volume claims. **Object count quotas** limit the number of pods, services, secrets, etc. You can set quotas on specific resource types or scope them to priority classes.

**Enforcement:** When a quota exists, pods **must specify resource requests** or have LimitRanges set defaults. Kubernetes tracks usage and rejects new resources that would exceed quotas. Use kubectl describe quota to see current usage and remaining capacity.`,
    visualDescription: 'A district budget dashboard showing allocated vs. used resources. As pods are created, bars fill up. When quota is reached, new pods are rejected until resources are freed.',
    yamlExample: `apiVersion: v1
kind: ResourceQuota
metadata:
  name: compute-quota
  namespace: team-alpha
spec:
  hard:
    requests.cpu: "10"
    requests.memory: 20Gi
    limits.cpu: "20"
    limits.memory: 40Gi
    pods: "50"
    services: "20"
    persistentvolumeclaims: "10"
---
apiVersion: v1
kind: ResourceQuota
metadata:
  name: object-quota
  namespace: team-alpha
spec:
  hard:
    configmaps: "20"
    secrets: "30"
    services.loadbalancers: "2"`,
    relatedConcepts: ['limit-range', 'namespace', 'pod'],
    prerequisites: ['namespace', 'pod'],
    difficulty: 'intermediate',
    icon: '💰',
    color: '#EF4444',
    animationType: 'interactive',
    sandboxActions: ['Create Quota', 'Deploy Pods', 'View Usage', 'Exceed Quota'],
  },
  {
    id: 'limit-range',
    name: 'LimitRange',
    chapter: 7,
    category: 'Configuration & Security',
    metaphor: 'Weight Station',
    shortDescription: 'Set default and min/max resource constraints for individual pods and containers.',
    fullDescription: `A **LimitRange** is like a weight station in Harbor City that checks individual containers as they enter. It enforces **minimum, maximum, and default** resource requests and limits for containers and pods, ensuring no single workload is too small or too large.

**Key Functions:** Sets **default requests/limits** for containers without them (essential when ResourceQuotas require requests). Enforces **minimum** resources (prevents tiny pods that waste overhead). Enforces **maximum** resources (prevents giant pods that hog nodes). Can also limit storage requests and pod-level totals.

**Relationship with ResourceQuota:** LimitRange works at the **individual object level** while ResourceQuota works at the **namespace aggregate level**. They're complementary - quotas prevent total namespace overconsumption, while LimitRanges prevent individual pods from being poorly configured.

**Best Practices:** Set defaults that match your typical workload size. Set maximums that leave room for node system resources (kubelet, OS). Use different LimitRanges for different namespace purposes (dev vs. prod, batch vs. services). Review and adjust based on actual usage patterns.`,
    visualDescription: 'A weight station with min/max scales. Containers arrive and are checked. Those without limits get defaults applied. Those exceeding maximums are rejected. Those meeting requirements pass through.',
    yamlExample: `apiVersion: v1
kind: LimitRange
metadata:
  name: resource-constraints
  namespace: default
spec:
  limits:
  # Container constraints
  - type: Container
    max:
      cpu: "2"
      memory: 4Gi
    min:
      cpu: 100m
      memory: 128Mi
    default:
      cpu: 500m
      memory: 512Mi
    defaultRequest:
      cpu: 200m
      memory: 256Mi
  # Pod constraints (aggregate of all containers)
  - type: Pod
    max:
      cpu: "4"
      memory: 8Gi
  # PersistentVolumeClaim constraints
  - type: PersistentVolumeClaim
    max:
      storage: 100Gi
    min:
      storage: 1Gi`,
    relatedConcepts: ['resource-quota', 'pod', 'namespace'],
    prerequisites: ['pod', 'namespace'],
    difficulty: 'intermediate',
    icon: '⚖️',
    color: '#EF4444',
    animationType: 'interactive',
    sandboxActions: ['Set Limits', 'Deploy Without Limits', 'Deploy Too Large', 'View Applied Defaults'],
  },
];
