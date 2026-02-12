import type { Concept } from '@/types/concept';

export const ch13Concepts: Concept[] = [
  {
    id: 'cluster-federation',
    name: 'Cluster Federation',
    chapter: 13,
    category: 'Multi-Cluster & Beyond',
    difficulty: 'advanced',
    icon: '🏛️',
    metaphor: 'Central Council',
    shortDescription: 'Multiple cities coordinated by central council.',
    fullDescription:
      'Cluster Federation enables you to manage multiple Kubernetes clusters as a single logical unit. A federation control plane coordinates resources, policies, and services across clusters in different regions or clouds. This allows for high availability, disaster recovery, and geographic distribution of workloads. Like a central council that coordinates multiple autonomous cities, federation provides unified management while preserving cluster independence.',
    color: '#D946EF',
    animationType: 'simulation',
    yamlExample: `apiVersion: types.kubefed.io/v1beta1
kind: FederatedDeployment
metadata:
  name: federated-nginx
  namespace: default
spec:
  template:
    metadata:
      labels:
        app: nginx
    spec:
      replicas: 3
      selector:
        matchLabels:
          app: nginx
      template:
        metadata:
          labels:
            app: nginx
        spec:
          containers:
          - name: nginx
            image: nginx:1.21
            ports:
            - containerPort: 80
  placement:
    clusters:
    - name: cluster-us-east
    - name: cluster-us-west
    - name: cluster-eu-central
  overrides:
  - clusterName: cluster-us-east
    clusterOverrides:
    - path: "/spec/replicas"
      value: 5`,
    relatedConcepts: ['multi-cluster-services', 'hybrid-cloud', 'namespaces', 'replicaset'],
    prerequisites: ['deployments', 'services', 'namespaces'],
    visualDescription:
      'A central federation controller building with lines extending to three separate cluster buildings. Resources flow from the controller to each cluster, synchronized and coordinated.',
  },
  {
    id: 'multi-cluster-services',
    name: 'Multi-Cluster Services',
    chapter: 13,
    category: 'Multi-Cluster & Beyond',
    difficulty: 'advanced',
    icon: '⛴️',
    metaphor: 'Inter-City Ferry',
    shortDescription: 'Ferry routes between cities.',
    fullDescription:
      'Multi-Cluster Services enable service discovery and communication across Kubernetes clusters. Services in one cluster can be accessed from another cluster as if they were local. This is achieved through DNS resolution and network connectivity solutions that span clusters. Like ferry routes connecting different cities, multi-cluster services create seamless connections between isolated cluster environments, enabling distributed architectures and failover scenarios.',
    color: '#D946EF',
    animationType: 'simulation',
    yamlExample: `apiVersion: multicluster.x-k8s.io/v1alpha1
kind: ServiceExport
metadata:
  name: my-service
  namespace: default
---
apiVersion: multicluster.x-k8s.io/v1alpha1
kind: ServiceImport
metadata:
  name: my-service
  namespace: default
spec:
  type: ClusterSetIP
  ports:
  - port: 80
    protocol: TCP
---
# In cluster A, export a service
apiVersion: v1
kind: Service
metadata:
  name: my-service
  namespace: default
spec:
  selector:
    app: my-app
  ports:
  - port: 80
    targetPort: 8080
---
# In cluster B, access via multi-cluster DNS
# my-service.default.svc.clusterset.local`,
    relatedConcepts: ['cluster-federation', 'services', 'dns', 'ingress'],
    prerequisites: ['services', 'dns', 'networking-basics'],
    visualDescription:
      'Two cluster islands with ferry boats traveling between them. Services on one island can be accessed from the other via the ferry route, with DNS signs showing the multi-cluster domain names.',
  },
  {
    id: 'managed-kubernetes',
    name: 'Managed Kubernetes',
    chapter: 13,
    category: 'Multi-Cluster & Beyond',
    difficulty: 'beginner',
    icon: '☁️',
    metaphor: 'Cloud-Managed City Hall',
    shortDescription: 'Cloud-managed city hall (EKS/GKE/AKS).',
    fullDescription:
      'Managed Kubernetes services like Amazon EKS, Google GKE, and Azure AKS provide fully managed control planes where the cloud provider handles master node maintenance, upgrades, and high availability. You focus on deploying workloads while the provider manages the underlying infrastructure. Like a city hall where cloud providers handle building maintenance and utilities, you just use the facilities. This reduces operational overhead and provides enterprise-grade reliability out of the box.',
    color: '#D946EF',
    animationType: 'interactive',
    yamlExample: `# AWS EKS Cluster (via eksctl)
apiVersion: eksctl.io/v1alpha5
kind: ClusterConfig
metadata:
  name: my-eks-cluster
  region: us-west-2
nodeGroups:
  - name: ng-1
    instanceType: t3.medium
    desiredCapacity: 3
    minSize: 1
    maxSize: 5
---
# GKE Cluster (via gcloud)
# gcloud container clusters create my-gke-cluster \\
#   --zone us-central1-a \\
#   --num-nodes 3 \\
#   --machine-type n1-standard-2
---
# AKS Cluster (via az cli)
# az aks create \\
#   --resource-group myResourceGroup \\
#   --name myAKSCluster \\
#   --node-count 3 \\
#   --node-vm-size Standard_DS2_v2 \\
#   --enable-addons monitoring`,
    relatedConcepts: ['cluster-architecture', 'nodes', 'control-plane-components', 'hybrid-cloud'],
    prerequisites: ['cluster-architecture', 'control-plane-components'],
    visualDescription:
      'Three cloud buildings (AWS, GKE, AKS) with control planes managed by the cloud. Below each, worker nodes that you manage. A dividing line shows the shared responsibility model.',
  },
  {
    id: 'hybrid-cloud',
    name: 'Hybrid Cloud',
    chapter: 13,
    category: 'Multi-Cluster & Beyond',
    difficulty: 'advanced',
    icon: '🌐',
    metaphor: 'Connected Twin Cities',
    shortDescription: 'On-premise + cloud cities connected.',
    fullDescription:
      'Hybrid Cloud Kubernetes deployments combine on-premise clusters with cloud-based clusters, connected via VPNs or dedicated network links. This architecture allows you to keep sensitive data on-premise while leveraging cloud scalability for burst capacity. Workloads can migrate between environments based on policies, cost, or compliance requirements. Like twin cities connected by a bridge, hybrid cloud provides the best of both worlds: control and security on-premise, flexibility and scale in the cloud.',
    color: '#D946EF',
    animationType: 'simulation',
    yamlExample: `# Hybrid deployment with placement preferences
apiVersion: apps/v1
kind: Deployment
metadata:
  name: hybrid-app
  labels:
    environment: hybrid
spec:
  replicas: 5
  selector:
    matchLabels:
      app: hybrid-app
  template:
    metadata:
      labels:
        app: hybrid-app
    spec:
      affinity:
        nodeAffinity:
          preferredDuringSchedulingIgnoredDuringExecution:
          - weight: 100
            preference:
              matchExpressions:
              - key: environment
                operator: In
                values:
                - on-premise
          - weight: 50
            preference:
              matchExpressions:
              - key: environment
                operator: In
                values:
                - cloud
      containers:
      - name: app
        image: my-app:1.0
        env:
        - name: DATA_LOCATION
          value: "on-premise"
        - name: COMPUTE_LOCATION
          value: "cloud"`,
    relatedConcepts: ['cluster-federation', 'multi-cluster-services', 'managed-kubernetes', 'node-affinity'],
    prerequisites: ['cluster-architecture', 'networking-basics', 'node-affinity'],
    visualDescription:
      'Two city complexes: one labeled on-premise with secure walls, one labeled cloud with elastic boundaries. A bridge connects them with workload pods flowing back and forth based on policies.',
  },
  {
    id: 'edge-computing',
    name: 'Edge Computing',
    chapter: 13,
    category: 'Multi-Cluster & Beyond',
    difficulty: 'advanced',
    icon: '📡',
    metaphor: 'Satellite Cities',
    shortDescription: 'Satellite k3s cities at the edge.',
    fullDescription:
      'Edge Computing with Kubernetes involves running lightweight distributions like k3s on resource-constrained devices at the network edge (IoT devices, retail stores, cell towers). These edge clusters process data locally for low latency, then sync results to central clusters. K3s removes unnecessary features to run in under 512MB RAM. Like satellite cities that handle local concerns but report to a central hub, edge computing brings computation closer to data sources for real-time processing.',
    color: '#D946EF',
    animationType: 'simulation',
    yamlExample: `# K3s lightweight deployment for edge
apiVersion: apps/v1
kind: Deployment
metadata:
  name: edge-processor
spec:
  replicas: 1
  selector:
    matchLabels:
      app: edge-processor
  template:
    metadata:
      labels:
        app: edge-processor
    spec:
      containers:
      - name: processor
        image: edge-app:1.0
        resources:
          requests:
            memory: "64Mi"
            cpu: "100m"
          limits:
            memory: "128Mi"
            cpu: "200m"
        env:
        - name: EDGE_LOCATION
          value: "retail-store-01"
        - name: HUB_ENDPOINT
          value: "https://central-hub.example.com"
        volumeMounts:
        - name: local-data
          mountPath: /data
      volumes:
      - name: local-data
        hostPath:
          path: /opt/edge-data
          type: DirectoryOrCreate
      nodeSelector:
        node-type: edge`,
    relatedConcepts: ['managed-kubernetes', 'resource-quotas', 'limit-ranges', 'statefulsets'],
    prerequisites: ['cluster-architecture', 'resource-quotas', 'persistent-volumes'],
    visualDescription:
      'A central hub cluster building surrounded by small satellite k3s clusters at the edges. Data flows from edge to hub, with edge clusters processing locally before syncing.',
  },
  {
    id: 'dev-tools',
    name: 'Development Tools',
    chapter: 13,
    category: 'Multi-Cluster & Beyond',
    difficulty: 'beginner',
    icon: '🔧',
    metaphor: 'Model City Workbench',
    shortDescription: 'Miniature model cities for testing.',
    fullDescription:
      'Kubernetes development tools like Minikube, Kind (Kubernetes in Docker), and k3d enable local cluster creation for development and testing. These tools create lightweight, disposable clusters on your laptop, perfect for learning, CI/CD testing, and development workflows. Like a model city workbench where you can build and test before deploying to production, these tools provide fast feedback loops without cloud costs. They support most Kubernetes features while using minimal resources.',
    color: '#D946EF',
    animationType: 'interactive',
    yamlExample: `# Minikube - single node cluster
# minikube start --driver=docker --cpus=2 --memory=4096
---
# Kind - multi-node cluster in Docker
kind: Cluster
apiVersion: kind.x-k8s.io/v1alpha4
nodes:
- role: control-plane
- role: worker
- role: worker
---
# k3d - k3s in Docker
# k3d cluster create dev-cluster \\
#   --agents 2 \\
#   --port "8080:80@loadbalancer"
---
# Test deployment on local cluster
apiVersion: apps/v1
kind: Deployment
metadata:
  name: test-app
spec:
  replicas: 2
  selector:
    matchLabels:
      app: test
  template:
    metadata:
      labels:
        app: test
    spec:
      containers:
      - name: app
        image: nginx:alpine
        ports:
        - containerPort: 80`,
    relatedConcepts: ['cluster-architecture', 'kubectl', 'deployments', 'services'],
    prerequisites: ['cluster-architecture', 'kubectl'],
    visualDescription:
      'A workbench with three miniature cluster models: Minikube (single node), Kind (multiple containers), and k3d (lightweight). A developer figure tests deployments on these models before pushing to production.',
  },
];
