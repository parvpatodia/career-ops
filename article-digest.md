# Article & Proof Point Digest — Parv Patodia

<!-- Detailed proof points referenced by the evaluation system.
     Add project write-ups, published articles, case studies here. -->

---

## Laksh.ai — AI Biomechanics Analysis Platform

**Status:** Active (Dec 2025 – Present)
**GitHub:** https://github.com/parvpatodia/Laksh_AI
**Domain:** Computer vision, biomechanics, sports AI, LLM applications

### What it does
A computer vision platform that analyzes basketball jump-shot mechanics using markerless pose estimation. It extracts an 8-dimensional kinematic fingerprint from each shot and compares it against NBA player profiles stored in a ChromaDB vector database. LLM-generated coaching feedback is produced from retrieved motion patterns.

### Technical depth
- **Pose pipeline:** MediaPipe for real-time keypoints + RTMPose for high-accuracy joint localization, unified into a canonical 12-joint kinematic schema
- **Ball tracking:** YOLOv8 for ball detection frame-by-frame
- **Kinematic representation:** 8D fingerprint capturing joint angles, release point, arc angle, elbow alignment, wrist snap velocity, hip rotation, knee drive, and weight transfer
- **Vector search:** ChromaDB stores embeddings of NBA player shot profiles; query by kinematic fingerprint returns most similar professional mechanics
- **LLM feedback:** Retrieved context (what top-k similar pros do differently) fed to LLM for interpretable coaching text
- **Injury risk:** Computed knee valgus angle, landing mechanics, and upper-extremity load from pose trajectories

### Proof points for evaluation
- End-to-end CV pipeline: detection → pose → embedding → retrieval → generation
- Shows ability to design multi-modal systems with real biomechanics grounding
- ChromaDB integration demonstrates vector DB and RAG-adjacent experience
- LLM coaching loop shows practical LLM application, not just model training

---

## Vision Transformer for Urban Change Detection

**Status:** Active (Jan 2025 – Present)
**GitHub:** https://github.com/parvpatodia/vit-from-scratch
**Domain:** Computer vision, remote sensing, transformers, segmentation

### What it does
A Vision Transformer implemented from scratch in PyTorch for bi-temporal urban change detection using Sentinel-2 satellite imagery. Takes two time-separated images of the same geographic area and produces a pixel-level change map indicating urban growth or structural changes.

### Technical depth
- **Architecture:** ViT implemented without pretrained modules — custom patch embedding, positional encoding, multi-head self-attention, transformer encoder stack
- **Siamese structure:** Dual-encoder architecture processes the two temporal images independently before comparison
- **Segmentation decoder:** Upsamples transformer features to pixel-level change predictions
- **Evaluation:** IoU, F1, Dice, precision, recall metrics; benchmarked against CNN baselines
- **Data:** Sentinel-2 multispectral satellite imagery (freely available via ESA Copernicus program)

### Proof points for evaluation
- From-scratch transformer implementation demonstrates deep architectural understanding (not just fine-tuning)
- Remote sensing domain shows cross-domain AI application experience
- Siamese encoder design shows awareness of temporal/contrastive learning patterns
- Relevant for roles touching geospatial AI, satellite imaging, or research-oriented positions

---

## TaskRoute — LLM Provider Optimization Engine

**Status:** Completed (Jan 2025 – Feb 2025)
**GitHub:** (private repository)
**Domain:** Multi-agent systems, LLM infrastructure, cost optimization, API design

### What it does
A decision service that dynamically recommends the optimal LLM provider (e.g., OpenAI, Anthropic, Mistral, Groq) for a given task, given budget constraints and optimization objectives. Simulates a multi-agent marketplace where autonomous agents select providers under budget limits and market shocks.

### Technical depth
- **Scoring engine:** Combines inference pricing, switching overhead, latency penalties, and provider reliability into a single normalized score
- **Multi-agent simulation:** Autonomous agents operate under budget limits and interact with a provider market that can experience shocks (rate limits, outages, price changes)
- **FastAPI service:** Decision API returns provider recommendation with cost/latency breakdown
- **Optimization objectives:** Can optimize for cost, latency, reliability, or a weighted combination

### Proof points for evaluation
- Directly relevant to LLMOps, AI infrastructure, and platform engineering roles
- Multi-agent design pattern experience
- Shows awareness of real operational concerns (cost, reliability, switching costs) — not just accuracy
- FastAPI production API experience

---

## Venti Technologies — Autonomous Vehicle Testing

**Status:** Completed (Jun 2023 – Aug 2023)
**Context:** Internship at Singapore-based autonomous logistics startup

