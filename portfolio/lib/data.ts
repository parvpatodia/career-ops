export const profile = {
  name: "Parv Patodia",
  email: "patodia.pa@northeastern.edu",
  phone: "408-401-9856",
  location: "San Jose, CA",
  tagline: "MS AI @ Northeastern · Computer Vision · Multi-Agent LLMs · Robotics",
  linkedin: "https://www.linkedin.com/in/parvpatodia-ai-silicon-valley/",
  github: "https://github.com/parvpatodia",
};

export const about = `Mechanical engineering gave me a systems-first lens: how components interact, where failures originate, how to design for edge cases. At Venti Technologies, applying that thinking to autonomous vehicle perception showed me that robotics and AI share the same fundamental challenge: making machines reason reliably about an uncertain physical world. That thread runs through everything I build now. At Northeastern's MS AI program, I focus on the hard problems: computer vision pipelines that extract real biomechanical signal from video, transformers trained from scratch on satellite imagery, and multi-agent systems that route decisions to the right model under real constraints.`;

export type ProjectDomain = "Computer Vision" | "LLMs & Agents" | "Robotics" | "Full-Stack";

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  domains: ProjectDomain[];
  stack: string[];
  metrics?: { label: string; value: string }[];
  github?: string;
  githubPrivate?: boolean;
  status?: string;
  badge?: string;
}

export const projects: Project[] = [
  {
    id: "laksh-ai",
    title: "Laksh.ai",
    subtitle: "Biomechanics Analysis Platform",
    description:
      "Computer vision pipeline that turns basketball jump-shot video into structured scout reports. MediaPipe extracts 3D joint trajectories frame-by-frame, eight kinematic metrics are computed (release velocity, shot arc, knee and elbow angles, kinetic synchronization, hip rotation, balance, fluidity), ChromaDB matches the movement profile against NBA player archetypes, and Gemini 2.5 Flash generates the final report. The system also flags injury-risk indicators including knee valgus, landing mechanics, and upper-extremity load.",
    domains: ["Computer Vision", "Full-Stack"],
    stack: [
      "Python 3.11",
      "FastAPI",
      "MediaPipe",
      "OpenCV",
      "ChromaDB",
      "Gemini 2.5 Flash",
      "Imagen 4",
      "React 18",
      "Tailwind CSS",
      "Docker",
    ],
    github: "https://github.com/parvpatodia/Laksh_AI",
    status: "Active",
    badge: "Active",
  },
  {
    id: "vit-change-detection",
    title: "Vision Transformer for Urban Change Detection",
    subtitle: "ViT from Scratch on Sentinel-2 Satellite Imagery",
    description:
      "Vision Transformer built from scratch (no pretrained weights) and applied to the LEVIR-CD dataset for bi-temporal urban growth detection using ESA Copernicus Sentinel-2 imagery. The architecture covers patch embedding, positional encoding, multi-head self-attention, and transformer encoder blocks arranged in a Siamese dual-encoder for comparing image pairs across time, feeding into a segmentation decoder.",
    domains: ["Computer Vision"],
    stack: ["PyTorch", "Python", "Sentinel-2 / ESA Copernicus", "LEVIR-CD"],
    metrics: [
      { label: "Siamese U-Net F1", value: "0.8843" },
      { label: "Siamese U-Net IoU", value: "0.7927" },
      { label: "Siamese Swin Transformer F1", value: "0.8613" },
      { label: "Siamese ViT F1", value: "0.8236" },
      { label: "Siamese ViT IoU", value: "0.7001" },
    ],
    github: "https://github.com/parvpatodia/vit-from-scratch",
    status: "Active",
    badge: "Active",
  },
  {
    id: "meditrack",
    title: "MediTrack",
    subtitle: "AI Hospital Equipment Tracking",
    description:
      "Hospital equipment tracking system built at the Memories.ai Hackathon. Uses Memories.ai Large Visual Memory Model (LVMM) to track medical device location, usage patterns, and availability across surveillance footage. Generates audit trails with timestamps. A 500-bed hospital deployment projects $2M per year in savings from reduced equipment search time and loss.",
    domains: ["LLMs & Agents", "Full-Stack"],
    stack: ["Python 3.11", "FastAPI", "React 18", "Supabase", "Memories.ai LVMM"],
    metrics: [{ label: "Projected annual savings (500-bed)", value: "$2M" }],
    github: "https://github.com/parvpatodia/MediTrack",
    badge: "Hackathon",
  },
  {
    id: "crpo",
    title: "CRPO",
    subtitle: "Cross-Domain Prompt Optimization",
    description:
      "Contrastive Reasoning Prompt Optimization system that produces prompts effective across multiple reasoning domains simultaneously. Evaluated on GSM8K (math reasoning), BBH (language understanding), LIAR (fact verification), and HumanEval (code generation). Benchmarked against zero-shot, few-shot, and single-domain baselines.",
    domains: ["LLMs & Agents"],
    stack: ["Python", "Groq API", "Llama 3.1"],
    github: "https://github.com/parvpatodia/CRPO-Cross-Domain-Optimization",
  },
  {
    id: "taskroute",
    title: "TaskRoute",
    subtitle: "LLM Provider Optimization Engine",
    description:
      "Decision service that routes tasks to the optimal LLM provider (OpenAI, Anthropic, Mistral, Groq) based on cost constraints, latency targets, and reliability signals. A scoring engine combines inference pricing, switching overhead, and provider reliability. The system simulates a multi-agent marketplace where agents select providers under budget constraints and market shocks.",
    domains: ["LLMs & Agents"],
    stack: ["Python", "FastAPI", "Multi-Agent Systems"],
    githubPrivate: true,
  },
];

