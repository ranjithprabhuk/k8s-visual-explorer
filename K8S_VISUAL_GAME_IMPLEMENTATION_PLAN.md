# Kubernetes Visual Explorer — Detailed Implementation Plan

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Tech Stack](#2-tech-stack)
3. [Visual Metaphor — "K8s Harbor City"](#3-visual-metaphor--k8s-harbor-city)
4. [Complete Concept Mapping](#4-complete-concept-mapping)
5. [Application Architecture](#5-application-architecture)
6. [Module Breakdown (13 Chapters)](#6-module-breakdown-13-chapters)
7. [Detailed File & Folder Structure](#7-detailed-file--folder-structure)
8. [Implementation Phases](#8-implementation-phases)
9. [Animation & Interaction Patterns](#9-animation--interaction-patterns)
10. [State Management Design](#10-state-management-design)
11. [Routing & Navigation](#11-routing--navigation)
12. [Deployment (GitHub Pages)](#12-deployment-github-pages)
13. [Repository Setup Instructions](#13-repository-setup-instructions)

---

## 1. Project Overview

**Name:** `k8s-visual-explorer`

**Goal:** A fully interactive, 2D animated, browser-based educational application that visually teaches **every** Kubernetes concept through an immersive "Harbor City" metaphor. Users navigate a living city where clusters are harbors, nodes are docks, pods are shipping containers, and services are transport routes.

**Key Principles:**
- Every K8s concept maps to a tangible, visual element
- Animations show *how* things work, not just *what* they are
- Progressive disclosure: basics first, advanced later
- Interactive: users can click, drag, trigger events, and watch the system respond
- Each concept has: animated visual + explanation panel + "try it" sandbox

---

## 2. Tech Stack

| Layer | Technology | Why |
|-------|-----------|-----|
| **Framework** | React 18 + TypeScript | Component-based, type-safe, huge ecosystem |
| **Build Tool** | Vite 5 | Fast HMR, optimized builds, GitHub Pages support |
| **2D Animation** | Framer Motion 11 | Declarative animations, layout animations, gesture support |
| **2D Canvas Scenes** | PixiJS 8 + @pixi/react | WebGL-accelerated 2D rendering for complex scenes (harbor city world map, interactive simulations) |
| **Diagrams/Flows** | React Flow | For architecture diagrams showing component relationships |
| **State Management** | Zustand | Lightweight, TypeScript-first, perfect for game state |
| **Routing** | React Router 6 (HashRouter) | Hash-based routing for GitHub Pages compatibility |
| **Styling** | Tailwind CSS 3 + CSS Modules | Utility-first CSS + scoped styles for complex components |
| **Icons** | Lucide React | Clean, consistent icon set |
| **Sound (optional)** | Howler.js | Ambient sounds for immersion |
| **Deployment** | GitHub Pages via `gh-pages` | Free, simple, CI/CD via GitHub Actions |

---

## 3. Visual Metaphor — "K8s Harbor City"

The entire application is set in an **animated harbor city**. Every Kubernetes concept maps to something tangible in this world.

### The City Layout (Top-Level World Map)

```
┌─────────────────────────────────────────────────────────────────┐
│                    K8s HARBOR CITY                               │
│                                                                  │
│   ┌──────────┐    ┌──────────────────────────────────┐          │
│   │ CITY HALL│    │         THE HARBOR                │          │
│   │ (Control │    │  ┌──────┐  ┌──────┐  ┌──────┐   │          │
│   │  Plane)  │    │  │Dock 1│  │Dock 2│  │Dock 3│   │          │
│   │          │    │  │(Node)│  │(Node)│  │(Node)│   │          │
│   │ ┌──────┐│    │  │ 📦📦 │  │ 📦📦 │  │ 📦📦 │   │          │
│   │ │Mayor │││    │  │(Pods)│  │(Pods)│  │(Pods)│   │          │
│   │ │Office│││    │  └──────┘  └──────┘  └──────┘   │          │
│   │ │(API) │││    │                                   │          │
│   │ └──────┘│    └──────────────────────────────────┘          │
│   │ ┌──────┐│                                                    │
│   │ │Records││    ┌─────────────┐  ┌──────────────┐            │
│   │ │(etcd) ││    │ ROAD NETWORK│  │ CITY GATES   │            │
│   │ └──────┘│    │ (Services)  │  │ (Ingress)    │            │
│   └──────────┘    └─────────────┘  └──────────────┘            │
│                                                                  │
│   ┌──────────────┐  ┌───────────┐  ┌─────────────┐            │
│   │ WAREHOUSES   │  │ DISTRICTS │  │ SECURITY    │            │
│   │ (Storage)    │  │(Namespace)│  │ (RBAC)      │            │
│   └──────────────┘  └───────────┘  └─────────────┘            │
│                                                                  │
│   ┌──────────────┐  ┌───────────┐  ┌─────────────┐            │
│   │ OBSERVATORY  │  │ EXPANSION │  │ ADVANCED    │            │
│   │(Observability│  │  OFFICE   │  │ WORKSHOPS   │            │
│   │  Tower)      │  │ (Scaling) │  │ (CRDs/Ops)  │            │
│   └──────────────┘  └───────────┘  └─────────────┘            │
└─────────────────────────────────────────────────────────────────┘
```

### Visual Metaphor Mapping (Complete)

| K8s Concept | City Metaphor | Visual |
|-------------|--------------|--------|
| **Cluster** | The entire Harbor City | Animated city skyline with water |
| **Control Plane** | City Hall complex | Grand building with multiple offices |
| **kube-apiserver** | Mayor's Office / Reception Desk | People lining up, requests processed |
| **etcd** | City Records Archive | Vault with scrolls/ledgers being written |
| **kube-scheduler** | Dock Assignment Office | Officer assigning ships to docks |
| **kube-controller-manager** | City Inspectors Office | Multiple inspectors walking around checking things |
| **cloud-controller-manager** | Embassy (cloud liaison) | Building with cloud flags |
| **Node** | Dock / Pier | Wooden dock with cranes |
| **kubelet** | Dock Foreman | Character watching over dock operations |
| **kube-proxy** | Traffic Cop at each dock | Character directing traffic |
| **Container Runtime** | Crane Operator | Character operating cranes to load/unload |
| **Pod** | Shipping Container group | Colored containers on the dock |
| **Container** | Individual box inside shipping container | Box with app icon |
| **Multi-container Pod** | Container with multiple boxes | Multiple boxes strapped together |
| **Init Container** | Setup crew (arrives before cargo) | Workers preparing the container first |
| **Sidecar Container** | Assistant attached to main cargo | Smaller box strapped to main box |
| **Ephemeral Container** | Temporary inspector | Person with clipboard appearing briefly |
| **Namespace** | City District / Zone | Color-coded areas with gates |
| **Label** | Cargo Tags | Visible tags on containers |
| **Selector** | Tag Scanner | Person with scanner finding matching tags |
| **Annotation** | Shipping Notes | Post-it notes on containers |
| **Deployment** | Shipping Company | Company logo managing multiple containers |
| **ReplicaSet** | Fleet of identical containers | Rows of same-colored containers |
| **StatefulSet** | Numbered VIP containers | Containers with big numbers, reserved spots |
| **DaemonSet** | One inspector per dock (mandatory) | Character at every dock |
| **Job** | One-time delivery task | Truck arriving, unloading, leaving |
| **CronJob** | Scheduled delivery | Clock + truck combo, recurring |
| **Service (ClusterIP)** | Internal Bus Route | Bus moving between docks (internal only) |
| **Service (NodePort)** | Bus with city exit access | Bus with a gate pass |
| **Service (LoadBalancer)** | Public Ferry Terminal | Large ferry distributing passengers |
| **Service (ExternalName)** | GPS redirect sign | Arrow pointing outside city |
| **Headless Service** | Direct dock-to-dock pathway | Dotted lines between specific docks |
| **Ingress** | City Main Gate with sign | Grand gate with URL signs |
| **Ingress Controller** | Gate Guard | Guard character checking tickets |
| **Gateway API** | Modern toll plaza | Multi-lane modern gate system |
| **NetworkPolicy** | Firewall / Security Checkpoint | Barrier between districts |
| **CNI** | Road construction company | Workers laying roads |
| **CoreDNS** | City Directory / GPS System | Signpost system throughout city |
| **PersistentVolume** | Warehouse space | Large warehouse building |
| **PersistentVolumeClaim** | Warehouse rental agreement | Clipboard with contract |
| **StorageClass** | Warehouse tier (basic/premium/cold) | Different quality warehouses |
| **ConfigMap** | Public bulletin board | Board with readable notices |
| **Secret** | Locked safe | Safe with combination lock |
| **RBAC** | ID Badge System | Characters with different colored badges |
| **Role/ClusterRole** | Permission Cards | Cards listing allowed areas |
| **ServiceAccount** | Robot Worker ID | Robot characters with ID badges |
| **SecurityContext** | Safety gear requirements | Helmets, vests on workers |
| **ResourceQuota** | District budget limit | Signs showing max capacity |
| **LimitRange** | Container weight limits | Scales at dock |
| **HPA** | Auto-hiring manager | Manager watching gauges, adding workers |
| **VPA** | Equipment upgrade manager | Manager upgrading worker tools |
| **Cluster Autoscaler** | New dock construction | Crane building new docks |
| **Rolling Update** | Replacing containers one-by-one | Old containers out, new ones in, sequentially |
| **Rollback** | Recalling and restoring old cargo | Reverse animation of rolling update |
| **Liveness Probe** | Health inspector (heartbeat check) | Doctor character with stethoscope |
| **Readiness Probe** | Quality inspector (ready for delivery?) | Inspector with checklist |
| **Startup Probe** | Initial systems check | Technician checking new equipment |
| **Events** | City Newspaper / Announcement Board | Scrolling ticker of events |
| **Audit Logging** | CCTV system | Cameras recording activities |
| **CRD** | Building new custom facilities | Blueprint + construction |
| **Operator** | Autonomous manager robot | Robot character managing complex facility |
| **Helm Chart** | Blueprint package | Rolled-up blueprints in a tube |
| **Kustomize** | Blueprint overlay system | Transparent overlays on blueprints |
| **Admission Controller** | Customs inspector | Inspector at city entrance checking cargo |
| **Taint** | "Restricted" sign on dock | Warning sign |
| **Toleration** | Special pass for restricted docks | Gold ticket |
| **Affinity** | "Preferred dock" request | Container with dock preference tag |
| **PDB** | Minimum staffing requirement | Sign: "At least N workers must stay" |
| **Priority Class** | VIP cargo priority | Gold/Silver/Bronze tags |
| **Preemption** | VIP bumping regular cargo | VIP container pushing aside regular ones |
| **Pod Topology Spread** | Even distribution rule | Spread markers across docks |
| **Service Mesh** | Underground tunnel network | Glowing tunnels connecting all buildings |
| **Velero** | Backup vault / Time machine | Vault storing snapshots of the city |
| **Knative** | Self-building/demolishing structure | Buildings that appear and disappear on demand |
| **Kubeflow** | AI Research Lab | Lab building with brain icon |
| **GitOps (ArgoCD)** | Automated blueprint enforcement | Robot reading blueprints and auto-building |
| **Multi-cluster** | Twin/Sister cities | Multiple city skylines connected |

---

## 4. Complete Concept Mapping

### Concepts by Chapter (200+ concepts organized into 13 chapters)

**Chapter 1: The City Overview (Core Fundamentals)** — 12 concepts
- Cluster, Node, Pod, Container, Namespace, Label, Selector, Annotation
- API Object/Resource, Manifest/YAML, kubectl, Declarative vs Imperative

**Chapter 2: City Hall (Control Plane)** — 12 concepts
- kube-apiserver, etcd, kube-scheduler, kube-controller-manager
- cloud-controller-manager, Node Controller, Replication Controller
- Endpoints Controller, Service Account Controller, Job Controller
- Reconciliation Loop, Desired State vs Actual State

**Chapter 3: The Docks (Node Components)** — 10 concepts
- kubelet, kube-proxy, Container Runtime, CRI
- Node Status, Node Heartbeats, Node Lifecycle
- Static Pods, Mirror Pods, Node Conditions (Ready, MemoryPressure, DiskPressure, PIDPressure)

**Chapter 4: Shipping Operations (Workloads)** — 16 concepts
- Deployment, ReplicaSet, ReplicationController (legacy)
- StatefulSet (stable identity, ordered operations, persistent storage)
- DaemonSet (one-per-node guarantee)
- Job (completions, parallelism, backoff)
- CronJob (schedule, concurrency policy)
- Pod Lifecycle (Pending, Running, Succeeded, Failed, Unknown)
- Container Lifecycle Hooks (PostStart, PreStop)
- Init Containers, Sidecar Containers, Ephemeral Containers
- Termination Grace Period, Pod Readiness Gates
- Restart Policies (Always, OnFailure, Never)

**Chapter 5: Road Network (Networking)** — 22 concepts
- Service (ClusterIP, NodePort, LoadBalancer, ExternalName)
- Headless Service, EndpointSlice, Endpoints
- Ingress, Ingress Controller, Gateway API
- NetworkPolicy (ingress/egress rules)
- CNI (Container Network Interface)
- CoreDNS, Service DNS, Pod DNS
- Port Forwarding, Service Topology
- Internal Traffic Policy, External Traffic Policy
- IPv4/IPv6 Dual Stack
- Egress rules

**Chapter 6: Warehouses (Storage)** — 20 concepts
- Volume, PersistentVolume, PersistentVolumeClaim, StorageClass
- Dynamic Provisioning, Access Modes (RWO, ROX, RWX)
- Volume Types: emptyDir, hostPath, configMap, secret, downwardAPI, projected
- CSI (Container Storage Interface)
- Ephemeral Volumes, Local Volumes
- Volume Snapshots, Volume Cloning, Volume Expansion
- Storage Capacity Tracking

**Chapter 7: City Security (Configuration & Security)** — 24 concepts
- ConfigMap, Secret, Environment Variables
- RBAC: Role, ClusterRole, RoleBinding, ClusterRoleBinding
- ServiceAccount, SecurityContext
- Pod Security Standards (Privileged, Baseline, Restricted)
- Pod Security Admission
- Authentication methods, Authorization modes
- Admission Controllers (Validating, Mutating webhooks)
- Resource Quotas, LimitRange
- Certificate Management, Token management
- Secrets Encryption at rest
- Image Security, Image Pull Policies, Image Pull Secrets
- Runtime Security (Falco)
- CIS Benchmark

**Chapter 8: Scaling & Updates** — 18 concepts
- Manual Scaling, HPA (CPU, memory, custom metrics)
- VPA, Cluster Autoscaler, KEDA
- Resource Requests & Limits
- QoS Classes (Guaranteed, Burstable, BestEffort)
- OOM Killer, CPU Throttling
- Rolling Update strategy, Recreate strategy
- MaxSurge, MaxUnavailable
- Rollback, Revision History
- Blue-Green Deployment, Canary Deployment

**Chapter 9: Scheduling (Dock Assignment)** — 18 concepts
- Scheduling pipeline (Filter → Score → Bind)
- Node Selector, Node Affinity (required/preferred)
- Pod Affinity, Pod Anti-Affinity
- Taints & Tolerations (NoSchedule, PreferNoSchedule, NoExecute)
- Pod Priority, PriorityClass, Preemption
- Pod Topology Spread Constraints
- Scheduler Profiles, Custom Schedulers, Scheduler Extenders
- Scheduling Framework (plugins)
- Resource Bin Packing, Pod Overhead

**Chapter 10: Observatory (Observability)** — 18 concepts
- Liveness Probe, Readiness Probe, Startup Probe
- Probe types: HTTP, TCP, Exec, gRPC
- Metrics Server, Resource Metrics, Custom Metrics
- Events, Watch mechanism
- Container Logs, kubectl logs
- Log Aggregation (EFK stack), Sidecar Logging
- Audit Logging, Event Rate Limiting
- Distributed Tracing, OpenTelemetry

**Chapter 11: Advanced Workshops (Extensions)** — 20 concepts
- CRD, Custom Resource, API Aggregation
- Operator Pattern, Operator Framework
- Reconciliation Loop, Finalizers, Owner References
- Garbage Collection (cascading, orphan)
- API Groups, API Versions, API Discovery
- Conversion Webhooks
- RuntimeClass, Pod Overhead
- Cluster Add-ons
- PDB (Pod Disruption Budget)
- CEL (Common Expression Language) for validation

**Chapter 12: City Expansion (Ecosystem & Tools)** — 20 concepts
- Helm Charts, Helm Repositories, Helm Templates
- Kustomize (bases, overlays, patches)
- GitOps Pattern, ArgoCD, Flux
- Service Mesh (Istio, Linkerd, Envoy)
- mTLS, Traffic Management
- Knative (serverless, scale-to-zero)
- Kubeflow (ML on K8s), GPU Scheduling
- Batch Processing, Job Queuing (Volcano, Kueue)
- Velero (backup/restore)
- Cost Management (Kubecost, right-sizing)

**Chapter 13: Sister Cities (Multi-Cluster & Beyond)** — 12 concepts
- Cluster Federation, Multi-cluster Services
- Cluster API, KubeFed
- Hybrid Cloud, Edge Computing (k3s, KubeEdge)
- Managed K8s (EKS, GKE, AKS)
- CNCF ecosystem overview
- Development tools (Minikube, Kind, k3d, Skaffold, Tilt, Telepresence)

**Total: ~200+ distinct concepts**

---

## 5. Application Architecture

### High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        App Shell                             │
│  ┌─────────────┐  ┌──────────────┐  ┌───────────────────┐  │
│  │  Navigation  │  │ Progress Bar │  │ Chapter Selector  │  │
│  └─────────────┘  └──────────────┘  └───────────────────┘  │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  ┌───────────────────────────────────────────────────────┐  │
│  │                    Scene Renderer                      │  │
│  │                                                        │  │
│  │  ┌────────────────────┐  ┌──────────────────────────┐ │  │
│  │  │   PixiJS Canvas    │  │   Concept Detail Panel   │ │  │
│  │  │   (2D World /      │  │   (Explanation + Code)   │ │  │
│  │  │    Animations)     │  │                          │ │  │
│  │  │                    │  │  ┌──────────────────────┐│ │  │
│  │  │  - Animated city   │  │  │ Title + Description  ││ │  │
│  │  │  - Interactive     │  │  │                      ││ │  │
│  │  │    elements        │  │  │ Animated Diagram     ││ │  │
│  │  │  - Sprite chars    │  │  │ (React Flow /        ││ │  │
│  │  │  - Particle FX     │  │  │  Framer Motion)      ││ │  │
│  │  │                    │  │  │                      ││ │  │
│  │  │                    │  │  │ YAML Example         ││ │  │
│  │  │                    │  │  │ (syntax highlighted) ││ │  │
│  │  │                    │  │  │                      ││ │  │
│  │  │                    │  │  │ "Try It" Sandbox     ││ │  │
│  │  └────────────────────┘  │  └──────────────────────┘│ │  │
│  │                          └──────────────────────────┘ │  │
│  └───────────────────────────────────────────────────────┘  │
│                                                              │
│  ┌───────────────────────────────────────────────────────┐  │
│  │                  Mini-Map / Breadcrumb                 │  │
│  └───────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

### Component Architecture

```
App
├── Layout
│   ├── TopNav (chapter navigation, search, progress)
│   ├── Sidebar (concept tree for current chapter)
│   └── MainContent
│       ├── WorldMap (PixiJS — top-level harbor city view)
│       ├── ChapterScene (PixiJS — zoomed-in chapter scene)
│       ├── ConceptView
│       │   ├── AnimatedVisual (Framer Motion / PixiJS)
│       │   ├── ExplanationPanel
│       │   │   ├── ConceptTitle
│       │   │   ├── MetaphorExplanation
│       │   │   ├── TechnicalExplanation
│       │   │   ├── AnimatedDiagram (React Flow)
│       │   │   ├── YAMLExample (syntax highlighted)
│       │   │   └── RelatedConcepts
│       │   └── Sandbox (interactive "try it" area)
│       └── SimulationView (full-screen simulations)
├── Shared
│   ├── PixiSprites (reusable animated characters)
│   ├── AnimatedIcons
│   ├── CodeBlock (syntax-highlighted YAML/JSON)
│   ├── Tooltip
│   ├── ProgressTracker
│   └── SearchOverlay
└── Store (Zustand)
    ├── progressStore (completed concepts, current chapter)
    ├── simulationStore (active simulation state)
    └── settingsStore (sound, animation speed, theme)
```

---

## 6. Module Breakdown (13 Chapters)

### Chapter 1: The City Overview (Core Fundamentals)

**Scene:** Panoramic view of the entire Harbor City from a hilltop. Camera starts zoomed out, then user can click on different areas.

**Animated Sequences:**

1. **Cluster = The City**
   - Animation: City fades in from fog, lights turn on building by building
   - Interaction: Hover over areas to see labels

2. **Node = Dock/Pier**
   - Animation: Zoom into harbor, show 3 docks with cranes, workers, containers
   - Show node resources (CPU/RAM) as dock capacity meters

3. **Pod = Shipping Container Group**
   - Animation: Crane lifts container onto dock, shows it opening to reveal boxes (containers) inside
   - Multi-container pod: show multiple boxes strapped together
   - Show pod IP as a mailbox address on the container

4. **Container = Individual Box**
   - Animation: Zoom into a shipping container, show individual app boxes with logos
   - Show resource limits as weight restrictions

5. **Namespace = City District**
   - Animation: City divides into color-coded zones with gates between them
   - Show `default`, `kube-system`, `kube-public` districts
   - Resources are isolated per district

6. **Label = Cargo Tags**
   - Animation: Tags appear on containers with key:value pairs
   - Show filtering: user types a selector, matching containers glow

7. **Annotation = Shipping Notes**
   - Animation: Post-it notes appear on containers with metadata

8. **kubectl = Remote Control**
   - Animation: User avatar with a tablet/remote control
   - Show commands being typed, city responding

**Interactive Sandbox:**
- Drag-and-drop pods onto nodes
- Create namespaces (draw district boundaries)
- Add labels to containers and use selectors to filter them

---

### Chapter 2: City Hall (Control Plane)

**Scene:** Interior of City Hall — a grand building with multiple offices connected by corridors. Characters walk between offices carrying paperwork.

**Animated Sequences:**

1. **kube-apiserver = Mayor's Reception**
   - Animation: Characters line up with requests (create pod, delete service), receptionist validates and processes
   - Show: Authentication → Authorization → Admission → Persistence flow

2. **etcd = Records Vault**
   - Animation: Scribe writes every approved request into a giant ledger
   - Show: distributed copies (3 scribes writing simultaneously)
   - Consistency: all copies must match

3. **kube-scheduler = Dock Assignment Officer**
   - Animation: Officer looks at new containers (unscheduled pods), checks dock capacities (node resources), assigns them
   - Show: Filter → Score → Bind pipeline with visual gauges

4. **kube-controller-manager = Inspector Teams**
   - Animation: Multiple inspectors patrolling the city:
     - Node inspector (checking dock health)
     - Replication inspector (counting containers)
     - Endpoint inspector (updating maps)
   - Show: Reconciliation Loop — inspector finds 2 pods but expects 3, triggers new pod creation

5. **cloud-controller-manager = Embassy**
   - Animation: Building with cloud logos, handling external cloud matters
   - Show: Creating load balancers, managing cloud nodes

6. **Reconciliation Loop (key concept)**
   - Full simulation: Desired state (3 pods) vs Actual state (2 pods)
   - Inspector notices gap → requests new pod → scheduler assigns → kubelet creates
   - The whole cycle animated end-to-end

**Interactive Sandbox:**
- Submit a "create pod" request and watch it flow through all control plane components
- Kill a pod and watch the reconciliation loop restore it
- Simulate etcd failure and see what happens

---

### Chapter 3: The Docks (Node Components)

**Scene:** Close-up of a single dock. Shows the foreman (kubelet), traffic cop (kube-proxy), and crane operator (container runtime) working.

**Animated Sequences:**

1. **kubelet = Dock Foreman**
   - Animation: Foreman receives assignment from City Hall, instructs crane operator
   - Shows: Watching containers, reporting status back to City Hall
   - Heartbeat: Foreman periodically sends "all good" signal

2. **kube-proxy = Traffic Director**
   - Animation: Traffic cop at dock entrance, directing incoming trucks (packets) to the right containers
   - Shows: iptables/IPVS rules as a routing table the cop consults

3. **Container Runtime = Crane Operator**
   - Animation: Crane lifting, placing, starting containers
   - Shows: containerd/CRI-O as different crane types

4. **CRI (Container Runtime Interface)**
   - Animation: Standard crane controls (API) that any crane operator can use
   - Shows: Interchangeable operators, same controls

5. **Node Status & Conditions**
   - Animation: Dashboard on the dock showing gauges:
     - Ready (green/red light)
     - MemoryPressure (water level gauge)
     - DiskPressure (warehouse capacity)
     - PIDPressure (worker count)

6. **Node Heartbeats**
   - Animation: Pulse signal from dock to City Hall every 10 seconds
   - Show: What happens when heartbeats stop (node marked NotReady)

7. **Static Pods**
   - Animation: Containers that are bolted to the dock (not managed by City Hall)
   - Foreman manages them directly from local instructions

**Interactive Sandbox:**
- Watch the heartbeat mechanism in real-time
- Simulate node failure: heartbeats stop → node marked NotReady → pods rescheduled
- Toggle different container runtimes

---

### Chapter 4: Shipping Operations (Workloads)

**Scene:** Harbor operations center with dispatch boards, fleet trackers, and scheduling screens.

**Animated Sequences:**

1. **Deployment**
   - Animation: Shipping company logo appears, spawns ReplicaSet, which spawns Pods
   - Show: Deployment → ReplicaSet → Pods hierarchy
   - Annotations show revision history

2. **ReplicaSet**
   - Animation: Fleet of identical containers being maintained
   - Show: One container falls off dock, ReplicaSet immediately spawns replacement
   - Counter display: "Desired: 3 | Current: 3 | Ready: 3"

3. **StatefulSet**
   - Animation: VIP containers with permanent numbers (mysql-0, mysql-1, mysql-2)
   - Show: Ordered creation (0 first, then 1, then 2)
   - Each has its own reserved dock space (PVC)
   - Stable network identity (same address if restarted)

4. **DaemonSet**
   - Animation: Mandatory inspector placed on EVERY dock
   - New dock appears → inspector automatically assigned
   - Show: log collectors, monitoring agents

5. **Job**
   - Animation: One-time delivery truck arrives, unloads, gets green checkmark, leaves
   - Show: completions, parallelism settings
   - Back-off on failure (truck returns to retry)

6. **CronJob**
   - Animation: Clock ticking, at scheduled time a Job truck dispatches
   - Show: cron expression visually (clock face highlighting)
   - Concurrency policies: Allow, Forbid, Replace

7. **Pod Lifecycle**
   - Animation: Container journey from creation to termination
   - States: Pending (waiting at dock) → Running (active) → Succeeded/Failed
   - Show all phases with transitions

8. **Container Lifecycle Hooks**
   - PostStart: Worker performs setup task after container placed
   - PreStop: Worker performs cleanup before container removed

9. **Init Containers**
   - Animation: Setup crew arrives BEFORE main cargo
   - Must complete before main container starts
   - Show: database migration, config download scenarios

10. **Sidecar Containers**
    - Animation: Small assistant box permanently attached to main box
    - Show: log shipper, proxy sidecar scenarios

11. **Ephemeral Containers**
    - Animation: Temporary inspector appears, debugs, disappears
    - Show: kubectl debug attaching to running pod

**Interactive Sandbox:**
- Create a Deployment and scale it up/down
- Watch StatefulSet ordered creation and deletion
- Trigger a Job and see it run to completion
- Kill a DaemonSet pod and watch it respawn

---

### Chapter 5: Road Network (Networking)

**Scene:** City road map with bus routes, ferry terminals, and gates. Traffic flowing between docks.

**Animated Sequences:**

1. **Service (ClusterIP)**
   - Animation: Internal bus route connecting docks, only visible inside city
   - Packets (small cars) travel along route to reach pods
   - Load balancing: cars distributed across multiple pod destinations

2. **Service (NodePort)**
   - Animation: Bus route with a special gate pass to exit/enter city
   - Port number displayed on the gate
   - External car enters through gate → routes to correct pod

3. **Service (LoadBalancer)**
   - Animation: Large public ferry terminal at city edge
   - External boats arrive → ferry distributes passengers to different docks
   - Cloud provider creates the terminal

4. **Service (ExternalName)**
   - Animation: GPS redirect sign: "database → rds.aws.com"
   - No actual routing, just DNS redirection

5. **Headless Service**
   - Animation: Direct walkways between specific docks (no central bus stop)
   - Each pod has its own direct address

6. **Ingress**
   - Animation: Grand city gate with multiple URL signs
   - `/api` → Service A, `/web` → Service B
   - TLS certificate as a security seal on the gate

7. **Ingress Controller**
   - Animation: Guard at the gate reading rules, routing traffic
   - Show: nginx, traefik as different guard uniforms

8. **Gateway API**
   - Animation: Modern multi-lane toll plaza (evolution of Ingress)
   - Separate roles: Infrastructure provider, cluster operator, app developer
   - More routing options: headers, weights

9. **NetworkPolicy**
   - Animation: Security barriers between districts
   - Ingress rules: who can enter a district
   - Egress rules: who can leave a district
   - Default deny: barrier blocks everything unless rules added

10. **CoreDNS**
    - Animation: City directory/GPS system
    - Service name → IP address lookup
    - Show: `my-service.my-namespace.svc.cluster.local`

11. **EndpointSlice**
    - Animation: Map updates showing which docks each route serves
    - More efficient than old Endpoints (for large services)

**Interactive Sandbox:**
- Create different service types and watch traffic flow
- Set up Ingress rules and route external traffic
- Apply NetworkPolicies and see traffic blocked/allowed
- DNS resolution animation

---

### Chapter 6: Warehouses (Storage)

**Scene:** Warehouse district with different tiers of storage facilities.

**Animated Sequences:**

1. **Volume**
   - Animation: Storage shelf inside a shipping container
   - Shared between containers in the same pod
   - Disappears when pod is deleted (for ephemeral types)

2. **emptyDir**
   - Animation: Empty shelf that appears when container starts, disappears with pod
   - Use case: scratch space, shared temp files

3. **hostPath**
   - Animation: Rope bridge from container to dock's own storage room
   - Warning: tied to specific dock, not portable

4. **PersistentVolume (PV)**
   - Animation: Large warehouse with permanent storage
   - Exists independently of any pod
   - Has capacity, access mode, reclaim policy

5. **PersistentVolumeClaim (PVC)**
   - Animation: Rental agreement / claim ticket
   - Pod presents claim → matched to available warehouse
   - Binding animation: claim links to warehouse

6. **StorageClass**
   - Animation: Different warehouse tiers:
     - Bronze: slow/cheap (HDD)
     - Silver: medium (SSD)
     - Gold: fast/expensive (NVMe)
   - Each with different provisioner

7. **Dynamic Provisioning**
   - Animation: Claim submitted → warehouse auto-built to spec
   - No pre-existing warehouse needed

8. **CSI (Container Storage Interface)**
   - Animation: Standard warehouse connection interface
   - Different providers, same plug

9. **Volume Snapshots**
   - Animation: Camera flash → instant photo of warehouse contents
   - Can restore from snapshot

10. **Access Modes**
    - RWO: One container reads/writes (single key)
    - ROX: Many containers read (many viewing windows)
    - RWX: Many containers read/write (multiple keys)

**Interactive Sandbox:**
- Create PV → Create PVC → Watch binding happen
- Attach volume to pod → Write data → Delete pod → Data persists → Reattach
- Dynamic provisioning flow
- Snapshot and restore

---

### Chapter 7: City Security (Configuration & Security)

**Scene:** Security headquarters with badge office, checkpoint stations, and patrol routes.

**Animated Sequences:**

1. **ConfigMap**
   - Animation: Public bulletin board with configuration notices
   - Pods read from bulletin board (env vars or volume mount)
   - Update bulletin → pods see new config

2. **Secret**
   - Animation: Locked safe, requires key to open
   - Base64 encoded (show encoding/decoding)
   - Mounted as files or env vars (key handed to pod)

3. **RBAC Full Flow**
   - Animation: Complete badge system:
     - Characters (Users, Groups, ServiceAccounts) at badge office
     - Receive badge (RoleBinding) → links to permission card (Role)
     - Permission card lists: verbs (get, create, delete) + resources (pods, services)
     - Character approaches resource → guard checks badge
   - Cluster-wide: ClusterRole + ClusterRoleBinding (master key)

4. **ServiceAccount**
   - Animation: Robot worker gets automatic ID badge
   - Every pod gets default SA unless specified
   - Custom SA for special permissions

5. **Pod Security Standards**
   - Three tiers visualized:
     - Privileged: No restrictions (construction zone)
     - Baseline: Basic safety (standard work area)
     - Restricted: Maximum safety (clean room)

6. **Admission Controllers**
   - Animation: Customs inspection line at city entrance
   - Mutating: inspector adds required labels/limits to cargo
   - Validating: inspector checks cargo meets standards
   - Show: webhook calls to external validators

7. **Resource Quotas**
   - Animation: District budget display
   - "This district allows: 10 pods, 4 CPU, 8GB RAM"
   - New pod request checked against quota

8. **LimitRange**
   - Animation: Container weight station
   - Min/max resource limits per container
   - Default limits applied if not specified

**Interactive Sandbox:**
- Create roles and bindings → test access
- Apply resource quotas → try exceeding them
- Configure pod security standards → see violations blocked
- Create and use ConfigMaps and Secrets

---

### Chapter 8: Scaling & Updates

**Scene:** Operations command center with scaling controls, deployment monitors, and update progress boards.

**Animated Sequences:**

1. **Manual Scaling**
   - Animation: Slider control → adjust replica count → pods appear/disappear

2. **HPA (Horizontal Pod Autoscaler)**
   - Animation: Auto-scaling manager watching CPU/memory gauges
   - Gauge rises above threshold → manager clicks "add pod"
   - Gauge drops → manager removes pods
   - Show: min/max boundaries, cooldown period, custom metrics

3. **VPA (Vertical Pod Autoscaler)**
   - Animation: Manager watching pod performance → upgrades pod equipment (more CPU/RAM)
   - Pod recycled with better resources

4. **Cluster Autoscaler**
   - Animation: Unschedulable pods appear (no dock has space)
   - Construction crew builds new dock (node)
   - Underutilized docks demolished (scale down)

5. **Resource Requests & Limits**
   - Animation: Container with two gauges:
     - Request: "Guaranteed minimum" (green zone)
     - Limit: "Maximum allowed" (red zone at top)
   - Show: What happens when limit is hit (CPU throttle / OOM kill)

6. **QoS Classes**
   - Guaranteed: Both request = limit (VIP container, first class)
   - Burstable: Request < limit (standard container)
   - BestEffort: No request/limit (economy container, first evicted)

7. **Rolling Update — THE flagship animation**
   - Animation: Full rolling update sequence:
     - v1 pods (blue containers): [v1] [v1] [v1] [v1]
     - New v2 pod (green) created: [v1] [v1] [v1] [v1] [v2]
     - Old v1 terminated: [v1] [v1] [v1] [v2]
     - Repeat until: [v2] [v2] [v2] [v2]
   - Show: maxSurge and maxUnavailable controls
   - Show: Readiness probe gates (new pod must be ready before old removed)

8. **Rollback**
   - Animation: Reverse of rolling update
   - "Undo" button → revision history shown → old version restored

9. **Canary Deployment**
   - Animation: One new version pod among many old ones
   - Small percentage of traffic sent to canary
   - Monitor → if healthy, gradually increase

10. **Blue-Green Deployment**
    - Animation: Two complete environments side by side
    - Traffic switch (service selector change) flips all traffic at once

**Interactive Sandbox:**
- Drag the HPA threshold slider → watch auto-scaling happen
- Trigger a rolling update → pause midway → rollback
- Simulate OOM kill and CPU throttling
- Compare deployment strategies side by side

---

### Chapter 9: Dock Assignment Office (Scheduling)

**Scene:** Assignment office with a large map of all docks, assessment boards, and priority queues.

**Animated Sequences:**

1. **Scheduling Pipeline**
   - Animation: Full pipeline visualization:
     - New pod arrives → Filtering (unsuitable docks crossed out) → Scoring (remaining docks rated) → Binding (best dock selected)
   - Show each phase with animated transitions

2. **Node Selector**
   - Animation: Container with tag "needs: SSD dock" → only SSD docks available

3. **Node Affinity**
   - requiredDuringScheduling: "MUST go to SSD dock" (hard rule)
   - preferredDuringScheduling: "PREFER SSD dock" (soft rule, with weight)
   - Show: preference vs requirement with visual difference

4. **Pod Affinity**
   - Animation: Container wants to be near its friend (co-location)
   - "Place me where pod with label=frontend exists"
   - Topology key: same node, same zone, same rack

5. **Pod Anti-Affinity**
   - Animation: Container wants to be FAR from certain pods
   - "Don't place me where another replica exists"
   - Used for high availability

6. **Taints & Tolerations**
   - Animation: Dock has warning sign (taint): "GPU only"
   - Regular containers rejected
   - Container with special pass (toleration) accepted
   - Effects: NoSchedule (hard block), PreferNoSchedule (soft), NoExecute (evict existing)

7. **Pod Priority & Preemption**
   - Animation: VIP container arrives, no space
   - Ejects lowest priority containers to make room
   - Priority classes: System-Critical > High > Default > Low

8. **Pod Topology Spread Constraints**
   - Animation: Even distribution across zones/nodes
   - maxSkew: maximum imbalance allowed
   - Show: Before (unbalanced) → After (balanced) distribution

**Interactive Sandbox:**
- Place pods with different affinity rules
- Add taints to nodes → watch scheduling change
- Trigger preemption with priority containers
- Visualize topology spread across zones

---

### Chapter 10: Observatory Tower (Observability)

**Scene:** Tall observatory tower with monitoring screens, health dashboards, and event logs.

**Animated Sequences:**

1. **Liveness Probe**
   - Animation: Doctor visits container every N seconds
   - HTTP probe: checks health endpoint
   - Container unhealthy → doctor calls for restart (container replaced)
   - Show: initialDelaySeconds, periodSeconds, failureThreshold

2. **Readiness Probe**
   - Animation: Inspector checks if container is ready to receive deliveries
   - Not ready → removed from service endpoints (no traffic)
   - Ready again → added back

3. **Startup Probe**
   - Animation: Initial systems check for slow-starting containers
   - Runs before liveness/readiness probes take over
   - Prevents liveness probe from killing slow starters

4. **Probe Types Comparison**
   - Side-by-side animation of HTTP, TCP, Exec, gRPC probes
   - Each with different visual metaphor

5. **Metrics Server & Resource Monitoring**
   - Animation: Dashboard with real-time gauges
   - CPU, memory, network, disk metrics flowing in
   - Prometheus scraping metrics (collector robot visiting each container)

6. **Events**
   - Animation: Scrolling newspaper ticker at bottom of screen
   - "Pod created", "Container started", "Pulling image", "Node not ready"
   - Color-coded: Normal (blue), Warning (yellow)

7. **Logging**
   - Animation: Containers writing to logbooks (stdout/stderr)
   - Sidecar logging: assistant collecting logbooks
   - Central log aggregation: all logbooks sent to library

8. **Distributed Tracing**
   - Animation: Request travels through multiple services
   - Trace ID follows the request like a tracking number
   - Span visualization showing timing

**Interactive Sandbox:**
- Configure probes → watch health checks happen
- Make a container unhealthy → see restart/removal
- View live event stream during simulations
- Follow a request through multiple services (tracing)

---

### Chapter 11: Advanced Workshops (Extensions)

**Scene:** Research & development workshop with blueprint tables, robots, and custom machinery.

**Animated Sequences:**

1. **CRD (Custom Resource Definition)**
   - Animation: Blueprint for a new type of building
   - "Define a new resource type: Database"
   - City now understands what a "Database" is

2. **Custom Resource**
   - Animation: Building the custom facility from the blueprint
   - Creating an instance: `kind: Database, name: my-postgres`

3. **Operator Pattern**
   - Animation: Autonomous robot manager
   - Robot reads CR → performs complex operations (install, backup, scale, upgrade)
   - Reconciliation loop: robot continuously ensures CR matches actual state

4. **Finalizers**
   - Animation: "Do not demolish until cleanup complete" sign on building
   - Deletion requested → finalizer runs cleanup → then deletion proceeds

5. **Owner References & Garbage Collection**
   - Animation: Family tree of resources
   - Parent deleted → children cleaned up (cascading)
   - Or children orphaned (orphan policy)

6. **Admission Webhooks in Detail**
   - Animation: External validation/mutation service
   - Request → webhook called → response (approve/deny/modify)

7. **API Groups & Versions**
   - Animation: City departments (core, apps, batch, networking)
   - Version evolution: v1alpha1 → v1beta1 → v1

**Interactive Sandbox:**
- Create a CRD → create custom resources from it
- Build a simple operator loop visualization
- Watch garbage collection cascade

---

### Chapter 12: City Expansion (Ecosystem & Tools)

**Scene:** City planning department with blueprint packages, automation robots, and expansion maps.

**Animated Sequences:**

1. **Helm**
   - Animation: Blueprint package (chart) containing all building plans
   - `helm install` → all resources created from package
   - Values file: customization options for the blueprint
   - Repositories: blueprint libraries

2. **Kustomize**
   - Animation: Base blueprint + transparent overlay
   - Overlay changes specific values without modifying base
   - Multiple overlays: dev, staging, prod

3. **GitOps (ArgoCD/Flux)**
   - Animation: Robot reads blueprints from Git vault
   - Continuously compares Git state with city state
   - Drift detected → auto-reconcile
   - Git commit → automatic city update

4. **Service Mesh (Istio/Linkerd)**
   - Animation: Underground tunnel network connecting all buildings
   - Sidecar proxy at each building entrance
   - Features: mTLS (encrypted tunnels), traffic splitting, circuit breaking
   - Observability: cameras in every tunnel

5. **Knative (Serverless)**
   - Animation: Buildings that materialize when visitors arrive
   - Scale to zero: building fades out when idle
   - Cold start: building reconstruction animation

6. **Velero (Backup)**
   - Animation: Photographer taking snapshots of entire city
   - Stored in vault
   - Disaster → restore from snapshot

7. **Cost Management**
   - Animation: Budget dashboard
   - Resource usage → cost mapping
   - Right-sizing recommendations

**Interactive Sandbox:**
- Install a Helm chart (visual deployment)
- Apply Kustomize overlays
- GitOps: change Git → watch city update
- Service mesh: visualize traffic flow with mTLS

---

### Chapter 13: Sister Cities (Multi-Cluster & Beyond)

**Scene:** Birds-eye view of multiple cities (clusters) connected by highways and communication lines.

**Animated Sequences:**

1. **Cluster Federation**
   - Animation: Multiple harbor cities coordinated by a central council
   - Resources synchronized across cities

2. **Multi-cluster Services**
   - Animation: Ferry routes between cities
   - Service discovery spanning clusters

3. **Managed Kubernetes (EKS/GKE/AKS)**
   - Animation: City Hall managed by cloud provider (marked with cloud logo)
   - You manage the docks and cargo, provider manages City Hall

4. **Hybrid Cloud**
   - Animation: On-premise city + cloud city connected
   - Workloads flowing between them

5. **Edge Computing**
   - Animation: Small satellite cities (k3s) at the edge
   - Lightweight, resource-constrained

6. **Development Tools**
   - Animation: Miniature model cities (Minikube, Kind, k3d) on a workbench
   - For testing before deploying to real city
   - Telepresence: tunnel from workbench to real city

**Interactive Sandbox:**
- Visualize multi-cluster topology
- Compare managed K8s offerings
- Simulate edge deployment

---

## 7. Detailed File & Folder Structure

```
k8s-visual-explorer/
├── .github/
│   └── workflows/
│       └── deploy.yml              # GitHub Actions for GitHub Pages
├── public/
│   ├── assets/
│   │   ├── sprites/                # PixiJS sprite sheets
│   │   │   ├── characters/         # Foreman, inspector, guard, etc.
│   │   │   ├── buildings/          # City hall, docks, warehouses
│   │   │   ├── containers/         # Pods, shipping containers
│   │   │   ├── vehicles/           # Buses, trucks, ferries
│   │   │   ├── ui/                 # Buttons, gauges, meters
│   │   │   └── effects/            # Particles, glows, trails
│   │   ├── backgrounds/            # Scene backgrounds
│   │   ├── icons/                  # K8s concept icons
│   │   └── sounds/                 # Optional ambient sounds
│   ├── favicon.svg
│   └── index.html
├── src/
│   ├── main.tsx                    # Entry point
│   ├── App.tsx                     # Root component
│   ├── routes.tsx                  # Route definitions
│   │
│   ├── components/                 # Shared/reusable components
│   │   ├── layout/
│   │   │   ├── AppShell.tsx        # Main layout wrapper
│   │   │   ├── TopNav.tsx          # Top navigation bar
│   │   │   ├── Sidebar.tsx         # Chapter concept tree
│   │   │   ├── Breadcrumb.tsx      # Navigation breadcrumb
│   │   │   └── MiniMap.tsx         # World map mini-view
│   │   ├── ui/
│   │   │   ├── Button.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── Tooltip.tsx
│   │   │   ├── Modal.tsx
│   │   │   ├── ProgressBar.tsx
│   │   │   ├── Badge.tsx
│   │   │   ├── Gauge.tsx           # Animated gauge meter
│   │   │   ├── Counter.tsx         # Animated counter
│   │   │   └── Toggle.tsx
│   │   ├── code/
│   │   │   ├── CodeBlock.tsx       # Syntax highlighted YAML/JSON
│   │   │   ├── YAMLExample.tsx     # K8s manifest examples
│   │   │   └── TerminalOutput.tsx  # kubectl output display
│   │   ├── animation/
│   │   │   ├── FadeIn.tsx          # Framer Motion wrappers
│   │   │   ├── SlideIn.tsx
│   │   │   ├── AnimatedList.tsx
│   │   │   ├── PulseAnimation.tsx
│   │   │   ├── ParticleEffect.tsx  # PixiJS particles
│   │   │   └── SpriteCharacter.tsx # Animated sprite component
│   │   ├── concept/
│   │   │   ├── ConceptView.tsx     # Full concept display
│   │   │   ├── ConceptHeader.tsx   # Title + metaphor
│   │   │   ├── ExplanationPanel.tsx# Technical explanation
│   │   │   ├── MetaphorPanel.tsx   # Visual metaphor explanation
│   │   │   ├── RelatedConcepts.tsx # Links to related concepts
│   │   │   └── ConceptDiagram.tsx  # React Flow diagram
│   │   ├── sandbox/
│   │   │   ├── SandboxContainer.tsx# Interactive "try it" wrapper
│   │   │   ├── DragDropArea.tsx    # Drag-and-drop zone
│   │   │   ├── SimulationControls.tsx # Play/pause/speed
│   │   │   └── StateViewer.tsx     # Current state display
│   │   └── search/
│   │       ├── SearchOverlay.tsx   # Global search (Cmd+K)
│   │       └── SearchResults.tsx
│   │
│   ├── scenes/                     # PixiJS scene renderers
│   │   ├── WorldMapScene.tsx       # Top-level harbor city view
│   │   ├── shared/
│   │   │   ├── SceneContainer.tsx  # PixiJS canvas wrapper
│   │   │   ├── Camera.tsx          # Pan/zoom controls
│   │   │   ├── Water.tsx           # Animated water
│   │   │   ├── Sky.tsx             # Day/night sky
│   │   │   ├── Grid.tsx            # Alignment grid
│   │   │   └── Dock.tsx            # Reusable dock sprite
│   │   └── chapters/
│   │       ├── Ch1CityOverview.tsx
│   │       ├── Ch2CityHall.tsx
│   │       ├── Ch3Docks.tsx
│   │       ├── Ch4ShippingOps.tsx
│   │       ├── Ch5RoadNetwork.tsx
│   │       ├── Ch6Warehouses.tsx
│   │       ├── Ch7Security.tsx
│   │       ├── Ch8Scaling.tsx
│   │       ├── Ch9Scheduling.tsx
│   │       ├── Ch10Observatory.tsx
│   │       ├── Ch11Workshops.tsx
│   │       ├── Ch12Expansion.tsx
│   │       └── Ch13SisterCities.tsx
│   │
│   ├── chapters/                   # Chapter page components
│   │   ├── Chapter.tsx             # Generic chapter wrapper
│   │   ├── ch1-core/
│   │   │   ├── index.tsx           # Chapter 1 overview
│   │   │   ├── ClusterConcept.tsx
│   │   │   ├── NodeConcept.tsx
│   │   │   ├── PodConcept.tsx
│   │   │   ├── ContainerConcept.tsx
│   │   │   ├── NamespaceConcept.tsx
│   │   │   ├── LabelSelectorConcept.tsx
│   │   │   ├── AnnotationConcept.tsx
│   │   │   └── KubectlConcept.tsx
│   │   ├── ch2-control-plane/
│   │   │   ├── index.tsx
│   │   │   ├── ApiServerConcept.tsx
│   │   │   ├── EtcdConcept.tsx
│   │   │   ├── SchedulerConcept.tsx
│   │   │   ├── ControllerManagerConcept.tsx
│   │   │   ├── CloudControllerConcept.tsx
│   │   │   └── ReconciliationConcept.tsx
│   │   ├── ch3-node/
│   │   │   ├── index.tsx
│   │   │   ├── KubeletConcept.tsx
│   │   │   ├── KubeProxyConcept.tsx
│   │   │   ├── ContainerRuntimeConcept.tsx
│   │   │   ├── NodeStatusConcept.tsx
│   │   │   ├── HeartbeatConcept.tsx
│   │   │   └── StaticPodsConcept.tsx
│   │   ├── ch4-workloads/
│   │   │   ├── index.tsx
│   │   │   ├── DeploymentConcept.tsx
│   │   │   ├── ReplicaSetConcept.tsx
│   │   │   ├── StatefulSetConcept.tsx
│   │   │   ├── DaemonSetConcept.tsx
│   │   │   ├── JobConcept.tsx
│   │   │   ├── CronJobConcept.tsx
│   │   │   ├── PodLifecycleConcept.tsx
│   │   │   ├── InitContainerConcept.tsx
│   │   │   ├── SidecarConcept.tsx
│   │   │   └── EphemeralContainerConcept.tsx
│   │   ├── ch5-networking/
│   │   │   ├── index.tsx
│   │   │   ├── ServiceClusterIPConcept.tsx
│   │   │   ├── ServiceNodePortConcept.tsx
│   │   │   ├── ServiceLoadBalancerConcept.tsx
│   │   │   ├── ServiceExternalNameConcept.tsx
│   │   │   ├── HeadlessServiceConcept.tsx
│   │   │   ├── IngressConcept.tsx
│   │   │   ├── IngressControllerConcept.tsx
│   │   │   ├── GatewayAPIConcept.tsx
│   │   │   ├── NetworkPolicyConcept.tsx
│   │   │   ├── CoreDNSConcept.tsx
│   │   │   └── EndpointSliceConcept.tsx
│   │   ├── ch6-storage/
│   │   │   ├── index.tsx
│   │   │   ├── VolumeConcept.tsx
│   │   │   ├── PersistentVolumeConcept.tsx
│   │   │   ├── PVCConcept.tsx
│   │   │   ├── StorageClassConcept.tsx
│   │   │   ├── DynamicProvisioningConcept.tsx
│   │   │   ├── CSIConcept.tsx
│   │   │   ├── VolumeSnapshotConcept.tsx
│   │   │   └── AccessModesConcept.tsx
│   │   ├── ch7-security/
│   │   │   ├── index.tsx
│   │   │   ├── ConfigMapConcept.tsx
│   │   │   ├── SecretConcept.tsx
│   │   │   ├── RBACConcept.tsx
│   │   │   ├── ServiceAccountConcept.tsx
│   │   │   ├── PodSecurityConcept.tsx
│   │   │   ├── AdmissionControllerConcept.tsx
│   │   │   ├── ResourceQuotaConcept.tsx
│   │   │   └── LimitRangeConcept.tsx
│   │   ├── ch8-scaling/
│   │   │   ├── index.tsx
│   │   │   ├── ManualScalingConcept.tsx
│   │   │   ├── HPAConcept.tsx
│   │   │   ├── VPAConcept.tsx
│   │   │   ├── ClusterAutoscalerConcept.tsx
│   │   │   ├── ResourceRequestsLimitsConcept.tsx
│   │   │   ├── QoSClassesConcept.tsx
│   │   │   ├── RollingUpdateConcept.tsx
│   │   │   ├── RollbackConcept.tsx
│   │   │   ├── CanaryDeploymentConcept.tsx
│   │   │   └── BlueGreenConcept.tsx
│   │   ├── ch9-scheduling/
│   │   │   ├── index.tsx
│   │   │   ├── SchedulingPipelineConcept.tsx
│   │   │   ├── NodeAffinityConcept.tsx
│   │   │   ├── PodAffinityConcept.tsx
│   │   │   ├── TaintsTolerationsConcept.tsx
│   │   │   ├── PriorityPreemptionConcept.tsx
│   │   │   └── TopologySpreadConcept.tsx
│   │   ├── ch10-observability/
│   │   │   ├── index.tsx
│   │   │   ├── LivenessProbe.tsx
│   │   │   ├── ReadinessProbe.tsx
│   │   │   ├── StartupProbe.tsx
│   │   │   ├── MetricsConcept.tsx
│   │   │   ├── EventsConcept.tsx
│   │   │   ├── LoggingConcept.tsx
│   │   │   └── TracingConcept.tsx
│   │   ├── ch11-extensions/
│   │   │   ├── index.tsx
│   │   │   ├── CRDConcept.tsx
│   │   │   ├── OperatorConcept.tsx
│   │   │   ├── FinalizerConcept.tsx
│   │   │   ├── GarbageCollectionConcept.tsx
│   │   │   ├── APIGroupsConcept.tsx
│   │   │   └── WebhooksConcept.tsx
│   │   ├── ch12-ecosystem/
│   │   │   ├── index.tsx
│   │   │   ├── HelmConcept.tsx
│   │   │   ├── KustomizeConcept.tsx
│   │   │   ├── GitOpsConcept.tsx
│   │   │   ├── ServiceMeshConcept.tsx
│   │   │   ├── KnativeConcept.tsx
│   │   │   ├── VeleroConcept.tsx
│   │   │   └── CostManagementConcept.tsx
│   │   └── ch13-multicluster/
│   │       ├── index.tsx
│   │       ├── FederationConcept.tsx
│   │       ├── ManagedK8sConcept.tsx
│   │       ├── HybridCloudConcept.tsx
│   │       ├── EdgeComputingConcept.tsx
│   │       └── DevToolsConcept.tsx
│   │
│   ├── simulations/                # Full-screen interactive simulations
│   │   ├── PodSchedulingSimulation.tsx
│   │   ├── RollingUpdateSimulation.tsx
│   │   ├── NetworkTrafficSimulation.tsx
│   │   ├── AutoscalingSimulation.tsx
│   │   ├── ReconciliationSimulation.tsx
│   │   ├── StorageLifecycleSimulation.tsx
│   │   ├── RBACSimulation.tsx
│   │   └── ServiceMeshSimulation.tsx
│   │
│   ├── data/                       # Static data & content
│   │   ├── chapters.ts             # Chapter definitions
│   │   ├── concepts.ts             # All concept metadata
│   │   ├── conceptRelationships.ts # Concept graph (for related concepts)
│   │   ├── yamlExamples.ts         # All YAML/manifest examples
│   │   ├── metaphors.ts            # Metaphor descriptions
│   │   └── glossary.ts             # K8s glossary
│   │
│   ├── store/                      # Zustand stores
│   │   ├── useProgressStore.ts     # User progress tracking
│   │   ├── useSimulationStore.ts   # Simulation state
│   │   ├── useNavigationStore.ts   # Current chapter/concept
│   │   └── useSettingsStore.ts     # User preferences
│   │
│   ├── hooks/                      # Custom React hooks
│   │   ├── useAnimation.ts         # Animation control helpers
│   │   ├── useSimulation.ts        # Simulation lifecycle
│   │   ├── useKeyboard.ts          # Keyboard navigation
│   │   ├── useProgress.ts          # Progress tracking
│   │   └── useSearch.ts            # Search functionality
│   │
│   ├── lib/                        # Utilities
│   │   ├── animations.ts           # Shared animation variants
│   │   ├── colors.ts               # Color palette
│   │   ├── spriteLoader.ts         # PixiJS sprite loading
│   │   ├── constants.ts            # App-wide constants
│   │   └── helpers.ts              # Utility functions
│   │
│   ├── types/                      # TypeScript types
│   │   ├── concept.ts              # Concept, Chapter types
│   │   ├── simulation.ts           # Simulation state types
│   │   ├── animation.ts            # Animation config types
│   │   └── store.ts                # Store state types
│   │
│   └── styles/
│       ├── globals.css             # Global styles + Tailwind imports
│       ├── animations.css          # Keyframe animations
│       └── themes.css              # Color themes
│
├── .npmrc                          # registry=https://registry.npmjs.org/
├── .gitignore
├── index.html                      # Vite entry HTML
├── package.json
├── tsconfig.json
├── tsconfig.node.json
├── vite.config.ts                  # Vite config with base path for GH Pages
├── tailwind.config.ts
├── postcss.config.js
└── README.md
```

---

## 8. Implementation Phases

### Phase 1: Project Foundation (Week 1)
**Goal:** Skeleton app with routing, layout, and one working chapter

**Tasks:**
1. Initialize Vite + React + TypeScript project
2. Install dependencies: framer-motion, pixi.js, @pixi/react, reactflow, zustand, react-router-dom, tailwindcss, lucide-react, prismjs (syntax highlighting)
3. Create `.npmrc` with `registry=https://registry.npmjs.org/`
4. Configure Tailwind CSS
5. Set up HashRouter with all chapter routes
6. Build AppShell layout (TopNav, Sidebar, MainContent)
7. Create Zustand stores (progress, navigation, settings)
8. Create shared UI components (Button, Card, Tooltip, ProgressBar, Badge)
9. Create ConceptView component template
10. Create CodeBlock component with syntax highlighting
11. Build SearchOverlay (Cmd+K)
12. Implement Chapter 1: Core Fundamentals (all concepts)
13. Create WorldMapScene (PixiJS) — basic harbor city with clickable areas
14. Set up GitHub Actions for deployment
15. Deploy to GitHub Pages — verify working

**Deliverable:** Working app with navigation, Chapter 1 fully implemented, deployable

---

### Phase 2: Control Plane & Node Chapters (Week 2)
**Goal:** Chapters 2-3 with animated control plane and node components

**Tasks:**
1. Create City Hall scene (Ch2) with animated offices
2. Implement API Server request flow animation
3. Implement etcd distributed ledger animation
4. Implement Scheduler pipeline animation (Filter → Score → Bind)
5. Implement Controller Manager reconciliation loop animation
6. Create Dock scene (Ch3) with kubelet, kube-proxy, container runtime
7. Implement heartbeat mechanism animation
8. Implement node failure simulation
9. Create Reconciliation Simulation (full-screen)
10. Add YAML examples for all Chapter 2-3 concepts
11. Wire up progress tracking

**Deliverable:** Chapters 1-3 complete, core architecture visualized

---

### Phase 3: Workloads Chapter (Week 3)
**Goal:** Chapter 4 — all workload types animated

**Tasks:**
1. Implement Deployment → ReplicaSet → Pod hierarchy animation
2. Implement StatefulSet ordered creation/stable identity
3. Implement DaemonSet one-per-node guarantee
4. Implement Job completion and CronJob scheduling
5. Implement Pod Lifecycle state machine animation
6. Implement Init Container, Sidecar, Ephemeral Container animations
7. Create Container Lifecycle Hooks animation
8. Build interactive sandbox for scaling Deployments
9. Add YAML examples for all workload types

**Deliverable:** Chapter 4 complete

---

### Phase 4: Networking Chapter (Week 4)
**Goal:** Chapter 5 — full networking visualization

**Tasks:**
1. Build road network scene with animated traffic
2. Implement ClusterIP service animation (internal routing)
3. Implement NodePort service animation (external gate)
4. Implement LoadBalancer animation (ferry terminal)
5. Implement ExternalName animation (DNS redirect)
6. Implement Headless Service animation (direct connections)
7. Implement Ingress + Controller animation (city gate)
8. Implement Gateway API animation (multi-lane toll)
9. Implement NetworkPolicy animation (barriers)
10. Implement CoreDNS animation (directory lookup)
11. Build Network Traffic Simulation (full-screen)

**Deliverable:** Chapter 5 complete

---

### Phase 5: Storage & Security (Week 5)
**Goal:** Chapters 6-7

**Tasks:**
1. Build warehouse district scene
2. Implement PV → PVC → Pod binding animation
3. Implement StorageClass tier comparison
4. Implement Dynamic Provisioning animation
5. Implement Volume Snapshot/Restore animation
6. Build security HQ scene
7. Implement RBAC full flow animation (User → RoleBinding → Role → Resource)
8. Implement ConfigMap/Secret animations
9. Implement Pod Security Standards tiers
10. Implement Admission Controller pipeline
11. Implement Resource Quota/LimitRange animations
12. Build RBAC Simulation and Storage Lifecycle Simulation

**Deliverable:** Chapters 6-7 complete

---

### Phase 6: Scaling, Updates & Scheduling (Week 6)
**Goal:** Chapters 8-9

**Tasks:**
1. Build operations command center scene
2. Implement HPA auto-scaling animation (THE key animation)
3. Implement VPA resource adjustment animation
4. Implement Cluster Autoscaler (dock construction)
5. Implement QoS classes and OOM/throttling
6. Implement Rolling Update flagship animation
7. Implement Rollback animation
8. Implement Canary and Blue-Green comparison
9. Build scheduling office scene
10. Implement scheduling pipeline animation
11. Implement Taints/Tolerations animation
12. Implement Priority/Preemption animation
13. Implement Topology Spread animation
14. Build Autoscaling Simulation and Pod Scheduling Simulation

**Deliverable:** Chapters 8-9 complete

---

### Phase 7: Observability & Extensions (Week 7)
**Goal:** Chapters 10-11

**Tasks:**
1. Build observatory tower scene
2. Implement probe animations (Liveness, Readiness, Startup)
3. Implement metrics dashboard with live gauges
4. Implement event stream animation
5. Implement logging pipeline animation
6. Implement distributed tracing animation
7. Build workshop scene
8. Implement CRD + CR creation animation
9. Implement Operator pattern reconciliation animation
10. Implement Finalizer lifecycle animation
11. Implement Garbage Collection cascading animation
12. Implement Admission Webhook flow

**Deliverable:** Chapters 10-11 complete

---

### Phase 8: Ecosystem & Multi-Cluster (Week 8)
**Goal:** Chapters 12-13 + polish

**Tasks:**
1. Implement Helm chart installation animation
2. Implement Kustomize overlay animation
3. Implement GitOps continuous reconciliation animation
4. Implement Service Mesh underground tunnel animation
5. Implement Knative scale-to-zero animation
6. Implement Velero backup/restore animation
7. Build multi-city (multi-cluster) scene
8. Implement Federation animation
9. Implement Managed K8s comparison
10. Implement Edge Computing visualization
11. Build Service Mesh Simulation

**Deliverable:** All 13 chapters complete

---

### Phase 9: Polish & Optimization (Week 9)
**Goal:** Production-quality experience

**Tasks:**
1. Performance optimization (lazy loading, code splitting per chapter)
2. Add keyboard navigation (arrow keys, escape, etc.)
3. Add progress persistence (localStorage)
4. Add concept search with fuzzy matching
5. Add concept relationship graph (click any concept → see related)
6. Add "quick reference" glossary
7. Mobile responsiveness (touch gestures for PixiJS)
8. Cross-browser testing
9. Accessibility (ARIA labels, keyboard focus, reduced motion)
10. SEO (meta tags, Open Graph)
11. Final GitHub Pages deployment + custom domain (optional)
12. Write README with screenshots

**Deliverable:** Production-ready, deployed application

---

## 9. Animation & Interaction Patterns

### Standard Concept Animation Pattern

Every concept follows this structure:

```typescript
// Pattern for each concept animation
interface ConceptAnimation {
  // Phase 1: Introduction (2-3 seconds)
  intro: {
    type: 'fade-in' | 'zoom-in' | 'slide-in';
    elements: string[]; // What appears
    narration: string;  // Text explanation shown
  };

  // Phase 2: Demonstration (5-10 seconds, loopable)
  demo: {
    type: 'sequence' | 'parallel' | 'interactive';
    steps: AnimationStep[];
    loop: boolean;
    speed: 'slow' | 'normal' | 'fast'; // User controllable
  };

  // Phase 3: Interactive (user-driven)
  sandbox: {
    actions: UserAction[];  // What user can do
    feedback: Feedback[];   // What happens in response
  };
}
```

### Framer Motion Variants (shared)

```typescript
// src/lib/animations.ts
export const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export const staggerChildren = {
  visible: { transition: { staggerChildren: 0.1 } },
};

export const scaleIn = {
  hidden: { scale: 0, opacity: 0 },
  visible: { scale: 1, opacity: 1, transition: { type: 'spring' } },
};

export const slideFromLeft = {
  hidden: { x: -100, opacity: 0 },
  visible: { x: 0, opacity: 1, transition: { type: 'spring', damping: 20 } },
};

export const pulseGlow = {
  animate: {
    boxShadow: [
      '0 0 0 0 rgba(59, 130, 246, 0.5)',
      '0 0 0 10px rgba(59, 130, 246, 0)',
    ],
    transition: { duration: 1.5, repeat: Infinity },
  },
};
```

### PixiJS Scene Pattern

```typescript
// Pattern for each chapter's PixiJS scene
const ChapterScene: React.FC = () => {
  return (
    <Stage width={1200} height={600} options={{ backgroundAlpha: 0 }}>
      {/* Background layer */}
      <BackgroundLayer />

      {/* Interactive elements layer */}
      <Container>
        {nodes.map(node => (
          <DockSprite
            key={node.id}
            position={node.position}
            onClick={() => selectConcept(node.concept)}
            isActive={selectedConcept === node.concept}
          />
        ))}
      </Container>

      {/* Animation layer */}
      <AnimationLayer activeAnimation={currentAnimation} />

      {/* UI overlay layer */}
      <UIOverlay labels={visibleLabels} />
    </Stage>
  );
};
```

### Interaction Types

| Type | Library | Use Case |
|------|---------|----------|
| Click to explore | Framer Motion | Click concept → expand detail |
| Hover to preview | Framer Motion | Hover element → show tooltip + glow |
| Drag and drop | @dnd-kit or framer-motion drag | Move pods to nodes in sandbox |
| Slider controls | React + Framer Motion | HPA threshold, replica count |
| Timeline scrubbing | Custom + Framer Motion | Scrub through rolling update |
| Pan & zoom | PixiJS viewport | Navigate world map |
| Toggle switches | React + Framer Motion | Enable/disable features |

---

## 10. State Management Design

### Zustand Store Structure

```typescript
// src/store/useProgressStore.ts
interface ProgressStore {
  completedConcepts: Set<string>;     // concept IDs
  currentChapter: number;              // 1-13
  currentConcept: string | null;       // concept ID
  totalConcepts: number;               // ~200
  completeConcept: (id: string) => void;
  resetProgress: () => void;
  getChapterProgress: (chapter: number) => number; // percentage
  getOverallProgress: () => number;
}

// src/store/useSimulationStore.ts
interface SimulationStore {
  isRunning: boolean;
  speed: number;                       // 0.5x, 1x, 2x
  currentStep: number;
  totalSteps: number;
  entities: SimulationEntity[];        // pods, nodes, services, etc.
  start: () => void;
  pause: () => void;
  reset: () => void;
  setSpeed: (speed: number) => void;
  nextStep: () => void;
  addEntity: (entity: SimulationEntity) => void;
  removeEntity: (id: string) => void;
  updateEntity: (id: string, updates: Partial<SimulationEntity>) => void;
}

// src/store/useSettingsStore.ts
interface SettingsStore {
  soundEnabled: boolean;
  animationSpeed: 'slow' | 'normal' | 'fast';
  reducedMotion: boolean;
  theme: 'light' | 'dark';
  toggleSound: () => void;
  setAnimationSpeed: (speed: string) => void;
  toggleTheme: () => void;
}

// src/store/useNavigationStore.ts
interface NavigationStore {
  sidebarOpen: boolean;
  searchOpen: boolean;
  currentView: 'worldmap' | 'chapter' | 'concept' | 'simulation';
  breadcrumb: BreadcrumbItem[];
  toggleSidebar: () => void;
  toggleSearch: () => void;
  navigateTo: (view: string, params?: object) => void;
}
```

### Persistence

- Progress saved to **localStorage** so users don't lose their place
- Settings saved to **localStorage**
- Zustand `persist` middleware used

---

## 11. Routing & Navigation

### Route Structure (HashRouter for GitHub Pages)

```typescript
// src/routes.tsx
const routes = [
  { path: '/',                          element: <WorldMap /> },
  { path: '/chapter/:chapterId',        element: <ChapterOverview /> },
  { path: '/chapter/:chapterId/:conceptId', element: <ConceptView /> },
  { path: '/simulation/:simId',         element: <SimulationView /> },
  { path: '/glossary',                  element: <Glossary /> },
  { path: '/search',                    element: <SearchResults /> },
  { path: '/progress',                  element: <ProgressDashboard /> },
];
```

### Navigation Flow

```
World Map (/)
  ├── Click "City Hall" → /chapter/2 (Chapter Overview)
  │   ├── Click "API Server" → /chapter/2/api-server (Concept View)
  │   ├── Click "etcd" → /chapter/2/etcd
  │   └── Click "Start Simulation" → /simulation/reconciliation
  ├── Click "The Docks" → /chapter/3
  ├── Click "Road Network" → /chapter/5
  └── ...
```

### Keyboard Navigation

| Key | Action |
|-----|--------|
| `→` / `←` | Next/Previous concept in chapter |
| `↑` / `↓` | Next/Previous chapter |
| `Cmd+K` | Open search overlay |
| `Escape` | Close panel / Go back |
| `Space` | Play/Pause simulation |
| `1-9` | Jump to chapter |
| `?` | Show keyboard shortcuts |

---

## 12. Deployment (GitHub Pages)

### Vite Configuration

```typescript
// vite.config.ts
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: '/k8s-visual-explorer/',  // GitHub repo name
  build: {
    outDir: 'dist',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor': ['react', 'react-dom', 'react-router-dom'],
          'animation': ['framer-motion'],
          'pixi': ['pixi.js', '@pixi/react'],
          'reactflow': ['reactflow'],
        },
      },
    },
  },
});
```

### GitHub Actions Workflow

```yaml
# .github/workflows/deploy.yml
name: Deploy to GitHub Pages

on:
  push:
    branches: ['main']

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: 'pages'
  cancel-in-progress: false

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: 'npm'
      - run: npm ci
      - run: npm run build
      - uses: actions/upload-pages-artifact@v3
        with:
          path: ./dist

  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    needs: build
    steps:
      - id: deployment
        uses: actions/deploy-pages@v4
```

### `package.json` Scripts

```json
{
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview",
    "deploy": "gh-pages -d dist",
    "lint": "eslint . --ext ts,tsx",
    "type-check": "tsc --noEmit"
  }
}
```

---

## 13. Repository Setup Instructions

### Step 1: Create the GitHub Repository

1. Go to https://github.com/new
2. Repository name: `k8s-visual-explorer`
3. Description: "Interactive 2D animated visual explorer for learning all Kubernetes concepts"
4. Public repository
5. Add `.gitignore` template: **Node**
6. License: MIT
7. Click "Create repository"

### Step 2: Clone and Initialize

```bash
git clone https://github.com/<your-username>/k8s-visual-explorer.git
cd k8s-visual-explorer
```

### Step 3: Enable GitHub Pages

1. Go to repository → Settings → Pages
2. Source: **GitHub Actions**
3. Save

### Step 4: Start Implementation

Open the repo in your editor and start with Phase 1 using this plan as the guide. When you open Claude Code in the cloned repo, provide this plan and say:

> "Implement Phase 1 of the K8s Visual Explorer according to the implementation plan."

Then proceed phase by phase.

---

## Appendix A: Key Dependencies (package.json)

```json
{
  "name": "k8s-visual-explorer",
  "version": "0.1.0",
  "type": "module",
  "dependencies": {
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "react-router-dom": "^6.28.0",
    "framer-motion": "^11.15.0",
    "pixi.js": "^8.6.0",
    "@pixi/react": "^8.0.0",
    "reactflow": "^11.11.0",
    "zustand": "^5.0.0",
    "lucide-react": "^0.460.0",
    "prismjs": "^1.29.0",
    "clsx": "^2.1.1"
  },
  "devDependencies": {
    "@types/react": "^18.3.0",
    "@types/react-dom": "^18.3.0",
    "@vitejs/plugin-react": "^4.3.0",
    "typescript": "^5.6.0",
    "vite": "^5.4.0",
    "tailwindcss": "^3.4.0",
    "postcss": "^8.4.0",
    "autoprefixer": "^10.4.0",
    "eslint": "^9.0.0",
    "gh-pages": "^6.2.0"
  }
}
```

## Appendix B: Color Palette

```typescript
// src/lib/colors.ts
export const palette = {
  // K8s official blue
  k8sBlue: '#326CE5',
  k8sLightBlue: '#7AB6F5',

  // Chapter colors (each chapter has a distinct color)
  chapters: {
    1: '#3B82F6',   // Blue — Core
    2: '#8B5CF6',   // Purple — Control Plane
    3: '#F59E0B',   // Amber — Node
    4: '#10B981',   // Emerald — Workloads
    5: '#EC4899',   // Pink — Networking
    6: '#F97316',   // Orange — Storage
    7: '#EF4444',   // Red — Security
    8: '#06B6D4',   // Cyan — Scaling
    9: '#84CC16',   // Lime — Scheduling
    10: '#A855F7',  // Violet — Observability
    11: '#6366F1',  // Indigo — Extensions
    12: '#14B8A6',  // Teal — Ecosystem
    13: '#D946EF',  // Fuchsia — Multi-cluster
  },

  // Entity colors
  pod: '#10B981',
  node: '#F59E0B',
  service: '#EC4899',
  volume: '#F97316',
  namespace: '#8B5CF6',
  controlPlane: '#326CE5',

  // State colors
  running: '#10B981',
  pending: '#F59E0B',
  failed: '#EF4444',
  succeeded: '#3B82F6',
  terminating: '#9CA3AF',

  // UI
  background: '#0F172A',
  surface: '#1E293B',
  text: '#F8FAFC',
  textMuted: '#94A3B8',
  border: '#334155',
};
```

## Appendix C: Concept Data Schema

```typescript
// src/types/concept.ts
export interface Concept {
  id: string;                    // e.g., 'pod', 'deployment', 'hpa'
  name: string;                  // e.g., 'Pod'
  chapter: number;               // 1-13
  category: string;              // e.g., 'Core', 'Workloads'
  metaphor: string;              // e.g., 'Shipping Container Group'
  shortDescription: string;      // One-liner
  fullDescription: string;       // Detailed explanation (markdown)
  visualDescription: string;     // How it looks in the city
  yamlExample?: string;          // Kubernetes YAML manifest
  relatedConcepts: string[];     // IDs of related concepts
  prerequisites: string[];       // Concepts that should be learned first
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  icon: string;                  // Lucide icon name
  color: string;                 // Hex color
  animationType: 'sequence' | 'interactive' | 'simulation';
  sandboxActions?: string[];     // Available sandbox interactions
}

export interface Chapter {
  id: number;
  title: string;
  subtitle: string;              // Metaphor name
  description: string;
  color: string;
  icon: string;
  concepts: string[];            // Concept IDs in order
  scene: string;                 // PixiJS scene identifier
  simulation?: string;           // Optional full simulation ID
}
```

---

**Total estimated scope:** ~200+ concept pages, 13 chapter scenes, 8 full simulations, interactive sandboxes throughout.

**Live URL (after deployment):** `https://<username>.github.io/k8s-visual-explorer/`
