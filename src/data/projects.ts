import type { ProjectCaseStudy } from '../types/portfolio';

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'merchantops-ai',
    slug: 'merchantops-ai',
    number: '01',
    title: 'MerchantOps AI / RTO Sentinel',
    subtitle: 'Risk Prediction, Payment Intelligence & Governed Decision Automation',
    category: 'AI / MACHINE LEARNING',
    year: '2026',
    summary:
      'An intelligent risk prediction and merchant analytics system designed to surface shipment and transaction risks, model return-to-origin and failure drivers, and support explainable, governed operational decisions.',
    technologies: [
      'Python',
      'XGBoost',
      'Machine Learning',
      'SHAP',
      'Data Analytics',
      'FastAPI',
      'Streamlit',
      'PostgreSQL',
    ],
    visualKind: 'merchantops',
    repoUrl: 'https://github.com/AbhishekRBiradar/MerchantOps-AI',
    repoName: 'AbhishekRBiradar/MerchantOps-AI',
    overview:
      'MerchantOps AI connects transactional commerce signals with machine-learning risk scoring and governed decision workflows. Built around the MerchantOps-AI platform alongside RTO risk-analytics modeling, it brings together customer-journey telemetry, payment/order risk scoring, recovery simulation, and explainable operational recommendations inside a dark analytical interface.',
    problemStatement:
      'Online merchants and logistics teams frequently lose margin to unflagged high-risk orders, payment failures, and return-to-origin (RTO) outcomes. Raw transaction logs rarely tell operators why an order is risky, which behavioral or fulfillment factors drive loss, or which intervention is safe to trigger automatically.',
    proposedSolution:
      'Combine gradient-boosted risk classification (XGBoost & scikit-learn) and SHAP feature attribution with a multi-agent operational backend (FastAPI + PostgreSQL) that scores order/payment risk, simulates recovery actions, enforces safety guardrails, and exposes explainable decision drivers in a Streamlit operations console.',
    architectureSummary:
      'Signals from checkout, Razorpay test-mode verification/webhooks, and order profiles flow through a FastAPI service layer into Revenue, Risk, Simulation, and Decision modules, persisted with PostgreSQL JSONB audit tables and surfaced for operator review.',
    architectureLayers: [
      {
        step: '01',
        title: 'Signal & Order Ingestion',
        detail:
          'FastAPI endpoints and idempotent webhook handlers capture cart state, payment attempts, and order-level risk attributes.',
      },
      {
        step: '02',
        title: 'Risk Scoring & Explainability',
        detail:
          'XGBoost and scikit-learn scoring pipelines compute risk scores while SHAP-style feature attributions isolate key risk drivers.',
      },
      {
        step: '03',
        title: 'Simulation & Decision Guardrails',
        detail:
          'Evaluates candidate interventions (RETRY_NOW, RETRY_LATER, REVIEW, DO_NOTHING) against expected value and governance rules.',
      },
      {
        step: '04',
        title: 'Audit Trail & Analytics Dashboard',
        detail:
          'PostgreSQL JSONB tables log every decision trace and expose scenario inspection inside the Streamlit merchant console.',
      },
    ],
    implementationDetails: [
      'Implemented modular Python backend packages separating agents, commerce workflows, database adapters, and FastAPI routes (`backend/main.py`).',
      'Integrated HMAC-SHA256 webhook signature verification and idempotent webhook persistence in PostgreSQL (`psycopg`).',
      'Added deterministic governance guardrails so automated recommendations remain bounded, auditable, and inspectable before action.',
      'Validated backend endpoints and decision logic with an automated Pytest suite (`tests/`).',
    ],
    challengesAndLearnings: [
      'Designing decision guardrails that separate model confidence from policy authority prevented silent over-triggering on borderline orders.',
      'Structuring audit logs alongside feature explanations made risk scoring actionable for operators instead of acting as a black-box score.',
      'Balancing real-time checkout latency with asynchronous webhook reconciliation reinforced idempotency patterns in transactional systems.',
    ],
    visualNotes: {
      primaryLabel: 'RISK SIGNAL MATRIX',
      secondaryLabel: 'SHAP ATTRIBUTION & GUARDRAILS',
      specs: [
        { label: 'BACKEND', value: 'FastAPI · Python 3.10' },
        { label: 'MODELING', value: 'XGBoost · scikit-learn · SHAP' },
        { label: 'STORAGE', value: 'PostgreSQL JSONB Audit' },
      ],
    },
  },
  {
    id: 'smartattend-ai',
    slug: 'smartattend-ai',
    number: '02',
    title: 'SmartAttend AI',
    subtitle: '512-D Facial Recognition & Vector Similarity Attendance System',
    category: 'COMPUTER VISION',
    year: '2026',
    summary:
      'An AI-based attendance monitoring platform combining real-time face detection, 512-dimensional face embeddings, and FAISS vector similarity search across student, teacher, and administrator portals.',
    technologies: [
      'Python',
      'YOLOv8',
      'SCRFD',
      'InsightFace',
      'FAISS',
      'React',
      'Flask',
      'Firebase Firestore',
    ],
    visualKind: 'smartattend',
    repoUrl: 'https://github.com/AbhishekRBiradar/SmartAttend-Ai',
    repoName: 'AbhishekRBiradar/SmartAttend-Ai',
    overview:
      'SmartAttend AI automates classroom attendance through live facial identification while integrating role-based portals for students, faculty, and administrators. Instead of fragile manual roll calls, it captures live frames, filters face quality, computes 512-D embeddings via InsightFace/SCRFD, and runs fast similarity matching with FAISS.',
    problemStatement:
      'Manual attendance tracking consumes instructional time, scales poorly across large departments, and suffers from proxy entries and fragmented record-keeping across timetables, courses, and results.',
    proposedSolution:
      'Pair a dedicated Python computer vision service (Flask, OpenCV, InsightFace/SCRFD, ONNX Runtime, and FAISS) with a React + TypeScript web interface and Firebase Authentication/Firestore rules for unified enrollment, live recognition sessions, unknown-person flagging, and offline sync.',
    architectureSummary:
      'The React + TypeScript client captures live session frames and authenticates roles via Firebase, forwarding face payloads to a Flask AI inference service (`python_backend/app.py`) executing detection, quality/liveness checks, 512-D embedding extraction, and FAISS cosine/L2 index lookup.',
    architectureLayers: [
      {
        step: '01',
        title: 'Capture & Role-Gated Portal',
        detail:
          'React + TypeScript portals for Admin, Teacher, and Student workflows backed by Firebase Auth and Firestore security rules.',
      },
      {
        step: '02',
        title: 'Face Detection & Quality Gate',
        detail:
          'OpenCV and SCRFD / detection stages localize faces in live camera frames and filter blur, alignment, and liveness checks.',
      },
      {
        step: '03',
        title: '512-D Embedding Extraction',
        detail:
          'InsightFace running over ONNX Runtime projects aligned faces into normalized 512-dimensional identity vectors.',
      },
      {
        step: '04',
        title: 'FAISS Vector Matching & Sync',
        detail:
          'FAISS performs fast nearest-neighbor lookup against enrolled students, logging matched attendance or flagging unknown faces.',
      },
    ],
    implementationDetails: [
      'Built dedicated recognition modules (`engine`, `quality`, `embedding`, `matcher`, `liveness`) under the Flask AI backend.',
      'Implemented multi-role navigation and access matrices across Student, Teacher, and Admin portals in React + TypeScript + Vite.',
      'Configured Cloud Firestore collections and security rules (`firestore.rules`) alongside offline synchronization support.',
      'Integrated unknown-person logging so unrecognized faces during live sessions are preserved for administrative review.',
    ],
    challengesAndLearnings: [
      'Adding explicit image quality and alignment filtering before embedding extraction significantly reduced false rejections under uneven classroom lighting.',
      'Decoupling the heavy Python ONNX/FAISS inference server from the lightweight Vite/Express frontend kept UI state responsive during camera capture.',
      'Handling unknown-person thresholds carefully taught the importance of calibrating similarity cutoffs rather than assuming closed-set classification.',
    ],
    visualNotes: {
      primaryLabel: '512-D EMBEDDING PIPELINE',
      secondaryLabel: 'FAISS SIMILARITY & PORTALS',
      specs: [
        { label: 'VISION', value: 'SCRFD · InsightFace · OpenCV' },
        { label: 'VECTOR INDEX', value: 'FAISS 512-D Matching' },
        { label: 'STACK', value: 'Flask · React · TypeScript · Firebase' },
      ],
    },
  },
  {
    id: 'sunzara',
    slug: 'sunzara',
    number: '03',
    title: 'SunZara',
    subtitle: 'Offline-First Android Music Library & Native Audio Player',
    category: 'MOBILE APPLICATION',
    year: '2026',
    summary:
      'An offline-first personal music library and player built for distraction-free Android listening, pairing local MediaStore scanning, Drift SQLite persistence, and native Kotlin audio/voice channels.',
    technologies: ['Flutter', 'Dart', 'Android', 'Kotlin', 'Riverpod', 'Drift SQLite', 'just_audio'],
    visualKind: 'sunzara',
    repoUrl: 'https://github.com/AbhishekRBiradar/SunZara',
    repoName: 'AbhishekRBiradar/SunZara',
    logoUrl: 'https://raw.githubusercontent.com/AbhishekRBiradar/SunZara/main/assets/images/app_logo.png',
    overview:
      'SunZara (सुन ज़रा) is a personal Android music player centered around uninterrupted local device playback and clean gesture-driven interaction. Built with Flutter and native Kotlin platform channels, it discovers on-device audio through Android MediaStore, persists playlists and liked tracks in Drift SQLite, and exposes hardware equalizer and voice-search capabilities without requiring external API keys.',
    problemStatement:
      'Many modern mobile music apps treat local device audio as an afterthought—cluttering playback with ads, cloud lock-in, inconsistent background notification controls, and sluggish library scanning.',
    proposedSolution:
      'Architect an offline-first Flutter + Riverpod client backed by Drift SQLite and native Kotlin Android bridges (`MediaStoreHelper.kt`, `AudioEffectsHelper.kt`, and headless `SpeechRecognizer`) for fast local library indexing, hardware EQ, `.lrc` synced lyrics, and persistent `audio_service` lock-screen playback.',
    architectureSummary:
      'Flutter UI state managed with Riverpod (`go_router` navigation) communicates with Drift SQLite for playlists/favorites, `just_audio` + `audio_service` for background audio sessions, and custom Kotlin `MethodChannel`/`EventChannel` handlers for Android MediaStore artwork, 5-band AudioEffect EQ, and real-time voice telemetry.',
    architectureLayers: [
      {
        step: '01',
        title: 'Native MediaStore Discovery',
        detail:
          'Kotlin `MediaStoreHelper.kt` scans local Android audio files and resolves embedded album artwork cleanly.',
      },
      {
        step: '02',
        title: 'Drift SQLite & Queue Engine',
        detail:
          'Persists library metadata, Liked Songs, playlists, and Fisher-Yates shuffle cycles (`ShuffleEngine`) locally.',
      },
      {
        step: '03',
        title: 'Background Audio & EQ Bridge',
        detail:
          '`just_audio`, `audio_service`, and `AudioEffectsHelper.kt` attach 5-band hardware EQ, bass boost, and lock-screen media controls.',
      },
      {
        step: '04',
        title: 'Voice Sheet & Range Proxy',
        detail:
          'Headless Android `SpeechRecognizer` EventChannel powers reactive waveform voice search alongside bounded 512 KB stream buffering.',
      },
    ],
    implementationDetails: [
      'Engineered native Android Kotlin channels for hardware `AudioEffect` equalizer bands and bass boost bound to `audioSessionId`.',
      'Built `LocalStreamProxy` using bounded 512 KB range requests and retry handling to eliminate mid-track playback stalls.',
      'Implemented gesture-driven `NowPlayingScreen` interactions, timestamped `.lrc` lyric parsing (`LyricsParser`), and sleep timers.',
      'Maintained lockstep versioning between `pubspec.yaml` (`1.1.0+2`) and Android package info with unit and widget tests.',
    ],
    challengesAndLearnings: [
      'Integrating `audio_session` and `becomingNoisy` focus interrupts cleanly is essential for predictable Bluetooth/headphone behavior.',
      'Replacing external voice search popups with an in-app Android `EventChannel` stream delivered lower-latency RMS audio feedback.',
      'Keeping local SQLite state synchronized with one-tap MiniPlayer actions eliminated race conditions across queue edits.',
    ],
    visualNotes: {
      primaryLabel: 'PLAYBACK & AUDIO PIPELINE',
      secondaryLabel: 'DRIFT SQLITE · NATIVE CHANNELS',
      specs: [
        { label: 'FRAMEWORK', value: 'Flutter · Dart · Riverpod' },
        { label: 'NATIVE', value: 'Android Kotlin Channels' },
        { label: 'PERSISTENCE', value: 'Drift SQLite · Local Storage' },
      ],
    },
  },
  {
    id: 'swarmmesh',
    slug: 'swarmmesh',
    number: '04',
    title: 'SwarmMesh',
    subtitle: 'Offline Local-Network Distributed Work Platform for Android',
    category: 'DISTRIBUTED SYSTEMS',
    year: '2026',
    summary:
      'An offline, local-first distributed work platform where one Leader Android device discovers nearby Workers over Wi-Fi or hotspot networks and coordinates partitionable compute and validation workloads without a cloud backend.',
    technologies: [
      'Flutter',
      'Dart',
      'Android NSD / mDNS',
      'WebSockets',
      'Google ML Kit',
      'PDF Export',
      'Device Telemetry',
    ],
    visualKind: 'swarmmesh',
    repoUrl: 'https://github.com/AbhishekRBiradar/SwarmMesh',
    repoName: 'AbhishekRBiradar/SwarmMesh',
    overview:
      'SwarmMesh explores practical edge collaboration across nearby Android devices without internet access or cloud servers. One phone assumes the Leader role, advertises and discovers peer Workers via Android NSD/mDNS (`_swarmmesh._tcp`), approves connections, and distributes independent compute or barcode-inventory tasks over a local WebSocket protocol with automatic failure recovery.',
    problemStatement:
      'Distributed task processing typically assumes always-on cloud infrastructure and high-bandwidth connectivity. In offline, field, or local-hotspot environments, nearby mobile devices sit idle despite carrying multi-core compute and camera/ML capabilities.',
    proposedSolution:
      'Build a self-contained Flutter Android mesh runtime featuring Leader/Worker role-locked workspaces, mDNS peer discovery (`nsd`), local WebSocket task dispatch with `SMI1` binary image framing, telemetry-aware scheduling, local Leader fallback on worker failure, and multi-format report export.',
    architectureSummary:
      'Implemented entirely in Flutter/Dart (`pubspec.yaml` v1.2.5+9) using `nsd` for `_swarmmesh._tcp` local service discovery, local WebSockets for binary (`SMI1`) and JSON task frames, `battery_plus` & `device_info_plus` for telemetry, `google_mlkit_barcode_scanning` for inventory image workloads, and `pdf` for structured run reports.',
    architectureLayers: [
      {
        step: '01',
        title: 'NSD / mDNS Peer Discovery',
        detail:
          'Devices advertise and discover `_swarmmesh._tcp` on local Wi-Fi or mobile hotspots via Android `nsd`, with manual IP fallback.',
      },
      {
        step: '02',
        title: 'Approved Handshake & Role Lock',
        detail:
          'Leader approves incoming Workers and negotiates `image-binary-v1` capabilities while locking session roles cleanly.',
      },
      {
        step: '03',
        title: 'WebSocket Dispatch & Binary Frames',
        detail:
          'Distributes mathematical workloads (Monte Carlo π, linear regression, prime factorization) and batched `SMI1` image frames.',
      },
      {
        step: '04',
        title: 'Recovery, Telemetry & Export',
        detail:
          'Tracks per-device RTT/processing time, falls back locally on failed workers, and exports JSON, CSV, text, and PDF reports.',
      },
    ],
    implementationDetails: [
      'Designed custom `SMI1` binary WebSocket framing (4-byte big-endian header length + UTF-8 JSON metadata + raw image bytes) to eliminate base64 transfer overhead.',
      'Implemented bounded retry and exclusion policies so failing Workers are bypassed and unfinished units fall back to the Leader cleanly.',
      'Built dedicated Command, Workloads, and Network views plus logical live-peer topology visualization and persisted diagnostics.',
      'Verified core mesh logic and diagnostics with 67 automated unit/widget tests (`flutter test`) and clean static analysis.',
    ],
    challengesAndLearnings: [
      'Full-resolution image transport over local Wi-Fi can outweigh parallel decode gains—making phase-level network vs. compute diagnostics essential.',
      'Android hotspot AP isolation and vendor battery-management quirks occasionally block mDNS multicast, making manual IP connection paths vital.',
      'Measuring true RTT and per-item completion attribution prevented misleading speedup assumptions on heterogeneous Android hardware.',
    ],
    visualNotes: {
      primaryLabel: 'LOCAL MESH TOPOLOGY (_swarmmesh._tcp)',
      secondaryLabel: 'WEBSOCKET & BINARY SMI1 TRANSPORT',
      specs: [
        { label: 'RUNTIME', value: 'Flutter · Dart · Android' },
        { label: 'DISCOVERY / IO', value: 'NSD (mDNS) · Local WebSockets' },
        { label: 'ADAPTERS', value: 'ML Kit Barcode · Math · PDF' },
      ],
    },
  },
  {
    id: 'logicommerce-ai',
    slug: 'logicommerce-ai',
    number: '05',
    title: 'Logicommerce AI',
    subtitle: 'Warehouse-to-Warehouse Consolidation, Routing & Fleet Optimization',
    category: 'LOGISTICS OPTIMIZATION',
    year: '2026',
    summary:
      'A logistics optimization platform combining shipment consolidation, vehicle capacity matching, warehouse route planning, fuel-cost modeling, and deadline-aware dispatch decisions.',
    technologies: [
      'Python',
      'Pandas',
      'OpenPyXL',
      'Optimization',
      'Google OR-Tools',
      'XGBoost',
      'Scikit-learn',
      'Streamlit',
    ],
    visualKind: 'logicommerce',
    repoUrl: 'https://github.com/AbhishekRBiradar/Logicommerce-AI',
    repoName: 'AbhishekRBiradar/Logicommerce-AI',
    architectureImageUrl:
      'https://raw.githubusercontent.com/AbhishekRBiradar/Logicommerce-AI/main/docs/architecture.png',
    architectureImageAlt: 'Logicommerce AI system architecture diagram from repository',
    overview:
      'Logicommerce AI models real-world warehouse-to-warehouse dispatch planning where weight limits, cubic volume constraints, fuel efficiency, warehouse network distances, and delivery deadlines interact simultaneously. Rather than dispatching under-utilized large trucks for isolated transfers, the engine evaluates consolidation opportunities and matches optimal vehicles with explainable rationales.',
    problemStatement:
      'Warehouse networks frequently incur wasted fuel and low fleet utilization due to oversized vehicle assignments, unmerged compatible transfers along identical lanes, and reactive dispatching that risks missing shipment deadlines.',
    proposedSolution:
      'Build a modular Python optimization pipeline combining Pandas data preprocessing, Google OR-Tools constraint/route optimization, XGBoost/scikit-learn demand modeling, deadline status classification (`ON_TIME`, `AT_RISK`, `MISSED_DEADLINE`), and an interactive Streamlit planning dashboard.',
    architectureSummary:
      'Tabular shipment and fleet datasets pass through demand prediction (`demand_predictor.py`), compatibility & deadline grouping (`deadline_aware_consolidation.py`), vehicle allocation (`smart_allocation_engine.py`), and network routing (`route_optimizer.py`), producing validated dispatch plans in Streamlit.',
    architectureLayers: [
      {
        step: '01',
        title: 'Shipment & Fleet Data Ingestion',
        detail:
          'Pandas pipelines ingest warehouse distance graphs, vehicle weight/volume capacities, fuel efficiency, and transfer deadlines.',
      },
      {
        step: '02',
        title: 'Deadline-Aware Consolidation',
        detail:
          'Groups compatible shipments sharing lanes while keeping urgent transfers isolated whenever consolidation threatens SLA deadlines.',
      },
      {
        step: '03',
        title: 'Vehicle Selection & OR-Tools Routing',
        detail:
          'Matches combined weight and cubic volume against fleet specs (`route_optimizer.py`, `vehicle_scheduler.py`) to curb empty capacity.',
      },
      {
        step: '04',
        title: 'Fuel Modeling & Explainable Plan',
        detail:
          'Estimates fuel consumption (`Distance / Fuel Efficiency`), validates constraints, and renders actionable dispatch decisions in Streamlit.',
      },
    ],
    implementationDetails: [
      'Authored 20 modular Python engine files (`logistics_optimizer.py`, `shipment_consolidation_engine.py`, `smart_transfer_optimizer.py`, etc.).',
      'Modeled dual-constraint utilization across both payload weight (kg) and cargo volume (m³) with deadline safety checks.',
      'Integrated demand forecasting models (`train_demand_model.py`, `joblib`) alongside deterministic constraint optimization (`ortools`).',
      'Exposed end-to-end dispatch plans, consolidation triggers (e.g., CONSOLIDATE vs. isolated dispatch), and route breakdowns in Streamlit.',
    ],
    challengesAndLearnings: [
      'Pure cost-minimization algorithms often delay urgent transfers; encoding explicit `AT_RISK` deadline penalties preserved SLA reliability.',
      'Volume capacity frequently binds before weight capacity on e-commerce parcels—making 2D weight-and-volume checking mandatory.',
      'Drawing directly from physical delivery operations made explainable dispatch reasons (`Route`, `Vehicle`, `Transfers`) central to the UI.',
    ],
    visualNotes: {
      primaryLabel: 'WAREHOUSE CONSOLIDATION GRAPH',
      secondaryLabel: 'FLEET UTILIZATION & FUEL SOLVER',
      specs: [
        { label: 'SOLVER', value: 'Google OR-Tools · Python' },
        { label: 'ANALYTICS', value: 'Pandas · NumPy · XGBoost' },
        { label: 'INTERFACE', value: 'Streamlit Dispatch Planner' },
      ],
    },
  },
];

export function getProjectBySlug(slug: string): ProjectCaseStudy | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}