export interface Experience {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  current: boolean;
  bullets: string[];
}

export const experience: Experience[] = [
  {
    id: "neu-ta",
    role: "Graduate Teaching Assistant, Foundations of AI",
    company: "Northeastern University",
    location: "San Jose, CA",
    period: "Jan 2026 – Present",
    current: true,
    bullets: [
      "Holds weekly office hours for 30+ graduate students covering search algorithms, probabilistic reasoning, and model evaluation.",
      "Grades assignments and provides structured feedback on algorithm implementation and experimental analysis.",
      "Designs problem sets covering state space search, Bayesian inference, and ML fundamentals.",
      "Mentors project teams through dataset selection, model design, and experimental methodology.",
    ],
  },
  {
    id: "uob",
    role: "Senior Officer, Site Reliability Engineer",
    company: "United Overseas Bank",
    location: "Singapore",
    period: "Jul 2024 – Jun 2025",
    current: false,
    bullets: [
      "Monitored production banking infrastructure using GENEOS; improved incident visibility by 30%.",
      "Ran scalability checks across AWS (EC2, S3, CloudWatch) and VMware under peak loads.",
      "Collaborated cross-functionally with DevOps teams on reliability improvements.",
    ],
  },
  {
    id: "venti",
    role: "Autonomous Vehicle Test Engineer",
    company: "Venti Technologies",
    location: "Singapore",
    period: "Jun 2023 – Aug 2023",
    current: false,
    bullets: [
      "Tested perception and navigation systems on the world's first autonomous prime mover in a live commercial port (Tuas Port, Singapore).",
      "Designed validation scenarios for lane change, path recognition, and obstacle detection using RViz simulation and LiDAR sensor data.",
      "Analyzed edge-case sensor data to improve robustness of perception and localization modules.",
      "Reduced testing cycle time by 15% through Git and Jira workflow improvements.",
    ],
  },
];

export const education = [
  {
    school: "Northeastern University",
    location: "San Jose, CA",
    degree: "Master of Science in Artificial Intelligence",
    period: "Sep 2025 – May 2027",
    current: true,
  },
  {
    school: "Nanyang Technological University",
    location: "Singapore",
    degree: "Bachelor of Engineering in Mechanical Engineering, Minor in Computing & Data Analysis",
    period: "Aug 2020 – May 2024",
    current: false,
  },
];

export const skills = [
  {
    domain: "Computer Vision",
    items: ["PyTorch", "MediaPipe", "OpenCV", "YOLOv8", "Transformers", "ChromaDB"],
  },
  {
    domain: "Multi-Agent / LLM",
    items: ["Gemini API", "Groq", "Llama", "FastAPI", "ChromaDB", "RAG", "Prompt Engineering"],
  },
  {
    domain: "Robotics / Systems",
    items: ["ROS", "LiDAR", "RViz", "C++", "MATLAB", "AWS", "Docker"],
  },
  {
    domain: "Full-Stack",
    items: ["React", "Next.js", "Tailwind CSS", "Supabase", "Node.js", "HTML/CSS"],
  },
];
