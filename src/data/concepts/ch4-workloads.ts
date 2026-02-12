import type { Concept } from '@/types/concept';

export const ch4Concepts: Concept[] = [
  {
    id: 'deployment',
    name: 'Deployment',
    chapter: 4,
    category: 'Workloads',
    metaphor: 'Shipping Company',
    shortDescription:
      'Manages ReplicaSets to provide declarative updates, rolling upgrades, and rollbacks for your pods.',
    fullDescription: `A Deployment provides declarative updates for Pods and ReplicaSets. You describe a desired state in a Deployment, and the Deployment controller changes the actual state to match at a controlled rate.

The Deployment manages a hierarchy:
**Deployment → ReplicaSet → Pods**

When you update a Deployment (e.g., change the container image), it creates a new ReplicaSet and gradually scales it up while scaling the old one down. This is the rolling update strategy.

Key capabilities:
- **Rolling updates** — Gradually replace old pods with new ones
- **Rollback** — Revert to any previous revision
- **Scaling** — Adjust the number of replicas
- **Pause/Resume** — Pause rollouts to make multiple changes
- **Status tracking** — Monitor rollout progress

Deployments are the most common way to run stateless applications in Kubernetes.`,
    visualDescription:
      'A shipping company logo spawns a fleet manager (ReplicaSet), which in turn spawns identical containers (Pods). Version updates show containers being swapped one by one.',
    yamlExample: `apiVersion: apps/v1
kind: Deployment
metadata:
  name: web-app
  labels:
    app: web
spec:
  replicas: 3
  selector:
    matchLabels:
      app: web
  strategy:
    type: RollingUpdate
    rollingUpdate:
      maxSurge: 1        # 1 extra pod during update
      maxUnavailable: 0   # all pods stay available
  template:
    metadata:
      labels:
        app: web
    spec:
      containers:
        - name: web
          image: nginx:1.25
          ports:
            - containerPort: 80
          resources:
            requests:
              cpu: 100m
              memory: 128Mi`,
    relatedConcepts: ['replicaset', 'pod', 'pod-lifecycle'],
    prerequisites: ['pod', 'label-selector'],
    difficulty: 'beginner',
    icon: 'Rocket',
    color: '#10B981',
    animationType: 'sequence',
  },
  {
    id: 'replicaset',
    name: 'ReplicaSet',
    chapter: 4,
    category: 'Workloads',
    metaphor: 'Fleet of Identical Containers',
    shortDescription:
      'Ensures a specified number of identical pod replicas are running at all times.',
    fullDescription: `A ReplicaSet ensures that a specified number of pod replicas are running at any given time. If a pod crashes or is deleted, the ReplicaSet controller creates a new one to maintain the desired count.

**How it works:**
1. You specify the desired number of replicas
2. The ReplicaSet controller constantly compares desired vs actual
3. If actual < desired → creates new pods
4. If actual > desired → deletes excess pods

ReplicaSets use label selectors to identify which pods they manage. A ReplicaSet's \`.spec.selector\` field defines how it finds pods to manage.

**Important:** You almost never create ReplicaSets directly. Instead, you create Deployments, which manage ReplicaSets for you. Deployments add rolling update and rollback capabilities on top of ReplicaSets.

The counter display "Desired: 3 | Current: 3 | Ready: 3" tells you the fleet status at a glance.`,
    visualDescription:
      'Rows of identical containers maintained by a fleet manager. When one falls off the dock, a replacement immediately appears. A counter display shows Desired/Current/Ready.',
    yamlExample: `apiVersion: apps/v1
kind: ReplicaSet
metadata:
  name: web-rs
  labels:
    app: web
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
      containers:
        - name: web
          image: nginx:1.25

# Check status:
# kubectl get rs web-rs
# NAME     DESIRED   CURRENT   READY   AGE
# web-rs   3         3         3       5m

# Note: Usually managed by a Deployment, not created directly`,
    relatedConcepts: ['deployment', 'pod', 'label-selector'],
    prerequisites: ['pod', 'label-selector'],
    difficulty: 'beginner',
    icon: 'Copy',
    color: '#3B82F6',
    animationType: 'sequence',
  },
  {
    id: 'statefulset',
    name: 'StatefulSet',
    chapter: 4,
    category: 'Workloads',
    metaphor: 'Numbered VIP Containers',
    shortDescription:
      'Like a Deployment but for stateful apps — provides stable network identity, ordered operations, and persistent storage.',
    fullDescription: `StatefulSets manage the deployment and scaling of pods that need stable, unique identifiers. Unlike Deployments where pods are interchangeable, StatefulSet pods are distinct.

**Guarantees:**
- **Stable network identity** — Each pod gets a predictable hostname: \`<name>-0\`, \`<name>-1\`, \`<name>-2\`
- **Ordered deployment** — Pods are created sequentially (0 first, then 1, then 2)
- **Ordered termination** — Pods are deleted in reverse order (2 first, then 1, then 0)
- **Persistent storage** — Each pod gets its own PersistentVolumeClaim that persists across restarts

**Use cases:**
- Databases (MySQL, PostgreSQL, MongoDB)
- Message queues (Kafka, RabbitMQ)
- Distributed systems (ZooKeeper, etcd, Elasticsearch)

StatefulSets require a Headless Service for network identity. Pod DNS becomes:
\`<pod-name>.<service-name>.<namespace>.svc.cluster.local\``,
    visualDescription:
      'VIP containers with permanent numbers (mysql-0, mysql-1, mysql-2) on reserved dock spaces. Created in order, each with its own storage locker.',
    yamlExample: `apiVersion: apps/v1
kind: StatefulSet
metadata:
  name: mysql
spec:
  serviceName: mysql-headless  # Required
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
          volumeMounts:
            - name: data
              mountPath: /var/lib/mysql
  volumeClaimTemplates:    # Each pod gets its own PVC
    - metadata:
        name: data
      spec:
        accessModes: ["ReadWriteOnce"]
        resources:
          requests:
            storage: 10Gi

# Pods created: mysql-0, mysql-1, mysql-2 (in order)
# PVCs created: data-mysql-0, data-mysql-1, data-mysql-2`,
    relatedConcepts: ['deployment', 'pod'],
    prerequisites: ['deployment'],
    difficulty: 'intermediate',
    icon: 'Database',
    color: '#F59E0B',
    animationType: 'sequence',
  },
  {
    id: 'daemonset',
    name: 'DaemonSet',
    chapter: 4,
    category: 'Workloads',
    metaphor: 'One Inspector Per Dock',
    shortDescription:
      'Ensures all (or some) nodes run a copy of a pod — when a new node joins, a pod is automatically added.',
    fullDescription: `A DaemonSet ensures that a copy of a pod runs on every node in the cluster. As nodes are added, DaemonSet pods are automatically created on them. When nodes are removed, those pods are garbage collected.

**Common use cases:**
- **Log collection** — Fluentd, Filebeat on every node
- **Monitoring** — Prometheus node-exporter, Datadog agent
- **Networking** — CNI plugins, kube-proxy
- **Storage** — Ceph, GlusterFS daemons

**Key behaviors:**
- New node added → DaemonSet pod automatically scheduled
- Node removed → DaemonSet pod automatically cleaned up
- Node tainted → DaemonSet pod respects tolerations
- Can target specific nodes using \`nodeSelector\` or \`affinity\`

DaemonSets bypass the normal scheduler — pods are placed by the DaemonSet controller directly, ensuring one pod per eligible node.`,
    visualDescription:
      'An inspector is placed on every dock. When a new dock appears, an inspector is automatically assigned. The guarantee: exactly one per dock.',
    yamlExample: `apiVersion: apps/v1
kind: DaemonSet
metadata:
  name: log-collector
  namespace: kube-system
spec:
  selector:
    matchLabels:
      name: log-collector
  template:
    metadata:
      labels:
        name: log-collector
    spec:
      tolerations:
        - key: node-role.kubernetes.io/control-plane
          effect: NoSchedule
      containers:
        - name: fluentd
          image: fluentd:v1.16
          resources:
            limits:
              memory: 200Mi
            requests:
              cpu: 100m
              memory: 200Mi
          volumeMounts:
            - name: varlog
              mountPath: /var/log
      volumes:
        - name: varlog
          hostPath:
            path: /var/log`,
    relatedConcepts: ['deployment', 'pod', 'node'],
    prerequisites: ['deployment', 'node'],
    difficulty: 'intermediate',
    icon: 'Layers',
    color: '#EC4899',
    animationType: 'sequence',
  },
  {
    id: 'job',
    name: 'Job',
    chapter: 4,
    category: 'Workloads',
    metaphor: 'One-Time Delivery Task',
    shortDescription:
      'Creates one or more pods and ensures they run to successful completion, then stops.',
    fullDescription: `A Job creates pods that run to completion — unlike Deployments which run indefinitely. Once a Job's pods successfully finish (exit code 0), the Job is marked as complete.

**Configuration options:**
- **completions** — How many successful pod completions are needed (default: 1)
- **parallelism** — How many pods can run simultaneously (default: 1)
- **backoffLimit** — How many retries before marking the Job as failed (default: 6)
- **activeDeadlineSeconds** — Maximum time the Job can run

**Use cases:**
- Database migrations
- Batch data processing
- Report generation
- One-time cleanup tasks
- Email sending

Jobs support three completion modes:
1. **Non-parallel** (default) — One pod runs to completion
2. **Fixed completion count** — N pods must complete successfully
3. **Work queue** — Pods coordinate via a shared queue`,
    visualDescription:
      'A delivery truck arrives at the dock, unloads its cargo, gets a green checkmark, and drives away. If it fails, it retries with exponential backoff.',
    yamlExample: `apiVersion: batch/v1
kind: Job
metadata:
  name: db-migration
spec:
  completions: 1       # Need 1 successful run
  parallelism: 1       # Run 1 pod at a time
  backoffLimit: 3      # Retry up to 3 times
  activeDeadlineSeconds: 600  # Max 10 minutes
  template:
    spec:
      restartPolicy: Never  # Required for Jobs
      containers:
        - name: migrate
          image: myapp:migrate-v2
          command: ["./migrate", "--up"]
          env:
            - name: DATABASE_URL
              valueFrom:
                secretKeyRef:
                  name: db-secret
                  key: url

# Check status:
# kubectl get jobs
# NAME           COMPLETIONS   DURATION   AGE
# db-migration   1/1           45s        2m`,
    relatedConcepts: ['cronjob', 'pod-lifecycle'],
    prerequisites: ['pod'],
    difficulty: 'beginner',
    icon: 'CheckSquare',
    color: '#8B5CF6',
    animationType: 'sequence',
  },
  {
    id: 'cronjob',
    name: 'CronJob',
    chapter: 4,
    category: 'Workloads',
    metaphor: 'Scheduled Delivery Route',
    shortDescription:
      'Creates Jobs on a recurring schedule using cron syntax — like a timer that triggers batch tasks.',
    fullDescription: `A CronJob creates Jobs on a time-based schedule. It's the Kubernetes equivalent of Unix cron — running tasks at specified intervals.

**Schedule format:** Uses standard cron syntax:
\`\`\`
┌───────────── minute (0-59)
│ ┌───────────── hour (0-23)
│ │ ┌───────────── day of month (1-31)
│ │ │ ┌───────────── month (1-12)
│ │ │ │ ┌───────────── day of week (0-6, Sun=0)
│ │ │ │ │
* * * * *
\`\`\`

**Concurrency policies:**
- **Allow** (default) — Multiple Jobs can run simultaneously
- **Forbid** — Skip new Job if previous is still running
- **Replace** — Replace the running Job with a new one

**Common schedules:**
- \`*/5 * * * *\` — Every 5 minutes
- \`0 * * * *\` — Every hour
- \`0 2 * * *\` — Daily at 2 AM
- \`0 0 * * 0\` — Weekly on Sunday midnight`,
    visualDescription:
      'A clock face with highlighted time marks. At each scheduled time, a delivery truck (Job) automatically dispatches from the dock.',
    yamlExample: `apiVersion: batch/v1
kind: CronJob
metadata:
  name: nightly-backup
spec:
  schedule: "0 2 * * *"     # Every day at 2 AM
  concurrencyPolicy: Forbid  # Don't overlap
  successfulJobsHistoryLimit: 3
  failedJobsHistoryLimit: 1
  jobTemplate:
    spec:
      template:
        spec:
          restartPolicy: OnFailure
          containers:
            - name: backup
              image: backup-tool:v1
              command: ["./backup.sh"]
              env:
                - name: BUCKET
                  value: "s3://my-backups"

# kubectl get cronjobs
# NAME            SCHEDULE     SUSPEND  ACTIVE  LAST SCHEDULE
# nightly-backup  0 2 * * *    False    0       2m`,
    relatedConcepts: ['job', 'pod'],
    prerequisites: ['job'],
    difficulty: 'beginner',
    icon: 'Clock',
    color: '#06B6D4',
    animationType: 'sequence',
  },
  {
    id: 'pod-lifecycle',
    name: 'Pod Lifecycle',
    chapter: 4,
    category: 'Workloads',
    metaphor: "Container's Journey Through the Harbor",
    shortDescription:
      'The phases a pod goes through from creation to termination: Pending → Running → Succeeded/Failed.',
    fullDescription: `Every pod goes through a defined lifecycle with distinct phases:

**Pod Phases:**
| Phase | Description |
|-------|-------------|
| **Pending** | Pod accepted but containers not yet running. Waiting for scheduling, image pulls, etc. |
| **Running** | At least one container is running or starting/restarting |
| **Succeeded** | All containers terminated successfully (exit code 0) and won't restart |
| **Failed** | All containers terminated, at least one with a non-zero exit code |
| **Unknown** | Pod state cannot be determined (usually a node communication issue) |

**Container States:**
- **Waiting** — Not yet running (pulling image, applying secrets, etc.)
- **Running** — Executing without issues
- **Terminated** — Completed execution (successfully or with error)

**Restart Policies:**
- **Always** (default) — Always restart containers when they exit
- **OnFailure** — Only restart on non-zero exit code
- **Never** — Never restart (used for Jobs)

The transition from Pending to Running involves: scheduling → image pulling → container creation → starting.`,
    visualDescription:
      'A container journey from arrival at dock (Pending) → active operations (Running) → departure (Succeeded/Failed). Each phase has distinct visual indicators.',
    yamlExample: `# Pod lifecycle phases visible in status
# kubectl get pod mypod -o yaml

# status:
#   phase: Running
#   conditions:
#     - type: PodScheduled
#       status: "True"
#     - type: Initialized
#       status: "True"
#     - type: ContainersReady
#       status: "True"
#     - type: Ready
#       status: "True"
#   containerStatuses:
#     - name: app
#       state:
#         running:
#           startedAt: "2024-01-15T10:00:00Z"
#       ready: true
#       restartCount: 0

# Restart policies
apiVersion: v1
kind: Pod
metadata:
  name: batch-job
spec:
  restartPolicy: OnFailure  # Always | OnFailure | Never
  containers:
    - name: worker
      image: batch:v1`,
    relatedConcepts: ['pod', 'init-container', 'deployment'],
    prerequisites: ['pod', 'container'],
    difficulty: 'intermediate',
    icon: 'ArrowRight',
    color: '#F97316',
    animationType: 'sequence',
  },
  {
    id: 'init-container',
    name: 'Init Container',
    chapter: 4,
    category: 'Workloads',
    metaphor: 'Setup Crew Before Main Cargo',
    shortDescription:
      'Specialized containers that run before the main app containers start — for setup, prerequisites, and initialization.',
    fullDescription: `Init containers are specialized containers that run before the main application containers in a pod. They must complete successfully before any app containers start.

**Key properties:**
- Run sequentially, one at a time
- Must complete successfully (exit 0) before the next starts
- If an init container fails, the pod restarts (subject to restartPolicy)
- Can use different images from app containers
- Have access to Secrets/ConfigMaps that app containers don't

**Common use cases:**
- Wait for a database to be ready
- Run database migrations
- Download configuration from a remote source
- Generate configuration files
- Set up file permissions or directory structures
- Register with an external service

Init containers are specified in \`spec.initContainers\` (same schema as regular containers). They run in the order listed and each must succeed before the next begins.`,
    visualDescription:
      'A setup crew arrives at the dock before the main cargo. They prepare the area, check prerequisites, and signal "all clear" before the main containers start.',
    yamlExample: `apiVersion: v1
kind: Pod
metadata:
  name: web-app
spec:
  initContainers:
    # 1. Wait for database to be ready
    - name: wait-for-db
      image: busybox:1.36
      command: ['sh', '-c',
        'until nc -z db-service 5432; do
          echo waiting for db; sleep 2;
        done']

    # 2. Run database migrations
    - name: db-migrate
      image: myapp:migrate
      command: ['./migrate', '--up']
      env:
        - name: DATABASE_URL
          valueFrom:
            secretKeyRef:
              name: db-secret
              key: url

  containers:
    - name: web
      image: myapp:v2
      ports:
        - containerPort: 8080`,
    relatedConcepts: ['pod', 'pod-lifecycle', 'sidecar'],
    prerequisites: ['pod'],
    difficulty: 'intermediate',
    icon: 'PlayCircle',
    color: '#84CC16',
    animationType: 'sequence',
  },
  {
    id: 'sidecar',
    name: 'Sidecar Container',
    chapter: 4,
    category: 'Workloads',
    metaphor: 'Assistant Attached to Main Cargo',
    shortDescription:
      'A helper container that runs alongside the main app container, providing supporting services like logging, proxying, or syncing.',
    fullDescription: `A sidecar container runs alongside the main application container in the same pod. Sidecars extend and enhance the main container without modifying it.

In Kubernetes 1.28+, sidecar containers can be defined as init containers with \`restartPolicy: Always\`. These "native sidecars" start before main containers and stay running for the pod's lifetime.

**Common sidecar patterns:**
- **Log shipper** — Collects logs from the main container and sends them to a centralized system (Fluentd, Filebeat)
- **Proxy** — Handles network traffic for the main container (Envoy, Istio sidecar proxy)
- **Config reloader** — Watches for configuration changes and signals the main app
- **TLS termination** — Handles TLS encryption/decryption
- **File sync** — Syncs files from a remote source

Sidecars share the pod's network namespace (same IP, localhost access) and can share volumes for log files or config.`,
    visualDescription:
      'A smaller helper box permanently attached to the main cargo container. They share the same dock space and can communicate directly.',
    yamlExample: `apiVersion: v1
kind: Pod
metadata:
  name: web-with-sidecar
spec:
  # Native sidecar (K8s 1.28+)
  initContainers:
    - name: log-shipper
      image: fluentd:v1.16
      restartPolicy: Always  # Makes it a sidecar
      volumeMounts:
        - name: logs
          mountPath: /var/log/app

  containers:
    - name: web
      image: myapp:v2
      ports:
        - containerPort: 8080
      volumeMounts:
        - name: logs
          mountPath: /var/log/app

  volumes:
    - name: logs
      emptyDir: {}

# Both containers share the "logs" volume:
# web writes to /var/log/app/
# log-shipper reads and forwards logs`,
    relatedConcepts: ['pod', 'init-container', 'container'],
    prerequisites: ['pod', 'container'],
    difficulty: 'intermediate',
    icon: 'Paperclip',
    color: '#D946EF',
    animationType: 'sequence',
  },
  {
    id: 'ephemeral-container',
    name: 'Ephemeral Container',
    chapter: 4,
    category: 'Workloads',
    metaphor: 'Temporary Inspector',
    shortDescription:
      'A temporary container added to a running pod for debugging — appears briefly, then disappears.',
    fullDescription: `Ephemeral containers are temporary containers that you add to an existing, running pod for troubleshooting and debugging. Unlike regular containers, they are never automatically restarted and are not suitable for running application services.

**Why they exist:**
Regular containers often use minimal/distroless images without debugging tools. When something goes wrong, you can't \`exec\` into them to debug because there are no shells or tools available.

**How to use:**
\`kubectl debug -it <pod-name> --image=busybox --target=<container>\`

This attaches an ephemeral container to the running pod with full debugging tools, sharing the process namespace of the target container.

**Key properties:**
- Cannot be added to a pod spec — only via the API at runtime
- Never restart on failure
- Have no ports, probes, or resource guarantees
- Can share the process namespace of another container
- Disappear when the pod is deleted

Ephemeral containers are the Kubernetes-native alternative to sshing into a container.`,
    visualDescription:
      'A temporary inspector character with a clipboard appears inside a running container, examines processes and logs, then fades away.',
    yamlExample: `# Debug a running pod with no shell
# kubectl debug -it nginx-pod --image=busybox:1.36 --target=nginx

# This adds an ephemeral container that:
# - Shares PID namespace with 'nginx' container
# - Has busybox tools (sh, ls, wget, etc.)
# - Can inspect processes, files, network

# Debug with a more complete image
kubectl debug -it nginx-pod \\
  --image=nicolaka/netshoot \\
  --target=nginx

# Inside the ephemeral container:
# ps aux          # See nginx processes
# wget -qO- localhost:80  # Test HTTP
# tcpdump -i eth0 # Capture packets

# Check ephemeral containers on a pod:
# kubectl get pod nginx-pod -o jsonpath='{.spec.ephemeralContainers}'`,
    relatedConcepts: ['pod', 'container', 'sidecar'],
    prerequisites: ['pod', 'container'],
    difficulty: 'advanced',
    icon: 'Search',
    color: '#EF4444',
    animationType: 'sequence',
  },
];
