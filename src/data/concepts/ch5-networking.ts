import type { Concept } from '@/types/concept';

export const ch5Concepts: Concept[] = [
  {
    id: 'clusterip',
    name: 'ClusterIP Service',
    chapter: 5,
    category: 'Networking',
    metaphor: 'Internal Bus Route',
    shortDescription:
      'The default service type that exposes pods on an internal cluster IP — only reachable from within the cluster.',
    fullDescription: `ClusterIP is the default Kubernetes Service type. It provides a stable internal IP address and DNS name for a group of pods, enabling other services within the cluster to communicate with them.

**How it works:**
- The service gets a virtual IP address (VIP) from the cluster's service CIDR range
- **kube-proxy** on each node sets up iptables/IPVS rules to forward traffic to backend pods
- DNS entry is automatically created: \`<service-name>.<namespace>.svc.cluster.local\`
- Traffic is load-balanced across all healthy pods matching the selector

**Key characteristics:**
- **Internal only** — Not accessible from outside the cluster
- **Stable endpoint** — The ClusterIP never changes (unlike pod IPs)
- **Load balancing** — Distributes traffic evenly across pod replicas
- **Service discovery** — Automatic DNS registration

**Use cases:**
- Backend APIs that should only be accessible internally
- Databases accessed by application pods
- Microservices communication within the cluster
- Internal admin dashboards

The ClusterIP remains stable even when pods are created, destroyed, or rescheduled to different nodes.`,
    visualDescription:
      'An internal bus route board showing route number (ClusterIP) and stops (pod IPs). Buses (requests) follow the route and stop at various docks (pods) in round-robin fashion.',
    yamlExample: `apiVersion: v1
kind: Service
metadata:
  name: backend-service
spec:
  type: ClusterIP  # This is the default
  selector:
    app: backend
  ports:
    - protocol: TCP
      port: 80         # Service port (what clients connect to)
      targetPort: 8080 # Container port (where traffic is forwarded)

# Pods that match selector:
# apiVersion: v1
# kind: Pod
# metadata:
#   name: backend-1
#   labels:
#     app: backend
# spec:
#   containers:
#     - name: app
#       image: myapp:v1
#       ports:
#         - containerPort: 8080

# Access from any pod:
# curl http://backend-service
# curl http://backend-service.default.svc.cluster.local`,
    relatedConcepts: ['nodeport', 'loadbalancer', 'endpoint-slice', 'coredns'],
    prerequisites: ['pod', 'label-selector'],
    difficulty: 'beginner',
    icon: '🚌',
    color: '#EC4899',
    animationType: 'sequence',
  },
  {
    id: 'nodeport',
    name: 'NodePort Service',
    chapter: 5,
    category: 'Networking',
    metaphor: 'City Gate Pass',
    shortDescription:
      'Exposes a service on a static port on each node — accessible externally via <NodeIP>:<NodePort>.',
    fullDescription: `NodePort extends ClusterIP by opening a static port (30000-32767 by default) on every node in the cluster. External traffic can reach the service by connecting to any node's IP address on this port.

**How it works:**
1. Creates a ClusterIP service (for internal access)
2. Opens the same NodePort on every node
3. Traffic to \`<AnyNodeIP>:<NodePort>\` is forwarded to the ClusterIP
4. ClusterIP load-balances to backend pods (even if they're on different nodes)

**Port hierarchy:**
- **NodePort** — External port on nodes (e.g., 30080)
- **Service port** — Internal ClusterIP port (e.g., 80)
- **TargetPort** — Container port (e.g., 8080)

**Characteristics:**
- Accessible externally without a load balancer
- Works even if nodes are added/removed (same port on all nodes)
- Can become a bottleneck if a specific node receives all traffic
- NodePort range is configurable in kube-apiserver (--service-node-port-range)

**Use cases:**
- Development/testing environments
- Direct external access without cloud load balancer
- Demos and proof-of-concepts
- When you control your own load balancer (point it to any node)

**Important:** In production, LoadBalancer or Ingress is preferred over NodePort for external access.`,
    visualDescription:
      'Each node has a gate with a pass number (e.g., 30080). External visitors show their pass at any gate, then are directed to the internal bus route (ClusterIP) that takes them to the right dock.',
    yamlExample: `apiVersion: v1
kind: Service
metadata:
  name: web-app
spec:
  type: NodePort
  selector:
    app: web
  ports:
    - protocol: TCP
      port: 80          # ClusterIP port (internal)
      targetPort: 8080  # Container port
      nodePort: 30080   # External port on all nodes (optional)

# Without nodePort specified, K8s assigns one from 30000-32767

# Access externally:
# curl http://192.168.1.10:30080  # Any node IP
# curl http://192.168.1.11:30080  # Another node IP

# Access internally (still has ClusterIP):
# curl http://web-app.default.svc.cluster.local

# Get assigned NodePort:
# kubectl get svc web-app
# NAME      TYPE       CLUSTER-IP     EXTERNAL-IP   PORT(S)        AGE
# web-app   NodePort   10.96.100.10   <none>        80:30080/TCP   5m`,
    relatedConcepts: ['clusterip', 'loadbalancer', 'ingress'],
    prerequisites: ['clusterip', 'node'],
    difficulty: 'beginner',
    icon: '🚪',
    color: '#EC4899',
    animationType: 'sequence',
  },
  {
    id: 'loadbalancer',
    name: 'LoadBalancer Service',
    chapter: 5,
    category: 'Networking',
    metaphor: 'Public Ferry Terminal',
    shortDescription:
      'Provisions an external cloud load balancer that routes traffic to your service — the standard way to expose services externally.',
    fullDescription: `LoadBalancer is the standard way to expose a service to the internet. It provisions an external load balancer from your cloud provider (AWS ELB, GCP LB, Azure LB) that forwards traffic to your service.

**How it works:**
1. Creates a NodePort service (which also creates a ClusterIP)
2. Cloud controller manager detects the LoadBalancer service
3. Provisions an external load balancer in your cloud provider
4. Configures it to forward traffic to the NodePort on your nodes
5. Returns the external IP/hostname

**Service hierarchy:**
\`\`\`
External LB (e.g., AWS ELB) → NodePort → ClusterIP → Pods
\`\`\`

**Characteristics:**
- **Cloud provider required** — Doesn't work in bare-metal without MetalLB or similar
- **Costs money** — Each LoadBalancer service typically provisions a separate cloud LB
- **Automatic health checks** — Cloud LB monitors node health
- **External IP provided** — You get a stable external IP or hostname

**Use cases:**
- Production web applications requiring external access
- Public APIs
- Services that need a dedicated external endpoint
- When you need TLS termination at the load balancer level

**Important:** Each LoadBalancer service creates a separate cloud LB, which can get expensive. For multiple services, consider using an Ingress instead.`,
    visualDescription:
      'A grand public ferry terminal (cloud LB) at the edge of the harbor receives visitors from the outside world. The ferry distributes passengers to various internal bus routes (NodePorts) which take them to specific docks.',
    yamlExample: `apiVersion: v1
kind: Service
metadata:
  name: web-frontend
  annotations:
    # Cloud provider-specific annotations
    service.beta.kubernetes.io/aws-load-balancer-type: "nlb"
    service.beta.kubernetes.io/aws-load-balancer-cross-zone-load-balancing-enabled: "true"
spec:
  type: LoadBalancer
  selector:
    app: frontend
  ports:
    - protocol: TCP
      port: 80          # External port on load balancer
      targetPort: 8080  # Container port
    - protocol: TCP
      port: 443
      targetPort: 8080

# After provisioning:
# kubectl get svc web-frontend
# NAME           TYPE           CLUSTER-IP     EXTERNAL-IP                    PORT(S)
# web-frontend   LoadBalancer   10.96.200.50   a1b2c3d4.us-west-2.elb.aws.com 80:31234/TCP

# Access:
# curl http://a1b2c3d4.us-west-2.elb.aws.com

# Status shows when LB is provisioned:
# kubectl describe svc web-frontend
# Events:
#   Type    Reason                Age   From                Message
#   ----    ------                ----  ----                -------
#   Normal  EnsuringLoadBalancer  2m    service-controller  Ensuring load balancer
#   Normal  EnsuredLoadBalancer   1m    service-controller  Ensured load balancer`,
    relatedConcepts: ['nodeport', 'clusterip', 'ingress'],
    prerequisites: ['nodeport', 'clusterip'],
    difficulty: 'intermediate',
    icon: '⚖️',
    color: '#EC4899',
    animationType: 'sequence',
  },
  {
    id: 'externalname',
    name: 'ExternalName Service',
    chapter: 5,
    category: 'Networking',
    metaphor: 'GPS Redirect Sign',
    shortDescription:
      'A DNS alias that redirects requests to an external domain — no proxying, just a CNAME record.',
    fullDescription: `ExternalName is a special type of service that doesn't provide load balancing or proxying. Instead, it returns a CNAME DNS record that redirects to an external domain name.

**How it works:**
- When you query the service DNS name, you get a CNAME pointing to the external name
- No ClusterIP is allocated
- No ports or selectors are defined
- No kube-proxy rules are created
- It's purely a DNS-level redirect

**Key characteristics:**
- **No proxying** — Direct DNS resolution to external service
- **No cluster IP** — The service has no virtual IP
- **External only** — Must point to an external DNS name (not IPs)
- **Namespace scoped** — Provides a local name for an external service

**Use cases:**
- **Migrate to external service** — Redirect traffic from internal service name to external API
- **Database abstraction** — Point to external RDS/CloudSQL without hardcoding the endpoint
- **Multi-cluster** — Reference services in other clusters
- **External APIs** — Give a cluster-local name to external services

**Example flow:**
1. Pod queries \`database.default.svc.cluster.local\`
2. CoreDNS returns CNAME \`prod-db.us-west-2.rds.amazonaws.com\`
3. Pod resolves the external DNS name
4. Pod connects directly to external service

Unlike other service types, ExternalName doesn't route traffic through Kubernetes — it's just a DNS convenience.`,
    visualDescription:
      'A highway sign at the harbor entrance with a redirect arrow. It points to an address outside the harbor city. No actual road or bridge is built; it just tells visitors where to go.',
    yamlExample: `apiVersion: v1
kind: Service
metadata:
  name: database
  namespace: production
spec:
  type: ExternalName
  externalName: prod-db.us-west-2.rds.amazonaws.com
  # No selector, no ports, no clusterIP

# Usage from pods:
# When app connects to "database.production.svc.cluster.local"
# DNS returns: CNAME prod-db.us-west-2.rds.amazonaws.com

# Example in application config:
# DATABASE_HOST=database.production.svc.cluster.local
# DATABASE_PORT=5432

# DNS lookup:
# nslookup database.production.svc.cluster.local
#
# Name:    database.production.svc.cluster.local
# Address: CNAME prod-db.us-west-2.rds.amazonaws.com

# Note: You can later change externalName without updating apps
# or migrate to an internal ClusterIP service seamlessly

# Common pattern - external API:
apiVersion: v1
kind: Service
metadata:
  name: payment-api
spec:
  type: ExternalName
  externalName: api.stripe.com
  # App code uses: http://payment-api.default.svc.cluster.local`,
    relatedConcepts: ['clusterip', 'coredns', 'endpoint-slice'],
    prerequisites: ['clusterip', 'coredns'],
    difficulty: 'intermediate',
    icon: '🔀',
    color: '#EC4899',
    animationType: 'sequence',
  },
  {
    id: 'headless-service',
    name: 'Headless Service',
    chapter: 5,
    category: 'Networking',
    metaphor: 'Direct Walkway',
    shortDescription:
      'A service with no ClusterIP that returns the IPs of individual pods — for direct pod-to-pod communication.',
    fullDescription: `A Headless Service is created by setting \`clusterIP: None\`. Instead of load balancing to a virtual IP, DNS queries return the IP addresses of all backend pods directly.

**How it differs from ClusterIP:**
- **No virtual IP** — No cluster IP is allocated
- **No load balancing** — Client gets all pod IPs and chooses which to connect to
- **Direct pod access** — DNS returns A records for each pod
- **Stateful identity** — Critical for StatefulSets

**DNS behavior:**

For normal ClusterIP service:
\`\`\`
nslookup myservice
→ 10.96.100.50 (ClusterIP)
\`\`\`

For Headless Service:
\`\`\`
nslookup myservice
→ 10.244.1.10 (pod-1)
→ 10.244.2.15 (pod-2)
→ 10.244.3.20 (pod-3)
\`\`\`

**With StatefulSets:**
Each pod gets a predictable DNS name:
\`\`\`
<pod-name>.<service-name>.<namespace>.svc.cluster.local
mysql-0.mysql-headless.default.svc.cluster.local → 10.244.1.10
mysql-1.mysql-headless.default.svc.cluster.local → 10.244.2.15
\`\`\`

**Use cases:**
- **StatefulSets** — Required for stable network identity
- **Databases** — Direct access to specific replicas (primary vs. replica)
- **Custom load balancing** — Application-level load balancing logic
- **Peer discovery** — Services that need to discover all peers (e.g., Elasticsearch cluster)

Headless services are essential for stateful applications that need direct pod addressing.`,
    visualDescription:
      'Instead of a bus route, there are direct walkways from the harbor entrance to each numbered dock. Visitors can see all docks and walk directly to the one they want.',
    yamlExample: `apiVersion: v1
kind: Service
metadata:
  name: mysql-headless
spec:
  clusterIP: None  # This makes it headless
  selector:
    app: mysql
  ports:
    - protocol: TCP
      port: 3306
      targetPort: 3306

---
# Used with StatefulSet
apiVersion: apps/v1
kind: StatefulSet
metadata:
  name: mysql
spec:
  serviceName: mysql-headless  # Links to headless service
  replicas: 3
  selector:
    matchLabels:
      app: mysql
  template:
    metadata:
      labels:
        app: mysql
    spec:
      containers:
        - name: mysql
          image: mysql:8.0
          ports:
            - containerPort: 3306

# DNS records created:
# mysql-headless.default.svc.cluster.local → [10.244.1.5, 10.244.2.8, 10.244.3.9]
# mysql-0.mysql-headless.default.svc.cluster.local → 10.244.1.5
# mysql-1.mysql-headless.default.svc.cluster.local → 10.244.2.8
# mysql-2.mysql-headless.default.svc.cluster.local → 10.244.3.9

# Connect to specific pod:
# mysql -h mysql-0.mysql-headless -u root -p

# Discover all pods:
# nslookup mysql-headless
# → Returns all pod IPs`,
    relatedConcepts: ['clusterip', 'statefulset', 'coredns', 'endpoint-slice'],
    prerequisites: ['clusterip', 'statefulset'],
    difficulty: 'intermediate',
    icon: '🚶',
    color: '#EC4899',
    animationType: 'sequence',
  },
  {
    id: 'ingress',
    name: 'Ingress',
    chapter: 5,
    category: 'Networking',
    metaphor: 'Grand City Gate',
    shortDescription:
      'HTTP(S) routing rules that route external traffic to internal services based on hostnames and paths.',
    fullDescription: `Ingress exposes HTTP and HTTPS routes from outside the cluster to services within the cluster. It provides URL-based routing, TLS termination, and name-based virtual hosting — all with a single external IP.

**Why use Ingress over LoadBalancer:**
- **Cost savings** — One load balancer for many services (vs. one LB per service)
- **Path-based routing** — Route \`/api\` to one service, \`/web\` to another
- **Host-based routing** — Route \`api.example.com\` vs. \`www.example.com\`
- **TLS termination** — Handle HTTPS at the edge, route HTTP internally
- **Advanced features** — Rate limiting, auth, rewrites, redirects

**How it works:**
1. You define Ingress resources with routing rules
2. An **Ingress Controller** (nginx, traefik, HAProxy) watches for Ingress resources
3. The controller configures itself based on the rules
4. External traffic hits the Ingress Controller
5. Controller routes to appropriate backend services based on rules

**Key features:**
- **Fanout routing** — One domain, multiple paths to different services
- **Name-based virtual hosting** — Multiple domains to different services
- **TLS/SSL** — Automatic certificate management with cert-manager
- **Load balancing** — Built into most controllers
- **Rewrite rules** — Modify URLs before forwarding

**Ingress resource is just the rules** — you need an Ingress Controller to implement them.`,
    visualDescription:
      'A grand city gate with a sophisticated routing system. Signs read different paths: "api.example.com → API dock", "www.example.com/shop → Shop dock", "www.example.com/blog → Blog dock". A guard (controller) reads incoming requests and directs traffic.',
    yamlExample: `apiVersion: networking.k8s.io/v1
kind: Ingress
metadata:
  name: app-ingress
  annotations:
    nginx.ingress.kubernetes.io/rewrite-target: /
    cert-manager.io/cluster-issuer: "letsencrypt-prod"
spec:
  ingressClassName: nginx  # Which controller to use
  tls:
    - hosts:
        - www.example.com
        - api.example.com
      secretName: example-tls  # TLS certificate secret
  rules:
    # Host-based routing
    - host: www.example.com
      http:
        paths:
          - path: /
            pathType: Prefix
            backend:
              service:
                name: frontend-service
                port:
                  number: 80
          - path: /api
            pathType: Prefix
            backend:
              service:
                name: backend-service
                port:
                  number: 8080

    # Different host, different service
    - host: api.example.com
      http:
        paths:
          - path: /
            pathType: Prefix
            backend:
              service:
                name: api-service
                port:
                  number: 3000

# Routing examples:
# https://www.example.com/      → frontend-service:80
# https://www.example.com/api   → backend-service:8080
# https://api.example.com/      → api-service:3000`,
    relatedConcepts: ['ingress-controller', 'gateway-api', 'clusterip', 'loadbalancer'],
    prerequisites: ['clusterip', 'nodeport'],
    difficulty: 'intermediate',
    icon: '🏛️',
    color: '#EC4899',
    animationType: 'sequence',
  },
  {
    id: 'ingress-controller',
    name: 'Ingress Controller',
    chapter: 5,
    category: 'Networking',
    metaphor: 'Gate Guard',
    shortDescription:
      'The actual implementation that reads Ingress rules and routes traffic — nginx, Traefik, HAProxy, etc.',
    fullDescription: `An Ingress Controller is the component that actually implements Ingress rules. The Ingress resource is just configuration — the controller is the software that does the routing.

**How it works:**
1. Deployed as a Deployment or DaemonSet in your cluster
2. Watches for Ingress resources via Kubernetes API
3. Configures itself dynamically based on Ingress rules
4. Usually exposed via LoadBalancer or NodePort service
5. Handles incoming HTTP(S) traffic and routes to backend services

**Popular Ingress Controllers:**

| Controller | Pros | Use Case |
|------------|------|----------|
| **NGINX Ingress** | Most popular, feature-rich, battle-tested | General purpose |
| **Traefik** | Modern, auto-discovery, native Let's Encrypt | Cloud-native apps |
| **HAProxy** | High performance, enterprise features | High-throughput scenarios |
| **Contour** | Envoy-based, modern architecture | Service mesh integration |
| **AWS ALB** | Native AWS integration, WAF support | AWS-specific deployments |
| **GCE Ingress** | Native GCP integration | GCP-specific deployments |

**Controller-specific features:**
- **Rate limiting** — Protect against abuse
- **Authentication** — OAuth, basic auth, JWT validation
- **Request/response modification** — Headers, rewrites, redirects
- **Observability** — Metrics, access logs, tracing
- **Circuit breaking** — Fail fast on backend issues
- **Canary deployments** — Gradual traffic shifts

You must install an Ingress Controller separately — Kubernetes doesn't provide one by default.`,
    visualDescription:
      'A uniformed guard stationed at the grand city gate. The guard holds a rulebook (Ingress resources) and directs each arriving visitor to the correct internal destination based on their request.',
    yamlExample: `# Install NGINX Ingress Controller
# kubectl apply -f https://raw.githubusercontent.com/kubernetes/ingress-nginx/controller-v1.8.1/deploy/static/provider/cloud/deploy.yaml

# After installation, check:
# kubectl get pods -n ingress-nginx
# NAME                                        READY   STATUS
# ingress-nginx-controller-abc123-xyz         1/1     Running

# kubectl get svc -n ingress-nginx
# NAME                                 TYPE           EXTERNAL-IP
# ingress-nginx-controller             LoadBalancer   a1b2c3.elb.aws.com

# Controller configuration via ConfigMap:
apiVersion: v1
kind: ConfigMap
metadata:
  name: ingress-nginx-controller
  namespace: ingress-nginx
data:
  # Global controller settings
  proxy-body-size: "50m"
  proxy-connect-timeout: "30"
  use-forwarded-headers: "true"
  enable-modsecurity: "true"
  enable-owasp-modsecurity-crs: "true"

# Ingress using specific controller:
apiVersion: networking.k8s.io/v1
kind: Ingress
metadata:
  name: my-ingress
  annotations:
    # NGINX-specific annotations
    nginx.ingress.kubernetes.io/rate-limit: "10"
    nginx.ingress.kubernetes.io/ssl-redirect: "true"
spec:
  ingressClassName: nginx  # Use nginx controller
  rules:
    - host: example.com
      http:
        paths:
          - path: /
            pathType: Prefix
            backend:
              service:
                name: web-service
                port:
                  number: 80

# Monitor controller logs:
# kubectl logs -n ingress-nginx deployment/ingress-nginx-controller -f`,
    relatedConcepts: ['ingress', 'gateway-api', 'loadbalancer'],
    prerequisites: ['ingress', 'clusterip'],
    difficulty: 'intermediate',
    icon: '💂',
    color: '#EC4899',
    animationType: 'sequence',
  },
  {
    id: 'gateway-api',
    name: 'Gateway API',
    chapter: 5,
    category: 'Networking',
    metaphor: 'Multi-Lane Toll Plaza',
    shortDescription:
      'The modern evolution of Ingress with role-oriented APIs — more expressive routing, traffic splitting, and multi-protocol support.',
    fullDescription: `Gateway API is the next-generation replacement for Ingress, providing more expressive, extensible, and role-oriented APIs for configuring load balancing and traffic routing.

**Why Gateway API over Ingress:**
- **Role-oriented** — Separates infrastructure (Gateway) from routing (HTTPRoute)
- **More expressive** — Header matching, query params, weighted traffic splits
- **Multi-protocol** — HTTP, HTTPS, gRPC, TCP, UDP, TLS
- **Typed routes** — HTTPRoute, TCPRoute, TLSRoute, GRPCRoute
- **Better extensibility** — Custom resources without annotations
- **Traffic splitting** — Canary deployments, A/B testing built-in

**Key resources:**

| Resource | Owner | Purpose |
|----------|-------|---------|
| **GatewayClass** | Cluster Admin | Defines which controller implementation to use |
| **Gateway** | Platform Team | Configures listener ports, TLS, hostnames |
| **HTTPRoute** | App Developers | Defines routing rules for applications |

**Architecture:**
\`\`\`
GatewayClass (controller type)
    ↓
Gateway (ports, TLS, domains)
    ↓
HTTPRoute (routing rules)
    ↓
Services (backends)
\`\`\`

**Advanced features:**
- **Weighted traffic splitting** — 90% to v1, 10% to v2
- **Header-based routing** — Route based on custom headers
- **Redirect and rewrite** — Built-in, no annotations needed
- **Cross-namespace routing** — Route from one namespace to services in another
- **Request mirroring** — Duplicate traffic for testing

Gateway API is production-ready and supported by major implementations: NGINX, Istio, Envoy Gateway, Traefik, Kong.`,
    visualDescription:
      'A modern multi-lane toll plaza with sophisticated routing. Different lanes (protocols) lead to different areas. Electronic signs dynamically adjust lane assignments based on traffic conditions and rules.',
    yamlExample: `# 1. GatewayClass (usually pre-installed by admin)
apiVersion: gateway.networking.k8s.io/v1beta1
kind: GatewayClass
metadata:
  name: nginx
spec:
  controllerName: nginx.org/gateway-controller

---
# 2. Gateway (infrastructure configuration)
apiVersion: gateway.networking.k8s.io/v1beta1
kind: Gateway
metadata:
  name: production-gateway
  namespace: infra
spec:
  gatewayClassName: nginx
  listeners:
    - name: http
      protocol: HTTP
      port: 80
      hostname: "*.example.com"
    - name: https
      protocol: HTTPS
      port: 443
      hostname: "*.example.com"
      tls:
        certificateRefs:
          - name: example-tls

---
# 3. HTTPRoute (application routing)
apiVersion: gateway.networking.k8s.io/v1beta1
kind: HTTPRoute
metadata:
  name: app-route
  namespace: production
spec:
  parentRefs:
    - name: production-gateway
      namespace: infra
  hostnames:
    - "api.example.com"
  rules:
    # Canary deployment with weighted traffic split
    - matches:
        - path:
            type: PathPrefix
            value: /api/v2
      backendRefs:
        - name: api-v2
          port: 8080
          weight: 90  # 90% to v2
        - name: api-v2-canary
          port: 8080
          weight: 10  # 10% to canary

    # Header-based routing
    - matches:
        - headers:
            - name: X-User-Type
              value: premium
          path:
            type: PathPrefix
            value: /api
      backendRefs:
        - name: api-premium
          port: 8080

    # Default route
    - backendRefs:
        - name: api-service
          port: 8080`,
    relatedConcepts: ['ingress', 'ingress-controller', 'clusterip'],
    prerequisites: ['ingress', 'clusterip'],
    difficulty: 'advanced',
    icon: '🛣️',
    color: '#EC4899',
    animationType: 'sequence',
  },
  {
    id: 'network-policy',
    name: 'NetworkPolicy',
    chapter: 5,
    category: 'Networking',
    metaphor: 'Security Barrier',
    shortDescription:
      'Firewall rules that control which pods can communicate with each other — essential for zero-trust security.',
    fullDescription: `NetworkPolicy is Kubernetes' firewall that controls traffic between pods. By default, all pods can communicate with all other pods — NetworkPolicies restrict this to implement security boundaries.

**Default behavior without NetworkPolicy:**
- All pods can communicate with all other pods
- All pods can reach the internet
- All external traffic can reach exposed services

**With NetworkPolicy:**
You define allow-lists (not deny-lists) for:
- **Ingress** — Which pods/namespaces/IPs can send traffic to selected pods
- **Egress** — Which pods/namespaces/IPs selected pods can send traffic to

**Important: CNI requirement**
NetworkPolicies require a network plugin that supports them:
- **Supported:** Calico, Cilium, Weave Net, Antrea, Romana
- **Not supported:** Flannel (basic mode), default Docker bridge

**Policy types:**
- **podSelector** — Select which pods the policy applies to
- **ingress rules** — What incoming traffic is allowed
- **egress rules** — What outgoing traffic is allowed
- **namespaceSelector** — Allow traffic from specific namespaces
- **ipBlock** — Allow traffic from specific CIDR ranges

**Common patterns:**
- **Default deny all** — Block all traffic, then allow specific flows
- **Namespace isolation** — Prevent cross-namespace communication
- **Database protection** — Only allow specific app pods to access DB
- **Egress filtering** — Restrict external API access

NetworkPolicies are additive — multiple policies combine to allow traffic.`,
    visualDescription:
      'Security barriers erected between different districts of the harbor. Only authorized traffic with proper credentials can pass through checkpoints. Guards check both incoming (ingress) and outgoing (egress) traffic.',
    yamlExample: `# 1. Default deny all ingress traffic
apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: default-deny-ingress
  namespace: production
spec:
  podSelector: {}  # Applies to all pods in namespace
  policyTypes:
    - Ingress
  # No ingress rules = deny all

---
# 2. Allow specific ingress from frontend to backend
apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: backend-allow-frontend
  namespace: production
spec:
  podSelector:
    matchLabels:
      app: backend
  policyTypes:
    - Ingress
  ingress:
    # Allow from frontend pods
    - from:
        - podSelector:
            matchLabels:
              app: frontend
      ports:
        - protocol: TCP
          port: 8080

---
# 3. Database isolation (multiple sources)
apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: db-isolation
  namespace: production
spec:
  podSelector:
    matchLabels:
      app: database
  policyTypes:
    - Ingress
    - Egress
  ingress:
    # Allow from backend in same namespace
    - from:
        - podSelector:
            matchLabels:
              app: backend
    # Allow from admin namespace
    - from:
        - namespaceSelector:
            matchLabels:
              name: admin
      ports:
        - protocol: TCP
          port: 5432
  egress:
    # Allow DNS
    - to:
        - namespaceSelector:
            matchLabels:
              name: kube-system
      ports:
        - protocol: UDP
          port: 53

---
# 4. Restrict egress to specific external IPs
apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: allow-external-api
spec:
  podSelector:
    matchLabels:
      app: payment-service
  policyTypes:
    - Egress
  egress:
    # Allow only to Stripe API
    - to:
        - ipBlock:
            cidr: 54.187.174.169/32
      ports:
        - protocol: TCP
          port: 443`,
    relatedConcepts: ['pod', 'label-selector', 'namespace'],
    prerequisites: ['pod', 'label-selector', 'clusterip'],
    difficulty: 'intermediate',
    icon: '🚧',
    color: '#EC4899',
    animationType: 'sequence',
  },
  {
    id: 'coredns',
    name: 'CoreDNS',
    chapter: 5,
    category: 'Networking',
    metaphor: 'City Directory',
    shortDescription:
      'The DNS server for Kubernetes that resolves service names to IPs — enables service discovery by name.',
    fullDescription: `CoreDNS is the default DNS server in Kubernetes. It provides service discovery by translating service names into IP addresses, allowing pods to communicate using friendly names instead of IPs.

**DNS naming convention:**
\`\`\`
<service-name>.<namespace>.svc.<cluster-domain>
\`\`\`

**Default resolution:**
- **Same namespace:** \`service-name\` resolves automatically
- **Different namespace:** \`service-name.namespace\` or full name
- **Cluster domain:** Usually \`cluster.local\` (configurable)

**How it works:**
1. Pod makes DNS query (e.g., \`backend-service\`)
2. Query goes to CoreDNS pod(s) in \`kube-system\` namespace
3. CoreDNS checks Kubernetes API for matching service
4. Returns ClusterIP or pod IPs (for headless services)
5. Pod connects to the resolved IP

**DNS records created:**

For **ClusterIP** services:
\`\`\`
backend.default.svc.cluster.local → 10.96.100.50 (A record)
\`\`\`

For **Headless** services:
\`\`\`
mysql.default.svc.cluster.local → 10.244.1.5, 10.244.2.8 (multiple A records)
mysql-0.mysql.default.svc.cluster.local → 10.244.1.5 (pod-specific)
\`\`\`

**Configuration:**
CoreDNS is configured via a ConfigMap in the \`kube-system\` namespace. You can customize:
- Upstream DNS servers
- Custom domain resolution
- DNS caching behavior
- Logging and metrics
- Conditional forwarding

**Common customizations:**
- Forward specific domains to external DNS
- Add custom DNS entries
- Configure search domains
- Enable query logging for debugging`,
    visualDescription:
      'A large directory board in the city center (like a GPS system). When anyone asks for a destination by name, the directory instantly provides the current address (IP). The directory is constantly updated as services move.',
    yamlExample: `# CoreDNS runs as Deployment in kube-system
# kubectl get deployment -n kube-system coredns
# NAME      READY   UP-TO-DATE   AVAILABLE
# coredns   2/2     2            2

# CoreDNS ConfigMap configuration:
apiVersion: v1
kind: ConfigMap
metadata:
  name: coredns
  namespace: kube-system
data:
  Corefile: |
    .:53 {
        errors
        health {
           lameduck 5s
        }
        ready
        # Kubernetes plugin for service discovery
        kubernetes cluster.local in-addr.arpa ip6.arpa {
           pods insecure
           fallthrough in-addr.arpa ip6.arpa
           ttl 30
        }
        # Prometheus metrics
        prometheus :9153
        # Forward non-cluster DNS to upstream
        forward . /etc/resolv.conf {
           max_concurrent 1000
        }
        # Caching
        cache 30
        loop
        reload
        loadbalance
    }

    # Custom domain forwarding
    example.com:53 {
        errors
        cache 30
        forward . 8.8.8.8 1.1.1.1
    }

# Testing DNS resolution from a pod:
# kubectl run -it --rm debug --image=busybox --restart=Never -- sh
# nslookup kubernetes
# nslookup backend-service
# nslookup backend-service.default
# nslookup backend-service.default.svc.cluster.local

# DNS search domains (automatically added to pods):
# apiVersion: v1
# kind: Pod
# spec:
#   dnsPolicy: ClusterFirst  # default
#   dnsConfig:
#     searches:
#       - default.svc.cluster.local
#       - svc.cluster.local
#       - cluster.local

# Pod /etc/resolv.conf:
# nameserver 10.96.0.10  # CoreDNS ClusterIP
# search default.svc.cluster.local svc.cluster.local cluster.local
# options ndots:5`,
    relatedConcepts: ['clusterip', 'headless-service', 'externalname'],
    prerequisites: ['clusterip', 'pod'],
    difficulty: 'intermediate',
    icon: '📖',
    color: '#EC4899',
    animationType: 'sequence',
  },
  {
    id: 'endpoint-slice',
    name: 'EndpointSlice',
    chapter: 5,
    category: 'Networking',
    metaphor: 'Route Map Updates',
    shortDescription:
      'Scalable mapping of service to pod IPs — replaces the older Endpoints object with better performance for large clusters.',
    fullDescription: `EndpointSlice is a scalable way to track the network endpoints (pod IPs) that back a Service. It's the modern replacement for the Endpoints object, designed to scale to thousands of endpoints.

**Why EndpointSlice over Endpoints:**
- **Scalability** — Splits endpoints into multiple slices (max 100 per slice by default)
- **Efficiency** — Only changed slices are updated, not the entire list
- **Dual-stack** — Better support for IPv4/IPv6
- **Topology** — Includes zone and node information for topology-aware routing

**How it works:**
1. When you create a Service with a selector, the control plane creates EndpointSlices
2. As pods are added/removed/updated, EndpointSlices are updated
3. kube-proxy watches EndpointSlices to update iptables/IPVS rules
4. Multiple slices are created if endpoints exceed the slice size limit

**Structure:**
Each EndpointSlice contains:
- **addressType** — IPv4, IPv6, or FQDN
- **endpoints** — List of pod IPs, readiness, topology info
- **ports** — Port numbers and protocols

**Comparison:**

| Feature | Endpoints (legacy) | EndpointSlice |
|---------|-------------------|---------------|
| Max endpoints | Limited (~5000) | Unlimited (sharded) |
| Update efficiency | Entire object | Only changed slices |
| API calls | O(n) | O(n/100) |
| Topology info | No | Yes (zone, node) |

**Automatic creation:**
You rarely create EndpointSlices manually — they're automatically generated when you create a Service with a selector.`,
    visualDescription:
      'A map display showing which routes (services) connect to which docks (pods). The map is divided into sheets (slices) that update independently. When a dock is added or removed, only the relevant sheet updates, not the entire wall map.',
    yamlExample: `# EndpointSlices are usually auto-generated, but here's the structure:
apiVersion: discovery.k8s.io/v1
kind: EndpointSlice
metadata:
  name: backend-service-abcd  # Auto-generated
  namespace: default
  labels:
    kubernetes.io/service-name: backend-service
addressType: IPv4
ports:
  - name: http
    protocol: TCP
    port: 8080
endpoints:
  - addresses:
      - "10.244.1.5"
    conditions:
      ready: true
      serving: true
      terminating: false
    nodeName: worker-1
    zone: us-west-2a
    targetRef:
      kind: Pod
      name: backend-1
      namespace: default

  - addresses:
      - "10.244.2.8"
    conditions:
      ready: true
      serving: true
      terminating: false
    nodeName: worker-2
    zone: us-west-2b
    targetRef:
      kind: Pod
      name: backend-2

# View EndpointSlices for a service:
# kubectl get endpointslices -l kubernetes.io/service-name=backend-service

# Detailed view:
# kubectl describe endpointslice backend-service-abcd

# Compare with legacy Endpoints:
# kubectl get endpoints backend-service
# NAME              ENDPOINTS                           AGE
# backend-service   10.244.1.5:8080,10.244.2.8:8080    5m

# EndpointSlice sharding (large service with 250 backends):
# backend-service-abcd (endpoints 1-100)
# backend-service-efgh (endpoints 101-200)
# backend-service-ijkl (endpoints 201-250)

# Manual creation (advanced use case):
apiVersion: discovery.k8s.io/v1
kind: EndpointSlice
metadata:
  name: custom-external-endpoints
  namespace: default
  labels:
    kubernetes.io/service-name: external-api
addressType: IPv4
ports:
  - name: https
    protocol: TCP
    port: 443
endpoints:
  - addresses:
      - "203.0.113.1"
    conditions:
      ready: true`,
    relatedConcepts: ['clusterip', 'headless-service', 'coredns'],
    prerequisites: ['clusterip', 'pod'],
    difficulty: 'advanced',
    icon: '🗺️',
    color: '#EC4899',
    animationType: 'sequence',
  },
];
