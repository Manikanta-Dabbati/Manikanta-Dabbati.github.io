export const profile = {
  name: "MANIKANTA DABBATI",
  alias: "Mr. J3",
  title: "Full Stack Developer | AI Engineer | Problem Solver",
  tagline: "Building intelligent systems and futuristic digital experiences.",
  location: "Hyderabad, India",
  email: "manidabbati7@gmail.com",
  phone: "+91 7013419381",
  github: "https://github.com/Manikanta-Dabbati",
  linkedin: "https://www.linkedin.com/in/manikanta-dabbati",
  resume: "/ManikantaDabbati_Resume.pdf",
};

export const stats = [
  { label: "Projects Completed", value: 12, suffix: "+" },
  { label: "Technologies Learned", value: 20, suffix: "+" },
  { label: "Certifications", value: 6, suffix: "" },
  { label: "Coding Hours", value: 1500, suffix: "+" },
];

export const skills = [
  { name: "Java", level: 90, category: "Language" },
  { name: "Python", level: 88, category: "Language" },
  { name: "JavaScript / TypeScript", level: 85, category: "Language" },
  { name: "Spring Boot", level: 85, category: "Backend" },
  { name: "React / Next.js", level: 84, category: "Frontend" },
  { name: "FastAPI / Flask", level: 82, category: "Backend" },
  { name: "PostgreSQL / MySQL / MongoDB", level: 80, category: "Database" },
  { name: "Docker & GitHub Actions", level: 78, category: "DevOps" },
  { name: "Git / GitHub", level: 88, category: "Tools" },
];

export const projects = [
  {
    title: "MindQ",
    subtitle: "AI-Powered Learning & Quiz SaaS",
    description:
      "Full-stack study platform turning PDFs/DOCX into validated Groq AI MCQs with Practice/Timed/Exam modes, rotating JWT/OTP auth, OpenPDF exports, analytics, Razorpay webhooks, Docker, and CI.",
    tech: ["Java 21", "Spring Boot 4.1", "React 18", "TypeScript", "MySQL 8", "Groq AI"],
    github: "https://github.com/Manikanta-Dabbati/MindQ",
    demo: "#",
    accent: "from-violet-500/30 to-cyan-500/30",
  },
  {
    title: "Retail Shelf Monitoring",
    subtitle: "Computer Vision & Inventory Intelligence",
    description:
      "Fine-tuned YOLOv8n shelf-facing detector decoupled from authoritative physical stock ledgers with 2-scan stockout confirmation, video keyframe aggregation, React dashboard, and 83 automated tests.",
    tech: ["Python", "FastAPI", "YOLOv8", "OpenCV", "React 18", "SQLAlchemy"],
    github: "https://github.com/Manikanta-Dabbati/AI-based-retail-shelf-monitoring",
    demo: "#",
    accent: "from-emerald-500/30 to-cyan-500/30",
  },
  {
    title: "Telangana Atlas",
    subtitle: "Bilingual Electoral & Geospatial Explorer",
    description:
      "Interactive EN/TE SVG atlas covering 33 districts, 617 mandals, and 11,285 villages with EPSG:7755 projection, WorldPop calibration, SciPy HiGHS MILP/SA delimitation models, and an offline HTML bundle.",
    tech: ["Python", "SciPy MILP", "Vanilla JS", "SVG", "GeoJSON"],
    github: "https://github.com/Manikanta-Dabbati/telangana-constituency-atlas",
    demo: "https://github.com/Manikanta-Dabbati/telangana-constituency-atlas/releases/tag/v1.0.0",
    accent: "from-amber-500/30 to-teal-500/30",
  },
  {
    title: "FixMate",
    subtitle: "Roadside & Home Service Dispatch Platform",
    description:
      "Hyderabad dispatch platform with OIDC/CSRF auth, PostgreSQL advisory-locked 15 km puncture matching, Flyway V1–V9 scheduling/capacity triggers, quotes, chat, Caddy HTTPS, and 18 PG test suites.",
    tech: ["Java 21", "Spring Boot 3.5", "PostgreSQL 17", "Next.js 16", "OIDC"],
    github: "https://github.com/Manikanta-Dabbati/fixmate",
    demo: "#",
    accent: "from-blue-500/30 to-indigo-500/30",
  },
  {
    title: "AI Personal Examiner",
    subtitle: "Adaptive Technical Examiner MVP",
    description:
      "FastAPI + SQLAlchemy examiner that tracks concept mastery, blocks repetitive questions (SequenceMatcher >= 0.82), adapts difficulty on a sliding window, and includes 29 passing pytest tests.",
    tech: ["Python", "FastAPI", "SQLAlchemy", "Gemini REST", "Pytest"],
    github: "https://github.com/Manikanta-Dabbati/ai-personal-examiner",
    demo: "#",
    accent: "from-fuchsia-500/30 to-amber-500/30",
  },
];

export const timeline = [
  {
    year: "2026",
    title: "Trainee at Student Tribe",
    place: "Hyderabad, India",
    desc: "Working on full-stack projects, sharpening problem solving and engineering fundamentals.",
  },
  {
    year: "2025",
    title: "Web Developer Intern",
    place: "Prodigy InfoTech",
    desc: "Built responsive UI components, integrated REST APIs, validated responses with Postman, improved rendering performance.",
  },
  {
    year: "2024",
    title: "QuestionGEN Launched",
    place: "Personal Project",
    desc: "Shipped an NLP-powered MCQ generator with Flask + MongoDB. Tuned indexing for a 35% backend speed-up.",
  },
  {
    year: "2022",
    title: "B.Tech CSE (AI & ML)",
    place: "Vignan Institute of Technology and Science",
    desc: "Started undergraduate journey — Data Structures, Algorithms, Databases, ML.",
  },
];

export const certifications = [
  { title: "Programming in Java", issuer: "NPTEL — IIT Kharagpur", year: "2024" },
  { title: "Python", issuer: "HackerRank", year: "2024" },
  { title: "SQL", issuer: "HackerRank", year: "2024" },
  { title: "Software Engineer Intern", issuer: "HackerRank", year: "2025" },
  { title: "Data Analytics Job Simulation", issuer: "Deloitte Australia", year: "2024" },
  { title: "Web Development Intern", issuer: "Prodigy InfoTech", year: "2025" },
];
