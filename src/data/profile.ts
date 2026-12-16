// All site content lives here — edit this file to update the portfolio.

export const profile = {
  name: "Abhishek Tripathi",
  firstName: "Abhishek",
  role: "SOC Operations · Security Automation · AI Engineering",
  tagline: "",
  intro:
    "MSc Informatics student at the University of Delhi with hands-on experience building AI-powered applications using Python, FastAPI, React, RAG, and local LLMs, alongside SOC triage and data analysis apps.",
  location: "Delhi, India",
  email: "abhishektripathi1xd@gmail.com",
  github: "https://github.com/muskabhishek",
  githubHandle: "muskabhishek",
  linkedin: "https://www.linkedin.com/in/abhishek-tripathi-5a8144225",
  resume: "/Abhishek_Resume.pdf",
  openTo: "Open to SOC, Security & AI internships",
};

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "journey", label: "Journey" },
  { id: "contact", label: "Contact" },
] as const;

export const about = {
  heading: "SOC operations, security automation, and practical AI",
  paragraphs: [
    "I'm a first-year MSc Informatics student at the Institute of Informatics and Communication (IIC), University of Delhi South Campus, with a BSc (Hons.) in Electronics Science from Acharya Narendra Dev College.",
    "My work spans SOC operations, security automation, and practical AI engineering — building SOC triage platforms, RAG assistants with FastAPI and React, and explainable data analysis apps.",
  ],
};

// Real numbers taken from project results — no inflated claims.
export const stats = [
  { value: 19, suffix: "", label: "Detection rules mapped to MITRE ATT&CK", icon: "shield" },
  { value: 86839, suffix: "", label: "Real SSH log lines analysed", icon: "logs" },
  { value: 92.9, suffix: "%", decimals: 1, label: "Top-3 retrieval accuracy (RAG)", icon: "target" },
  { value: 25, suffix: "", label: "Automated tests in CI", icon: "check" },
] as const;

export type SkillGroup = {
  title: string;
  icon: "shield" | "code" | "network" | "bot" | "brain" | "layers" | "wrench";
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Cybersecurity",
    icon: "shield",
    items: [
      "SOC Operations",
      "Security Monitoring",
      "Log Analysis",
      "Threat Detection & Hunting",
      "OSINT",
      "Ethical Hacking",
      "MITRE ATT&CK",
      "EDR",
      "SIEM Concepts",
      "Brute-Force Detection",
    ],
  },
  {
    title: "AI / ML",
    icon: "brain",
    items: [
      "Machine Learning",
      "Generative AI",
      "LLMs",
      "RAG",
      "Hybrid Search (BM25 + Embeddings)",
      "BGE-M3",
      "ChromaDB",
      "LangChain",
      "Ollama",
    ],
  },
  {
    title: "Development",
    icon: "layers",
    items: ["FastAPI", "REST APIs", "React", "Tailwind CSS", "Server-Sent Events (SSE)", "SQLite", "n8n"],
  },
  {
    title: "Data & Documents",
    icon: "code",
    items: [
      "Pandas",
      "NumPy",
      "SciPy",
      "scikit-learn",
      "PyMuPDF",
      "PDF Extraction",
      "OCR Workflows",
      "Data Evaluation",
    ],
  },
  {
    title: "Systems & Security Tools",
    icon: "network",
    items: [
      "Linux",
      "Windows",
      "Networking Fundamentals",
      "Nmap",
      "Kali Linux",
      "Wireshark",
      "Scapy",
      "Splunk SPL",
      "Sentinel KQL",
      "Python Security Automation",
    ],
  },
  {
    title: "Programming & Tools",
    icon: "wrench",
    items: [
      "Python",
      "SQL",
      "JavaScript",
      "TypeScript",
      "HTML",
      "CSS",
      "Git",
      "GitHub",
      "Jupyter Notebook",
      "VS Code",
      "Kaggle",
      "Cloudflare Tunnel",
      "Microsoft Excel",
      "Docker",
    ],
  },
];

// Logos shown in the hero "tools I work with" row (keys map to icons in TechIcon).
export const heroTools = [
  "python",
  "linux",
  "kali",
  "wireshark",
  "splunk",
  "fastapi",
  "react",
  "git",
] as const;

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  summary: string;
  images: { src: string; alt: string }[];
  highlights: string[];
  metrics: { value: string; label: string }[];
  tech: string[];
  repo?: string;
  demo?: string;
  badge?: string;
};

