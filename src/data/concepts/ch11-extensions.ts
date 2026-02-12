import type { Concept } from '@/types/concept';

export const ch11Concepts: Concept[] = [
  {
    id: 'crd',
    name: 'Custom Resource Definition',
    chapter: 11,
    category: 'Extensions',
    difficulty: 'intermediate',
    icon: '📐',
    shortDescription: 'Blueprint for creating new resource types in Kubernetes.',
    metaphor: 'Blueprint for new resource types',
    fullDescription: `A Custom Resource Definition (CRD) extends the Kubernetes API by allowing you to define your own resource types. Think of it as creating a new form or template in a bureaucratic system - once registered, the API server understands this new resource type and can validate and store instances of it.

CRDs are powerful because they let you treat custom application concepts (like databases, certificates, or message queues) as first-class Kubernetes resources. You can use kubectl to interact with them, and they integrate seamlessly with the Kubernetes ecosystem.

When you create a CRD, you define the schema (structure), validation rules, and versioning for your custom resource. The API server then automatically provides CRUD operations, watching, and storage for instances of your custom resource.`,
    yamlExample: `# Define a new resource type for databases
apiVersion: apiextensions.k8s.io/v1
kind: CustomResourceDefinition
metadata:
  name: databases.example.com
spec:
  group: example.com
  versions:
    - name: v1
      served: true
      storage: true
      schema:
        openAPIV3Schema:
          type: object
          properties:
            spec:
              type: object
              properties:
                engine:
                  type: string
                  enum: ["postgres", "mysql"]
                version:
                  type: string
                replicas:
                  type: integer
                  minimum: 1
  scope: Namespaced
  names:
    plural: databases
    singular: database
    kind: Database
    shortNames:
      - db`,
    relatedConcepts: ['custom-resource', 'operator', 'api-groups'],
    prerequisites: ['api-server', 'resource-types'],
    visualDescription: 'Blueprint document being registered with the API server, creating a new resource category',
    animationType: 'sequence',
    color: '#6366F1',
  },
  {
    id: 'custom-resource',
    name: 'Custom Resource',
    chapter: 11,
    category: 'Extensions',
    difficulty: 'intermediate',
    icon: '🏗️',
    shortDescription: 'Instance of a Custom Resource Definition.',
    metaphor: 'Instance of a CRD',
    fullDescription: `A Custom Resource (CR) is an instance of a Custom Resource Definition. Once you've registered a CRD with the cluster, you can create, read, update, and delete custom resources just like any built-in Kubernetes resource.

Custom resources store configuration data and desired state for your applications. They're often paired with controllers or operators that watch for changes and take action to reconcile the actual state with the desired state.

The beauty of custom resources is that they integrate seamlessly with Kubernetes tooling - you can use kubectl, watch for changes with informers, apply RBAC policies, and use all the standard Kubernetes patterns. They make domain-specific concepts feel native to Kubernetes.`,
    yamlExample: `# Create an instance of the Database CRD
apiVersion: example.com/v1
kind: Database
metadata:
  name: my-postgres
  namespace: production
spec:
  engine: postgres
  version: "15.2"
  replicas: 3
  storage:
    size: 100Gi
    class: ssd
  backup:
    enabled: true
    schedule: "0 2 * * *"
status:
  # Status is typically set by a controller
  phase: Running
  endpoint: "my-postgres.production.svc.cluster.local"
  lastBackup: "2025-02-12T02:00:00Z"`,
    relatedConcepts: ['crd', 'operator', 'owner-references'],
    prerequisites: ['crd', 'api-server'],
    visualDescription: 'Completed form instance created from a CRD blueprint, stored in the API server',
    animationType: 'sequence',
    color: '#6366F1',
  },
  {
    id: 'operator',
    name: 'Operator Pattern',
    chapter: 11,
    category: 'Extensions',
    difficulty: 'advanced',
    icon: '🤖',
    shortDescription: 'Autonomous controller that manages complex applications.',
    metaphor: 'Autonomous robot manager',
    fullDescription: `The Operator pattern is a method of packaging, deploying, and managing Kubernetes applications using custom resources and controllers. An operator is essentially a custom controller that watches for custom resources and takes automated actions to manage the application lifecycle.

Operators encode domain-specific knowledge about how to run and maintain applications. For example, a database operator knows how to perform backups, handle failovers, scale replicas, and upgrade versions - tasks that would normally require a human operator.

The pattern follows the Kubernetes control loop: observe the current state, compare it to the desired state (from custom resources), and take action to reconcile any differences. This creates a self-healing, self-managing system that reduces operational burden.`,
    yamlExample: `# Operator deployment watching for Database resources
apiVersion: apps/v1
kind: Deployment
metadata:
  name: database-operator
  namespace: operators
spec:
  replicas: 1
  selector:
    matchLabels:
      app: database-operator
  template:
    metadata:
      labels:
        app: database-operator
    spec:
      serviceAccountName: database-operator
      containers:
        - name: operator
          image: mycompany/database-operator:v1.2.0
          env:
            - name: WATCH_NAMESPACE
              value: ""  # Watch all namespaces
          # Operator watches Database CRs and:
          # - Creates StatefulSets for replicas
          # - Configures persistent storage
          # - Sets up backup CronJobs
          # - Handles upgrades and scaling
          # - Monitors health and repairs issues`,
    relatedConcepts: ['custom-resource', 'crd', 'controller', 'finalizer'],
    prerequisites: ['custom-resource', 'controller', 'reconciliation-loop'],
    visualDescription: 'Robot continuously monitoring custom resources and taking automated actions to maintain desired state',
    animationType: 'sequence',
    color: '#6366F1',
  },
  {
    id: 'finalizer',
    name: 'Finalizers',
    chapter: 11,
    category: 'Extensions',
    difficulty: 'advanced',
    icon: '🧹',
    shortDescription: 'Pre-deletion hooks that ensure cleanup tasks complete.',
    metaphor: 'Cleanup before deletion',
    fullDescription: `Finalizers are keys that tell Kubernetes to wait before deleting a resource until certain conditions are met. They act as pre-deletion hooks, ensuring that cleanup tasks complete before the resource is removed from the system.

When you try to delete a resource with finalizers, Kubernetes marks it for deletion (sets deletionTimestamp) but doesn't actually remove it from etcd. Controllers watching the resource see the deletion timestamp and finalizer, perform their cleanup work (like deleting external resources, notifying other systems, or removing dependent objects), then remove their finalizer. Once all finalizers are gone, Kubernetes completes the deletion.

This pattern is crucial for resources that manage external state or have complex cleanup requirements. Without finalizers, you could orphan external resources or leave systems in inconsistent states.`,
    yamlExample: `# Resource with finalizers
apiVersion: example.com/v1
kind: Database
metadata:
  name: my-postgres
  namespace: production
  finalizers:
    - database.example.com/cleanup
    - database.example.com/backup
spec:
  engine: postgres
  version: "15.2"

---
# When deletion is requested:
# 1. deletionTimestamp is set
# 2. Controller sees deletion + finalizer
# 3. Controller performs cleanup:
#    - Creates final backup
#    - Deletes cloud provider resources
#    - Notifies monitoring systems
# 4. Controller removes its finalizer
# 5. Once finalizers=[], resource is deleted

# Controller code pattern:
# if resource.DeletionTimestamp != nil {
#   if contains(resource.Finalizers, myFinalizer) {
#     performCleanup()
#     removeFinalizer(resource, myFinalizer)
#   }
#   return
# }`,
    relatedConcepts: ['operator', 'custom-resource', 'garbage-collection'],
    prerequisites: ['custom-resource', 'controller'],
    visualDescription: 'Stop sign on a resource preventing deletion until cleanup tasks are completed',
    animationType: 'sequence',
    color: '#6366F1',
  },
  {
    id: 'owner-references',
    name: 'Owner References',
    chapter: 11,
    category: 'Extensions',
    difficulty: 'intermediate',
    icon: '🌳',
    shortDescription: 'Parent-child relationships for automatic garbage collection.',
    metaphor: 'Parent-child resource tree',
    fullDescription: `Owner References establish parent-child relationships between Kubernetes resources. When a resource owns other resources, those children have ownerReferences pointing back to their parent. This creates a dependency tree that enables automatic garbage collection.

When you delete a parent resource, Kubernetes can automatically delete all its children (cascading deletion) or orphan them, depending on the deletion policy. This prevents resource leaks and ensures related resources are cleaned up together.

Owner references also appear in the metadata of child resources, making it easy to trace which controller or resource created them. This is how Deployments own ReplicaSets, which own Pods - delete the Deployment, and everything cascades down automatically.`,
    yamlExample: `# Parent resource (Deployment)
apiVersion: apps/v1
kind: Deployment
metadata:
  name: web-app
  namespace: production
  uid: 12345-abcde-67890

---
# Child resource (ReplicaSet) with owner reference
apiVersion: apps/v1
kind: ReplicaSet
metadata:
  name: web-app-7d4f9c8b
  namespace: production
  ownerReferences:
    - apiVersion: apps/v1
      kind: Deployment
      name: web-app
      uid: 12345-abcde-67890
      controller: true
      blockOwnerDeletion: true

---
# Delete behavior:
# kubectl delete deployment web-app
# - Default: cascading deletion (deletes ReplicaSets and Pods)
# kubectl delete deployment web-app --cascade=orphan
# - Orphan policy: leaves ReplicaSets/Pods running

# Custom resource with owner reference
apiVersion: v1
kind: Service
metadata:
  name: web-service
  ownerReferences:
    - apiVersion: example.com/v1
      kind: Database
      name: my-postgres
      uid: xyz-789`,
    relatedConcepts: ['garbage-collection', 'operator', 'custom-resource'],
    prerequisites: ['deployment', 'replicaset'],
    visualDescription: 'Tree diagram showing parent resources connected to child resources with automatic cleanup arrows',
    animationType: 'sequence',
    color: '#6366F1',
  },
  {
    id: 'admission-webhooks',
    name: 'Admission Webhooks',
    chapter: 11,
    category: 'Extensions',
    difficulty: 'advanced',
    icon: '🔗',
    shortDescription: 'External validation and mutation of resource requests.',
    metaphor: 'External validation/mutation',
    fullDescription: `Admission webhooks are HTTP callbacks that intercept requests to the Kubernetes API server before the resource is persisted to etcd. They allow you to validate, mutate, or reject resource operations using custom logic.

There are two types: Mutating Admission Webhooks modify requests (adding labels, setting defaults, injecting sidecars), and Validating Admission Webhooks approve or reject requests based on custom policies. Webhooks are called in order: mutating first, then validating.

This pattern enables powerful policies and automation without modifying Kubernetes core. Service meshes use mutating webhooks to inject sidecar containers, policy engines use validating webhooks to enforce organizational standards, and operators use both to maintain consistency.`,
    yamlExample: `# Mutating webhook configuration
apiVersion: admissionregistration.k8s.io/v1
kind: MutatingWebhookConfiguration
metadata:
  name: pod-defaults
webhooks:
  - name: defaults.example.com
    clientConfig:
      service:
        name: webhook-service
        namespace: webhooks
        path: /mutate
      caBundle: LS0tLS1CRUdJTi...
    rules:
      - operations: ["CREATE"]
        apiGroups: [""]
        apiVersions: ["v1"]
        resources: ["pods"]
    admissionReviewVersions: ["v1"]
    sideEffects: None

---
# Validating webhook configuration
apiVersion: admissionregistration.k8s.io/v1
kind: ValidatingWebhookConfiguration
metadata:
  name: pod-policy
webhooks:
  - name: policy.example.com
    clientConfig:
      service:
        name: webhook-service
        namespace: webhooks
        path: /validate
    rules:
      - operations: ["CREATE", "UPDATE"]
        apiGroups: [""]
        apiVersions: ["v1"]
        resources: ["pods"]
    # Webhook receives AdmissionReview, returns:
    # {allowed: true} or {allowed: false, message: "reason"}
    failurePolicy: Fail  # Reject on webhook failure
    matchPolicy: Equivalent
    namespaceSelector:
      matchLabels:
        policy: enforced`,
    relatedConcepts: ['api-server', 'admission-controllers', 'service-mesh'],
    prerequisites: ['api-server', 'service'],
    visualDescription: 'Checkpoint with external service inspecting and modifying requests before they reach the API server',
    animationType: 'sequence',
    color: '#6366F1',
  },
  {
    id: 'api-groups',
    name: 'API Groups & Versions',
    chapter: 11,
    category: 'Extensions',
    difficulty: 'intermediate',
    icon: '📦',
    shortDescription: 'Organization and versioning of Kubernetes APIs.',
    metaphor: 'Resource versioning',
    fullDescription: `API Groups organize related resources in Kubernetes and provide versioning for API evolution. The group appears in the apiVersion field (e.g., apps/v1, batch/v1, networking.k8s.io/v1).

There are two types of API groups: the core (legacy) group at /api/v1 with no group name (Pods, Services, ConfigMaps), and named groups at /apis/<group>/<version>. Named groups enable better organization and allow multiple teams to extend Kubernetes without conflicts.

API versions track the maturity and stability of resources: v1alpha1 (experimental), v1beta1 (pre-release), and v1 (stable). Multiple versions can coexist, with automatic conversion between them. This allows Kubernetes to evolve APIs while maintaining backward compatibility.`,
    yamlExample: `# Core API group (no group name)
apiVersion: v1
kind: Pod
# Full path: /api/v1/namespaces/{ns}/pods

---
# Named API groups
apiVersion: apps/v1
kind: Deployment
# Full path: /apis/apps/v1/namespaces/{ns}/deployments

apiVersion: batch/v1
kind: Job
# Full path: /apis/batch/v1/namespaces/{ns}/jobs

apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
# Full path: /apis/networking.k8s.io/v1/namespaces/{ns}/networkpolicies

---
# Custom resource API group
apiVersion: example.com/v1
kind: Database
# Full path: /apis/example.com/v1/namespaces/{ns}/databases

---
# API version evolution:
# v1alpha1 -> v1alpha2 -> v1beta1 -> v1
# - alpha: may be buggy, may be dropped
# - beta: well-tested, unlikely to change
# - v1: stable, guaranteed compatibility

# Multiple versions served simultaneously:
spec:
  versions:
    - name: v1
      served: true
      storage: true  # Storage version
    - name: v1beta1
      served: true   # Still served for compatibility
      storage: false`,
    relatedConcepts: ['crd', 'custom-resource', 'api-server'],
    prerequisites: ['api-server', 'resource-types'],
    visualDescription: 'City with different departments (API groups) and buildings with version numbers showing evolution',
    animationType: 'sequence',
    color: '#6366F1',
  },
];