### What it was
Venti Technologies operates the world's first autonomous prime mover (large truck) in a live commercial port environment (Singapore's Tuas Port). As AV test engineer, Parv validated the perception and navigation systems under real operational conditions.

### Key work
- Designed validation scenarios for lane change, path recognition, and obstacle detection
- Used RViz for 3D visualization of LiDAR point clouds during test runs
- Analyzed edge case sensor data to improve robustness of perception and localization modules
- Reduced testing cycle time by 15% through Git + Jira workflow improvements

### Proof points for evaluation
- Real-world AV validation experience (not simulation-only)
- LiDAR and sensor data analysis background
- Production environment testing — consequences of failure were real
- Directly relevant to robotics, AV, perception, and autonomous systems roles

---

## MediTrack — AI Hospital Equipment Tracking

**Status:** Completed (2025)
**GitHub:** https://github.com/parvpatodia/MediTrack
**Domain:** Computer vision, visual AI, healthcare, full-stack
**Built at:** Memories.ai Hackathon

### What it does
Tracks medical equipment across a hospital using AI visual memory. Uses the Memories.ai Large Visual Memory Model (LVMM) to identify devices (wheelchairs, IV pumps, defibrillators, etc.) across surveillance camera feeds, logging location, usage patterns, and availability with timestamped audit trails.

### Technical depth
- **Memories.ai LVMM:** Visual memory model that remembers objects across camera views and time — not just detection, but persistent tracking without continuous re-identification
- **FastAPI backend:** REST endpoints for device queries, availability checks, audit log retrieval
- **React 18 + Supabase:** Real-time dashboard + PostgreSQL-backed audit trail storage
- **Business case:** $2M/year projected savings for 500-bed hospital from reduced equipment search time and loss

### Proof points for evaluation
- Healthcare AI application shows domain versatility
- Production-ready stack (FastAPI + React + Supabase + Docker)
- Visual memory/persistent tracking is differentiated from basic object detection
- Hackathon project shows ability to build fast under constraints

---

## CRPO — Cross-Domain Prompt Optimization

**Status:** Completed (2025)
**GitHub:** https://github.com/parvpatodia/CRPO-Cross-Domain-Optimization
**Domain:** LLM research, prompt engineering, evaluation, multi-domain optimization

### What it does
A Contrastive Reasoning Prompt Optimization framework that creates prompts effective across multiple reasoning domains simultaneously. Uses contrastive learning principles to optimize prompt quality across different task types rather than domain-specific tuning.

### Technical depth
- **Framework:** Contrastive optimization to maximize prompt performance across domains, not just one
- **Models:** Groq API with Llama 3.1 as the backbone LLM
- **Evaluation benchmarks:** GSM8K (math reasoning), BBH (language understanding), LIAR (fact verification), HumanEval (code generation)
- **Baselines compared:** Zero-shot, few-shot, and single-domain optimized prompts

### Proof points for evaluation
- Shows LLM/prompt engineering research depth (not just application)
- Multi-domain evaluation methodology shows rigorous benchmarking approach
- Relevant for AI research engineer, LLMOps, and applied scientist roles
- Groq + Llama 3.1 experience shows breadth across model providers

---

## United Overseas Bank — Site Reliability Engineering

**Status:** Completed (Jul 2024 – Jun 2025)
**Context:** Full-time role after NTU graduation, before MS program

### Key work
- Production monitoring of banking infrastructure using GENEOS (enterprise monitoring platform)
- Improved incident visibility by 30% through monitoring enhancements
- Scalability checks across AWS EC2/S3 and VMware under peak load conditions

### Proof points for evaluation
- Production systems thinking: latency, availability, incident response
- AWS (EC2, S3, CloudWatch) hands-on experience
- Cross-functional collaboration with DevOps teams
- Relevant for platform, infrastructure-adjacent, or MLOps roles that need SRE mindset

---

## NTU Final Year Project — Automated Mobile Robot Next Generation E-Drivetrain

**Status:** Completed (2024)
**Institution:** Nanyang Technological University, School of Mechanical and Aerospace Engineering
**Author:** Parv Patodia

### What it is
Designed and developed a next-generation electric drivetrain for an automated mobile robot. The project bridges mechanical engineering and intelligent systems — covering drivetrain architecture, motor selection, power electronics, and motion control algorithms for autonomous navigation in structured environments.

### Relevance
- Foundational robotics and mechanical systems work underpinning later AV/perception experience
- Cross-disciplinary: mechanical design + embedded control + autonomous navigation
- Relevant for robotics, autonomous systems, and mechatronics roles