export const projects: Project[] = [
  {
    slug: "soc-ai-analyst",
    title: "AI-Powered SOC Analyst",
    subtitle: "Threat Detection & Triage Platform",
    summary:
      "A SOC L1 triage platform that ingests Linux SSH logs, Windows Security events and Wireshark captures, detects attacks with MITRE-mapped rules, and runs the full case workflow.",
    images: [
      { src: "/images/soc-alerts.png", alt: "SOC Analyst alert queue with risk scores and MITRE technique IDs" },
      { src: "/images/soc-overview.png", alt: "SOC Analyst overview dashboard with traffic, severity and MITRE charts" },
    ],
    highlights: [
      "Built a SOC L1 triage platform ingesting Linux SSH logs, Windows Security events and Wireshark packet captures, with 19 MITRE ATT&CK-mapped rules (brute force, password spraying, privilege escalation, encoded PowerShell, port scans, C2 beaconing, DNS tunnelling, remote shells).",
      "Validated on an internet-facing server's SSH log (86,839 lines, 236 alerts, none on internal IPs) and 13 public PCAPs (4 of 7 attack captures detected, 0 of 6 benign captures flagged); fixed a false positive and log-parsing gaps exposed by real traffic.",
      "Built case workflows with true/false-positive verdicts, audit trails, MTTA/MTTR and per-rule false-positive rate, cross-source attacker correlation, and 19 triage playbooks with a 5W worksheet that pre-fills evidence and drafts closing comments.",
      "Wrote detections in Splunk SPL and Microsoft Sentinel KQL, added Wireshark display filters to network alerts, local LLM incident-report drafting with invented-IP checks, and 25 automated tests in GitHub Actions.",
    ],
    metrics: [
      { value: "19", label: "MITRE rules" },
      { value: "86,839", label: "log lines tested" },
      { value: "0/6", label: "benign PCAPs flagged" },
    ],
    tech: [
      "Python",
      "Pandas",
      "Scapy",
      "Wireshark/PCAP",
      "MITRE ATT&CK",
      "Splunk SPL",
      "Sentinel KQL",
      "FastAPI",
      "Streamlit",
      "SQLite",
      "Ollama",
      "GitHub Actions",
    ],
    repo: "https://github.com/muskabhishek/soc-ai-analyst",
    badge: "Personal Project",
  },
  {
    slug: "eduastra",
    title: "EduAstra",
    subtitle: "Exam-Ready AI Study Assistant (RAG)",
    summary:
      "Hybrid-retrieval RAG over NCERT textbooks, previous-year papers and CBSE marking schemes that writes marks-scaled board answers with citations.",
    images: [
      { src: "/images/eduastra-1.jpeg", alt: "EduAstra chat answering a 5-mark maths question with sources" },
      { src: "/images/eduastra-2.jpeg", alt: "EduAstra step-by-step answer with KaTeX maths rendering" },
    ],
    highlights: [
      "Co-built a hybrid-retrieval RAG system (BGE-M3 dense + BM25) over NCERT textbooks, previous-year papers and CBSE marking schemes, generating board-exam answers scaled to 2, 5 and 10 marks.",
      "Achieved 92.9% top-3 retrieval accuracy on a 28-question test set, against 85.7% for dense-only and 82.1% for BM25-only retrieval.",
      "Implemented cloud-to-local LLM failover (Kaggle T4 GPU via Cloudflare Tunnel to local Qwen2.5-3B) with health checks and mid-stream recovery, avoiding API costs.",
      "Built a page-routing PDF extraction pipeline (prose, maths, scanned and handwritten pages with vision OCR), raising usable English page coverage from about 17% to 37.8%.",
      "Developed a React + FastAPI web app with streamed answers (SSE), KaTeX maths rendering, source citations and chat history.",
    ],
    metrics: [
      { value: "92.9%", label: "top-3 accuracy" },
      { value: "₹0", label: "API cost" },
      { value: "2/5/10", label: "mark formats" },
    ],
    tech: ["Python", "FastAPI", "React", "ChromaDB", "BGE-M3", "BM25", "Ollama", "Qwen2.5", "PyMuPDF", "Kaggle GPU"],
    badge: "Team Project · ANDC",
  },
  {
    slug: "tidyscope",
    title: "Tidyscope",
    subtitle: "Explainable Data Analysis App",
    summary:
      "Turns a CSV or Excel upload into reviewable data cleaning, ranked insights, baseline ML models, and plain-English Q&A with the pandas and SQL code behind every answer.",
    images: [],
    highlights: [
      "Built an app that turns a CSV/Excel upload into reviewable data cleaning, ranked insights, baseline ML models and plain-English Q&A with the pandas and SQL code behind each answer, using transparent rules instead of an LLM.",
      "Added leakage detection, duplicate-aware cross-validation, exports (PowerPoint, Jupyter, HTML/PDF) and 172 backend tests.",
    ],
    metrics: [
      { value: "172", label: "backend tests" },
      { value: "4", label: "export formats" },
      { value: "No LLM", label: "transparent rules" },
    ],
    tech: ["Python", "pandas", "scikit-learn", "SciPy", "FastAPI", "React", "TypeScript", "Docker", "GitHub Actions"],
    repo: "https://github.com/muskabhishek/tidyscope",
    demo: "https://tidyscope.onrender.com/#/",
    badge: "Personal Project",
  },
];

export const education = [
  {
    period: "2026 — Present",
    title: "MSc Informatics",
    place: "Institute of Informatics and Communication (IIC), University of Delhi South Campus",
    note: "First year",
    current: true,
  },
  {
    period: "2023 — 2026",
    title: "BSc (Hons.) Electronics Science",
    place: "Acharya Narendra Dev College, University of Delhi",
  },
  {
    period: "2019 — 2023",
    title: "Senior Secondary Education",
    place: "Maharishi Vidya Mandir Senior Secondary School",
  },
];

export const credentials = [
  { kind: "Certification", title: "Introduction to Generative AI", org: "Google Cloud Skills Boost" },
  {
    kind: "Coursework",
    title: "Machine Learning Specialization",
    org: "Andrew Ng (DeepLearning.AI) · Self-study, YouTube playlist",
  },
  { kind: "Membership", title: "Member, SPIE", org: "International Society for Optics and Photonics" },
  { kind: "Achievement", title: "Bronze Medal", org: "Olympiad" },
];
