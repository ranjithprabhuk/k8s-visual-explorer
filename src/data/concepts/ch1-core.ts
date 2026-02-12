import type { Concept } from '@/types/concept';

export const ch1Concepts: Concept[] = [
  {
    id: 'cluster',
    name: 'Cluster',
    chapter: 1,
    category: 'Core',
    metaphor: 'The Entire Harbor City',
    shortDescription:
      'A set of worker machines (nodes) that run containerized applications managed by Kubernetes.',
    fullDescription: `A Kubernetes cluster is the foundation of the entire system. It consists of a control plane (the management layer) and one or more worker nodes (the machines that actually run your applications).

Think of it as a complete harbor city — it has a city hall (control plane) that manages operations, multiple docks (nodes) where ships load and unload cargo (containers), and road networks (services) that connect everything together.

Every cluster has at least one control plane and one worker node. The control plane makes global decisions about the cluster (like scheduling), while nodes host the pods that run your actual application workloads.`,
    visualDescription:
      'An animated harbor city that fades in from fog, with lights turning on building by building. The city skyline includes City Hall, multiple docks, warehouses, and road networks.',
    relatedConcepts: ['node', 'pod', 'namespace'],
    prerequisites: [],
    difficulty: 'beginner',
    icon: 'Globe',
    color: '#3B82F6',
    animationType: 'sequence',
  },
  {
    id: 'node',
    name: 'Node',
    chapter: 1,
    category: 'Core',
    metaphor: 'A Dock / Pier',
    shortDescription:
      'A worker machine in Kubernetes — either a VM or physical machine — that runs pods.',
    fullDescription: `A node is a worker machine in Kubernetes. Each node is managed by the control plane and contains the services necessary to run pods.

The components on every node include the kubelet (dock foreman), a container runtime (crane operator), and kube-proxy (traffic director).

Nodes have finite resources — CPU, memory, and storage. The scheduler uses this information to decide where to place new pods, just like a dock has limited berth space for ships.`,
    visualDescription:
      'Wooden docks with cranes extending into the harbor. Each dock has capacity meters showing CPU and memory usage.',
    yamlExample: `apiVersion: v1
kind: Node
metadata:
  name: worker-node-1
  labels:
    kubernetes.io/os: linux
    node-role.kubernetes.io/worker: ""
status:
  capacity:
    cpu: "4"
    memory: "16Gi"
    pods: "110"`,
    relatedConcepts: ['cluster', 'pod', 'container'],
    prerequisites: ['cluster'],
    difficulty: 'beginner',
    icon: 'Anchor',
    color: '#F59E0B',
    animationType: 'sequence',
  },
  {
    id: 'pod',
    name: 'Pod',
    chapter: 1,
    category: 'Core',
    metaphor: 'A Shipping Container Group',
    shortDescription:
      'The smallest deployable unit in Kubernetes — a group of one or more containers with shared storage and network.',
    fullDescription: `A pod is the smallest deployable unit in Kubernetes. It represents a group of one or more containers that share storage, network resources, and a specification for how to run them.

Pods are ephemeral — they can be created, destroyed, and replaced at any time. Each pod gets its own unique IP address within the cluster.

A pod can contain a single container (most common) or multiple tightly-coupled containers that need to share resources. The containers in a pod always run on the same node.`,
    visualDescription:
      'A crane lifts a shipping container onto a dock. The container opens to reveal boxes (individual containers) inside. A mailbox on the container shows the pod IP address.',
    yamlExample: `apiVersion: v1
kind: Pod
metadata:
  name: nginx-pod
  labels:
    app: nginx
    tier: frontend
spec:
  containers:
    - name: nginx
      image: nginx:1.25
      ports:
        - containerPort: 80
      resources:
        requests:
          memory: "64Mi"
          cpu: "250m"
        limits:
          memory: "128Mi"
          cpu: "500m"`,
    relatedConcepts: ['container', 'node', 'namespace', 'label-selector'],
    prerequisites: ['cluster', 'node'],
    difficulty: 'beginner',
    icon: 'Box',
    color: '#10B981',
    animationType: 'sequence',
  },
  {
    id: 'container',
    name: 'Container',
    chapter: 1,
    category: 'Core',
    metaphor: 'Individual Box Inside Shipping Container',
    shortDescription:
      'A lightweight, standalone executable package that includes everything needed to run a piece of software.',
    fullDescription: `A container is a standard unit of software that packages up code and all its dependencies so the application runs quickly and reliably across environments.

In Kubernetes, containers run inside pods. Each container has its own filesystem, CPU share, memory allocation, and process space, but shares the pod's network namespace (IP address and port space).

Containers are built from images — read-only templates with instructions for creating a container. When you specify an image like "nginx:1.25", Kubernetes pulls that image and creates a running container from it.`,
    visualDescription:
      'Zoom into a shipping container (pod) showing individual boxes (containers) with application icons on them. Each box has a weight tag showing resource limits.',
    yamlExample: `# Container spec within a Pod
spec:
  containers:
    - name: app
      image: myapp:v2.1
      ports:
        - containerPort: 8080
      env:
        - name: DATABASE_URL
          value: "postgres://db:5432/mydb"
      resources:
        requests:
          cpu: "100m"
          memory: "128Mi"
        limits:
          cpu: "500m"
          memory: "256Mi"
      livenessProbe:
        httpGet:
          path: /healthz
          port: 8080`,
    relatedConcepts: ['pod', 'node'],
    prerequisites: ['pod'],
    difficulty: 'beginner',
    icon: 'Package',
    color: '#06B6D4',
    animationType: 'sequence',
  },
  {
    id: 'namespace',
    name: 'Namespace',
    chapter: 1,
    category: 'Core',
    metaphor: 'City District / Zone',
    shortDescription:
      'A virtual partition within a cluster that provides scope for names and can divide resources between teams.',
    fullDescription: `Namespaces provide a mechanism for isolating groups of resources within a single cluster. Names of resources need to be unique within a namespace, but not across namespaces.

Kubernetes starts with several default namespaces:
- **default**: Where resources go when no namespace is specified
- **kube-system**: For objects created by the Kubernetes system
- **kube-public**: Readable by all users, reserved for cluster-wide usage
- **kube-node-lease**: Holds node heartbeat objects

Namespaces are useful in environments with many users spread across multiple teams or projects. They provide scope for RBAC policies, resource quotas, and network policies.`,
    visualDescription:
      'The city divides into color-coded zones with gates between them. Each district has its own sign and resource meters.',
    yamlExample: `apiVersion: v1
kind: Namespace
metadata:
  name: production
  labels:
    env: production
    team: backend
---
# Deploy a resource in this namespace
apiVersion: v1
kind: Pod
metadata:
  name: web-server
  namespace: production
spec:
  containers:
    - name: nginx
      image: nginx:1.25`,
    relatedConcepts: ['cluster', 'pod', 'label-selector'],
    prerequisites: ['cluster'],
    difficulty: 'beginner',
    icon: 'Layout',
    color: '#8B5CF6',
    animationType: 'interactive',
  },
  {
    id: 'label-selector',
    name: 'Labels & Selectors',
    chapter: 1,
    category: 'Core',
    metaphor: 'Cargo Tags & Tag Scanner',
    shortDescription:
      'Labels are key/value pairs attached to objects. Selectors filter objects by their labels.',
    fullDescription: `Labels are key/value pairs attached to Kubernetes objects like pods, services, and deployments. They are used to organize and select subsets of objects.

Labels are intended to be used to specify identifying attributes that are meaningful and relevant to users. For example: "app: nginx", "tier: frontend", "environment: production".

Selectors use labels to filter resources. Services use selectors to find pods, Deployments use selectors to manage ReplicaSets, and you can use them with kubectl:
\`kubectl get pods -l app=nginx,tier=frontend\`

This is one of the most fundamental patterns in Kubernetes — virtually everything uses labels and selectors to connect resources together.`,
    visualDescription:
      'Containers with animated tags showing key:value pairs. A scanner tool filters containers — matching ones glow brightly while non-matching ones dim.',
    yamlExample: `# Pod with labels
apiVersion: v1
kind: Pod
metadata:
  name: web-frontend
  labels:
    app: web
    tier: frontend
    version: v2
    environment: production
spec:
  containers:
    - name: web
      image: web:v2

---
# Service using a selector
apiVersion: v1
kind: Service
metadata:
  name: web-service
spec:
  selector:
    app: web
    tier: frontend
  ports:
    - port: 80
      targetPort: 8080`,
    relatedConcepts: ['pod', 'namespace', 'annotation'],
    prerequisites: ['pod'],
    difficulty: 'beginner',
    icon: 'Tag',
    color: '#EC4899',
    animationType: 'interactive',
  },
  {
    id: 'annotation',
    name: 'Annotation',
    chapter: 1,
    category: 'Core',
    metaphor: 'Shipping Notes / Post-it Notes',
    shortDescription:
      'Key/value pairs for attaching non-identifying metadata to objects — build info, tool configs, etc.',
    fullDescription: `Annotations are similar to labels but are used for non-identifying metadata. While labels are used to select and group objects, annotations store arbitrary data that tools and libraries can use.

Common uses include:
- Build/release info (git commit, timestamp, CI build number)
- Tool configuration (Ingress controller settings, Prometheus scrape config)
- Contact info (responsible team, on-call pager)
- Descriptions and documentation URLs

Unlike labels, annotations can contain large data, special characters, and structured data. They are never used for selection or filtering.`,
    visualDescription:
      'Post-it notes and shipping documents animate onto containers. Each note shows metadata like build info, team contact, and configuration settings.',
    yamlExample: `apiVersion: v1
kind: Pod
metadata:
  name: web-server
  annotations:
    # Build information
    build.company.com/git-commit: "a1b2c3d"
    build.company.com/build-number: "1542"
    build.company.com/timestamp: "2024-01-15T10:30:00Z"

    # Tool configuration
    prometheus.io/scrape: "true"
    prometheus.io/port: "9090"

    # Human-readable info
    description: "Main web server for frontend"
    contact: "frontend-team@company.com"
spec:
  containers:
    - name: web
      image: web:v1.5`,
    relatedConcepts: ['label-selector', 'pod'],
    prerequisites: ['pod', 'label-selector'],
    difficulty: 'beginner',
    icon: 'StickyNote',
    color: '#F97316',
    animationType: 'sequence',
  },
  {
    id: 'kubectl',
    name: 'kubectl',
    chapter: 1,
    category: 'Core',
    metaphor: 'Remote Control / Command Tablet',
    shortDescription:
      'The command-line tool for communicating with the Kubernetes API server to manage cluster resources.',
    fullDescription: `kubectl is the official command-line tool for interacting with Kubernetes clusters. It communicates with the kube-apiserver to create, inspect, update, and delete resources.

Essential commands:
- **kubectl get** — List resources (pods, services, nodes, etc.)
- **kubectl describe** — Show detailed information about a resource
- **kubectl apply -f** — Create or update resources from a YAML manifest
- **kubectl delete** — Remove resources
- **kubectl logs** — View container logs
- **kubectl exec** — Execute commands inside a container

kubectl supports two approaches:
- **Imperative**: Direct commands like \`kubectl create deployment nginx --image=nginx\`
- **Declarative**: Define desired state in YAML and apply with \`kubectl apply -f manifest.yaml\`

The declarative approach is preferred for production workflows as it's version-controllable and reproducible.`,
    visualDescription:
      'A user avatar with a tablet/remote control. Commands typed on the tablet trigger visual responses in the city — pods appearing, services connecting, etc.',
    relatedConcepts: ['cluster', 'pod', 'namespace'],
    prerequisites: ['cluster'],
    difficulty: 'beginner',
    icon: 'Terminal',
    color: '#84CC16',
    animationType: 'interactive',
  },
];
