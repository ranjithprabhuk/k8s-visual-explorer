import type { Concept } from '@/types/concept';

export const ch10Concepts: Concept[] = [
  {
    id: 'liveness-probe',
    name: 'Liveness Probe',
    category: 'Observability',
    chapter: 10,
    difficulty: 'beginner',
    icon: '💓',
    color: '#A855F7',
    metaphor: 'Doctor checking if the container is still alive',
    shortDescription: 'Health checks that restart unhealthy containers automatically',
    fullDescription: `**Liveness probes** are periodic health checks that Kubernetes performs to determine if a container is still running properly. Think of them as a doctor making regular house calls to check if a patient is alive and responsive.

When a liveness probe fails repeatedly (based on the configured failure threshold), Kubernetes assumes the container is stuck or deadlocked and automatically restarts it. This is crucial for recovering from situations where an application hangs but the process hasn't crashed.

**Common probe configurations include:**
- HTTP GET requests to a health endpoint
- TCP socket checks to verify a port is open
- Command execution inside the container to check status
- Initial delay to wait for startup before checking
- Period between checks and timeout for each check

**Liveness probes should check internal health**, not external dependencies. If your database is down, that shouldn't fail the liveness probe - use readiness probes for that. The liveness probe answers: "Is this container fundamentally broken and needs restarting?"`,
    yamlExample: `apiVersion: v1
kind: Pod
metadata:
  name: liveness-demo
spec:
  containers:
  - name: app
    image: myapp:1.0
    livenessProbe:
      httpGet:
        path: /healthz
        port: 8080
      initialDelaySeconds: 15
      periodSeconds: 10
      timeoutSeconds: 1
      failureThreshold: 3`,
    relatedConcepts: ['readiness-probe', 'startup-probe', 'probe-types'],
    prerequisites: ['pods', 'containers'],
    visualDescription: 'A doctor character periodically visits a container, checking its vital signs with a stethoscope. When the check succeeds, a green checkmark appears. After multiple failed checks, the container is restarted with a reset animation.',
    animationType: 'sequence',
  },
  {
    id: 'readiness-probe',
    name: 'Readiness Probe',
    category: 'Observability',
    chapter: 10,
    difficulty: 'beginner',
    icon: '✅',
    color: '#A855F7',
    metaphor: 'Inspector checking if ready to receive traffic',
    shortDescription: 'Health checks that determine if a container should receive traffic',
    fullDescription: `**Readiness probes** tell Kubernetes whether a container is ready to serve traffic. Unlike liveness probes that restart unhealthy containers, readiness probes simply remove containers from service endpoints until they recover.

Think of it as a restaurant inspector checking if a kitchen is ready to serve customers. If the kitchen isn't ready (still warming up ovens, waiting for deliveries), the inspector tells the host not to seat customers there yet. Once ready, customers can flow in.

**Readiness probes are perfect for:**
- Waiting for database connections to be established
- Loading large configuration files or caches
- Performing warmup operations before serving traffic
- Temporarily removing pods during maintenance
- Graceful deployment rollouts with zero downtime

**The key difference from liveness probes**: failing readiness removes the pod from load balancers but doesn't restart it. This allows containers to recover gracefully without the overhead of restarting. When the probe succeeds again, traffic automatically resumes.`,
    yamlExample: `apiVersion: v1
kind: Pod
metadata:
  name: readiness-demo
spec:
  containers:
  - name: app
    image: myapp:1.0
    readinessProbe:
      httpGet:
        path: /ready
        port: 8080
      initialDelaySeconds: 5
      periodSeconds: 5
      successThreshold: 1
      failureThreshold: 3`,
    relatedConcepts: ['liveness-probe', 'services', 'endpoints'],
    prerequisites: ['pods', 'services'],
    visualDescription: 'An inspector with a clipboard checks a container. When ready, the container is connected to a service endpoint and receives traffic (shown as flowing packets). When not ready, the connection is severed and traffic stops flowing.',
    animationType: 'sequence',
  },
  {
    id: 'startup-probe',
    name: 'Startup Probe',
    category: 'Observability',
    chapter: 10,
    difficulty: 'intermediate',
    icon: '🔄',
    color: '#A855F7',
    metaphor: 'Initial systems check during boot sequence',
    shortDescription: 'Special probe that gives slow-starting containers more time to initialize',
    fullDescription: `**Startup probes** solve a specific problem: some applications take a long time to start up, but once running, they should be checked frequently for health. Before startup probes, you had to choose between long liveness probe delays (slow failure detection) or short delays (premature restarts during startup).

Think of it as a separate boot-up checklist that gives your application more patience during the critical startup phase. Once the startup probe succeeds, it hands off to the liveness and readiness probes for ongoing monitoring.

**Startup probes are essential for:**
- Applications with slow initialization (loading large datasets, warming caches)
- Legacy applications being migrated to Kubernetes
- Containers that need to perform extensive setup
- Applications with unpredictable startup times

**How it works:** While the startup probe is running, liveness and readiness probes are disabled. The startup probe can have a much longer failure threshold (e.g., 30 attempts with 10-second periods = 5 minutes to start). Once the startup probe succeeds once, it never runs again, and the regular probes take over with their faster check intervals.`,
    yamlExample: `apiVersion: v1
kind: Pod
metadata:
  name: startup-demo
spec:
  containers:
  - name: slow-app
    image: legacy-app:1.0
    startupProbe:
      httpGet:
        path: /healthz
        port: 8080
      periodSeconds: 10
      failureThreshold: 30  # 5 minutes total
    livenessProbe:
      httpGet:
        path: /healthz
        port: 8080
      periodSeconds: 10
      failureThreshold: 3`,
    relatedConcepts: ['liveness-probe', 'readiness-probe', 'init-containers'],
    prerequisites: ['pods', 'liveness-probe'],
    visualDescription: 'A slow-starting container shows a progress bar during initialization. A patient startup probe checks periodically with a long timeout. Once startup succeeds, it fades away and faster liveness/readiness probes take over with more frequent checks.',
    animationType: 'sequence',
  },
  {
    id: 'probe-types',
    name: 'Probe Types',
    category: 'Observability',
    chapter: 10,
    difficulty: 'intermediate',
    icon: '🔬',
    color: '#A855F7',
    metaphor: 'Different inspection methods for different scenarios',
    shortDescription: 'Four ways to check container health: HTTP, TCP, Exec, and gRPC',
    fullDescription: `**Kubernetes supports four probe types**, each suited for different application architectures and health check requirements. Choosing the right probe type ensures accurate health detection with minimal overhead.

**HTTP GET Probe** makes an HTTP request to a specified path and port. The probe succeeds if the response code is between 200 and 399. This is the most common probe type for web applications and REST APIs. You can add custom headers for authentication or routing.

**TCP Socket Probe** attempts to open a TCP connection to a specified port. If the connection succeeds, the probe passes. This is perfect for non-HTTP services like databases, message queues, or gRPC services where you just need to verify the port is listening.

**Exec Probe** runs a command inside the container. The probe succeeds if the command exits with status code 0. This is the most flexible option, allowing custom health check logic, but it has higher overhead since it spawns a process for each check.

**gRPC Probe** performs a gRPC health check against a specified port. The application must implement the gRPC health checking protocol. This is ideal for microservices architectures using gRPC for communication, providing native protocol support without HTTP translation overhead.`,
    yamlExample: `# HTTP Probe
httpGet:
  path: /healthz
  port: 8080
  httpHeaders:
  - name: X-Custom-Header
    value: Value

# TCP Probe
tcpSocket:
  port: 3306

# Exec Probe
exec:
  command:
  - cat
  - /tmp/healthy

# gRPC Probe
grpc:
  port: 50051
  service: myservice`,
    relatedConcepts: ['liveness-probe', 'readiness-probe', 'startup-probe'],
    prerequisites: ['pods', 'containers'],
    visualDescription: 'Four containers side by side, each with a different probe type checking its health. HTTP shows a GET request with response code. TCP shows a socket connection. Exec shows a command running. gRPC shows a health check protocol exchange.',
    animationType: 'sequence',
  },
  {
    id: 'metrics-server',
    name: 'Metrics Server',
    category: 'Observability',
    chapter: 10,
    difficulty: 'intermediate',
    icon: '📊',
    color: '#A855F7',
    metaphor: 'Central dashboard with real-time performance gauges',
    shortDescription: 'Lightweight cluster-wide metrics aggregation for CPU and memory',
    fullDescription: `**Metrics Server** is a cluster-wide aggregator of resource metrics that collects CPU and memory usage from all nodes and pods. It provides the data source for horizontal pod autoscaling, vertical pod autoscaling, and the kubectl top command.

Think of it as a lightweight monitoring dashboard that continuously polls every node in your cluster, collecting real-time performance metrics. Unlike full monitoring solutions like Prometheus, Metrics Server only keeps recent data in memory and focuses solely on current resource utilization.

**Metrics Server enables critical functionality:**
- Horizontal Pod Autoscaler (HPA) uses CPU/memory metrics to scale pods
- Vertical Pod Autoscaler (VPA) uses metrics to recommend resource requests
- kubectl top nodes and kubectl top pods commands show current usage
- Cluster administrators can identify resource bottlenecks

**How it works:** Metrics Server queries each node's kubelet for cAdvisor metrics every 60 seconds by default. It aggregates this data and exposes it through the Metrics API. The data is stored in memory only, with no historical persistence - for long-term metrics storage and analysis, you need Prometheus or similar tools.

**Common deployment:** Most managed Kubernetes services include Metrics Server by default. For self-hosted clusters, it's typically installed as a cluster add-on using a single kubectl apply command.`,
    yamlExample: `# Installing Metrics Server
kubectl apply -f https://github.com/kubernetes-sigs/metrics-server/releases/latest/download/components.yaml

# Viewing metrics
kubectl top nodes
kubectl top pods -A

# HPA using metrics
apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: app-hpa
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: myapp
  minReplicas: 2
  maxReplicas: 10
  metrics:
  - type: Resource
    resource:
      name: cpu
      target:
        type: Utilization
        averageUtilization: 70`,
    relatedConcepts: ['hpa', 'resource-limits', 'prometheus'],
    prerequisites: ['pods', 'deployments', 'nodes'],
    visualDescription: 'A central dashboard displays live gauges for CPU and memory usage across multiple nodes and pods. Metrics Server appears as a collector gathering data from each node via arrows, then feeding it to autoscalers and monitoring tools.',
    animationType: 'sequence',
  },
  {
    id: 'events',
    name: 'Events',
    category: 'Observability',
    chapter: 10,
    difficulty: 'beginner',
    icon: '📰',
    color: '#A855F7',
    metaphor: 'Scrolling newspaper ticker of cluster activities',
    shortDescription: 'Timestamped log of significant cluster state changes and actions',
    fullDescription: `**Kubernetes Events** are timestamped records of state changes and actions happening in your cluster. They provide a detailed audit trail of what happened, when, and why - essential for troubleshooting and understanding cluster behavior.

Events are like a news ticker constantly scrolling with updates: "Pod created", "Container started", "Image pulled", "Volume mounted", "Scheduling failed", "Node not ready". Each event includes a type (Normal or Warning), reason, message, and timestamps.

**Events are generated by many components:**
- Scheduler records pod placement decisions
- Kubelet reports container lifecycle changes
- Controllers announce reconciliation actions
- Node controller reports node status changes
- Custom controllers can create their own events

**Common event types you'll see:**
- **Normal events**: Successful operations like pod creation, image pulls, volume mounts
- **Warning events**: Issues like failed scheduling, image pull errors, probe failures, resource constraints

**Important limitation:** Events are ephemeral and automatically deleted after 1 hour by default. For long-term audit trails, you need to export events to external logging systems. Tools like event-exporter can ship events to Elasticsearch, Stackdriver, or other sinks.`,
    yamlExample: `# View recent events
kubectl get events --sort-by=.metadata.creationTimestamp

# Watch events in real-time
kubectl get events --watch

# Events for a specific pod
kubectl describe pod mypod

# Example event output:
# LAST SEEN   TYPE      REASON              MESSAGE
# 2m          Normal    Scheduled           Successfully assigned default/mypod to node1
# 2m          Normal    Pulling             Pulling image "nginx:1.21"
# 2m          Normal    Pulled              Successfully pulled image
# 1m          Normal    Created             Created container nginx
# 1m          Normal    Started             Started container nginx
# 30s         Warning   Unhealthy           Liveness probe failed: HTTP probe failed`,
    relatedConcepts: ['logging', 'kubectl', 'troubleshooting'],
    prerequisites: ['pods', 'nodes'],
    visualDescription: 'A scrolling ticker displays events as they occur in the cluster. Normal events appear in blue, Warning events in yellow. Each event shows an icon, timestamp, component, and message. Events fade and disappear after their 1-hour TTL.',
    animationType: 'sequence',
  },
  {
    id: 'logging',
    name: 'Logging',
    category: 'Observability',
    chapter: 10,
    difficulty: 'intermediate',
    icon: '📝',
    color: '#A855F7',
    metaphor: 'Container logbooks captured and organized',
    shortDescription: 'Collecting, aggregating, and analyzing container logs at scale',
    fullDescription: `**Logging in Kubernetes** involves capturing and aggregating stdout/stderr output from all containers across your cluster. Unlike traditional servers where logs are written to files, containerized applications write to standard output streams that Kubernetes captures automatically.

Think of each container as writing in its own logbook. Kubernetes collects all these logbooks, timestamps them, labels them with metadata (pod name, namespace, labels), and makes them available for querying and analysis. This is crucial for debugging, monitoring, and compliance.

**Three logging patterns in Kubernetes:**

**Node-level logging** (simplest): Container logs are captured by the container runtime and stored on the node's filesystem. You can view them with kubectl logs, but they're lost if the node fails or pods are deleted. Logs are automatically rotated to prevent disk space issues.

**Sidecar pattern** (flexible): Deploy a dedicated logging container alongside your application container. The sidecar reads log files and forwards them to a central logging backend. This works well for applications that write to files instead of stdout, or when you need preprocessing.

**Cluster-level logging** (recommended): Deploy a DaemonSet (like Fluentd, Fluent Bit, or Filebeat) on every node to collect all container logs and ship them to a centralized system like Elasticsearch, Loki, or CloudWatch. This provides durability, searchability, and correlation across services.`,
    yamlExample: `# View container logs
kubectl logs mypod
kubectl logs mypod -c container-name
kubectl logs -f mypod  # Follow logs

# Previous container logs (after restart)
kubectl logs mypod --previous

# Logs from all pods in a deployment
kubectl logs -l app=myapp --tail=100

# Sidecar logging pattern
apiVersion: v1
kind: Pod
metadata:
  name: app-with-sidecar
spec:
  containers:
  - name: app
    image: myapp:1.0
    volumeMounts:
    - name: log-volume
      mountPath: /var/log
  - name: log-forwarder
    image: fluent/fluent-bit:2.0
    volumeMounts:
    - name: log-volume
      mountPath: /var/log
  volumes:
  - name: log-volume
    emptyDir: {}`,
    relatedConcepts: ['events', 'distributed-tracing', 'daemonset'],
    prerequisites: ['pods', 'containers'],
    visualDescription: 'Containers write to stdout/stderr logbooks. A sidecar container collects logs from a shared volume. A DaemonSet on the node gathers logs from all containers and forwards them to a central logging system (Elasticsearch cluster). Shows the complete flow from application to storage.',
    animationType: 'sequence',
  },
  {
    id: 'distributed-tracing',
    name: 'Distributed Tracing',
    category: 'Observability',
    chapter: 10,
    difficulty: 'advanced',
    icon: '🔗',
    color: '#A855F7',
    metaphor: 'Following a request journey across multiple services',
    shortDescription: 'Track request flow and timing across microservices with trace IDs',
    fullDescription: `**Distributed tracing** tracks individual requests as they flow through multiple services in a microservices architecture. It answers critical questions: Which services did this request touch? Where did it spend time? Where did it fail? Without tracing, debugging performance issues in distributed systems is nearly impossible.

Think of it as attaching a GPS tracker to each customer request. As the request travels from the frontend to API gateway to authentication service to database and back, the trace records every stop, how long it spent there, and any errors encountered. You can visualize the entire journey on a timeline.

**Key concepts in distributed tracing:**

**Traces** represent the complete journey of a request through your system. Each trace has a unique ID that follows the request everywhere.

**Spans** are individual operations within a trace - a single service call, database query, or function execution. Spans have parent-child relationships showing the call hierarchy. Each span records start time, duration, service name, operation name, and metadata (tags and logs).

**Context propagation** is how trace IDs are passed between services. When Service A calls Service B, it includes the trace ID in HTTP headers (like X-Trace-Id). Service B continues the trace with a new child span. This requires instrumentation in your application code or service mesh.

**Popular tracing systems:** Jaeger, Zipkin, AWS X-Ray, Google Cloud Trace. Most follow the OpenTelemetry standard for instrumentation, making it easier to switch backends without changing application code.`,
    yamlExample: `# OpenTelemetry instrumentation example
apiVersion: v1
kind: ConfigMap
metadata:
  name: otel-collector-config
data:
  config.yaml: |
    receivers:
      otlp:
        protocols:
          grpc:
            endpoint: 0.0.0.0:4317
    exporters:
      jaeger:
        endpoint: jaeger:14250
    service:
      pipelines:
        traces:
          receivers: [otlp]
          exporters: [jaeger]
---
# Application with tracing
apiVersion: apps/v1
kind: Deployment
metadata:
  name: frontend
spec:
  template:
    spec:
      containers:
      - name: app
        image: myapp:1.0
        env:
        - name: OTEL_EXPORTER_OTLP_ENDPOINT
          value: http://otel-collector:4317
        - name: OTEL_SERVICE_NAME
          value: frontend`,
    relatedConcepts: ['logging', 'metrics-server', 'service-mesh'],
    prerequisites: ['services', 'deployments', 'microservices'],
    visualDescription: 'A request enters a frontend service (span 1), which calls an API service (span 2), which queries a database (span 3). Each span shows as a horizontal bar with timing. A unique trace ID connects all spans. The visualization shows the complete request timeline with nested spans and total duration.',
    animationType: 'sequence',
  }
];
