// Single source of truth for all résumé-derived content.
// Keeping it here makes the section components declarative and easy to edit.

export const PROFILE = {
  name: "Chakeur Rosama",
  title: "Industrial AI & Automation Engineer",
  positioning:
    "I help heavy industry actually adopt AI — building computer vision safety systems, automation agents, and digitalization tools that run on real factory floors.",
  location: "Shah Alam, Selangor, Malaysia",
  phone: "+60 17 224 6462",
  email: "chakeuroussama@gmail.com",
  linkedin: "https://www.linkedin.com/",
  coords: "N 03°04'21\"  E 101°31'56\"", // Shah Alam, used as a blueprint annotation
};

export const ABOUT = {
  lead: "Two degrees. One problem space.",
  body: [
    "I hold a B.Sc. in Electromechanical Engineering and a B.Sc. in Computer Science with a Data Science specialization. That pairing is the whole point: I understand machines, plants, and safety floors as well as I understand neural networks.",
    "Most AI engineers meet the factory through a screen. I've stood on the floor — operated production-line equipment, worked a steel mill, and now deploy production-grade AI inside one. So when a model has to read a real CCTV feed, survive a real shift, and be trusted by a real safety department, I design for that reality from the first line of code.",
    "The result is AI that operations teams actually keep running — not a demo, but a system on the wall.",
  ],
  stats: [
    { value: "500+", label: "Users on systems I shipped" },
    { value: "2", label: "Engineering degrees (Mech + CS)" },
    { value: "150+", label: "Students taught (TechNexus)" },
    { value: "6", label: "Production projects shipped" },
  ],
};

export interface ExperienceItem {
  fig: string;
  role: string;
  company: string;
  meta: string;
  period: string;
  anchor?: boolean;
  bullets: { label?: string; text: string }[];
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    fig: "FIG. 01",
    role: "AI & Digitalization Engineer (Intern)",
    company: "HICOM Diecastings",
    meta: "Heavy-industry diecasting manufacturer · Malaysia",
    period: "Mar 2026 — Present",
    anchor: true,
    bullets: [
      {
        label: "PPE Safety Detection System",
        text: "Designed, trained, and continuously retrained a custom computer-vision model detecting personal-protective-equipment compliance, wired directly into live CCTV feeds across the plant.",
      },
      {
        label: "Safety Monitoring Dashboard",
        text: "Built a real-time dashboard giving the Safety Department centralized visibility into compliance across every monitored area of the facility.",
      },
      {
        label: "Agentic Workflow Assistant",
        text: "Developed an n8n-based intelligent agent on the company's main internal site that routes incoming email to the right department and extracts/processes submitted data automatically.",
      },
      {
        label: "Enterprise Digitalization",
        text: "Led the digitization of paper forms into a unified e-form management system, replacing manual workflows for 500+ active users company-wide.",
      },
    ],
  },
  {
    fig: "FIG. 02",
    role: "Backend Developer (Intern, Remote)",
    company: "Proceedit Trading",
    meta: "Remote",
    period: "8 months",
    bullets: [
      {
        text: "Developed and maintained backend services and APIs supporting the company's trading-platform operations.",
      },
      {
        text: "Collaborated within a remote agile workflow, contributing to feature development and system reliability.",
      },
    ],
  },
  {
    fig: "FIG. 03",
    role: "Mechanical Engineer",
    company: "Tosyali Manufacturing",
    meta: "Heavy-industry steel manufacturing · Algeria",
    period: "3 months",
    bullets: [
      {
        text: "Applied mechanical-engineering principles in a steel-manufacturing environment, supporting equipment operation and process reliability.",
      },
    ],
  },
  {
    fig: "FIG. 04",
    role: "Production Operator",
    company: "ACGroup",
    meta: "Production line · Algeria",
    period: "3 months",
    bullets: [
      {
        text: "Operated production-line equipment, gaining direct exposure to industrial process flow and quality control.",
      },
    ],
  },
];

export interface Project {
  fig: string;
  name: string;
  blurb: string;
  tags: string[];
  href: string;
  status?: string;
}

export const PROJECTS: Project[] = [
  {
    fig: "PRJ. 01",
    name: "AgriSenx",
    blurb:
      "IoT + computer-vision platform for sustainable agriculture. Founder; MVP complete and moving toward production. Hult Prize campus winner, 3rd nationally in Malaysia.",
    tags: ["IoT", "Computer Vision", "Founder"],
    href: "https://agrisenx-website.vercel.app/",
    status: "ONGOING",
  },
  {
    fig: "PRJ. 02",
    name: "Receipt & Invoice OCR Parser",
    blurb:
      "OCR document-extraction tool that auto-identifies vendor, date, line items, and totals from invoices — eliminating manual data entry through a Streamlit dashboard.",
    tags: ["OCR", "Python", "Streamlit"],
    href: "https://invoice-ocr-parser-onnn52qryjnf6pgggcqlun.streamlit.app/",
  },
  {
    fig: "PRJ. 03",
    name: "3-Way Matching AP Automation",
    blurb:
      "Accounts-payable pipeline matching Purchase Orders, Goods Received Notes, and invoices through a rule engine. FastAPI backend reduces manual review to exceptions only.",
    tags: ["FastAPI", "Rule Engine", "Automation"],
    href: "https://3way-matching-ap-3dykfwu5gg3rszlxrrsxkr.streamlit.app/",
  },
  {
    fig: "PRJ. 04",
    name: "Sales Forecasting Dashboard",
    blurb:
      "Interactive 30/60/90-day revenue forecasting using Facebook Prophet, with adjustable date ranges and live confidence intervals rendered in Plotly.",
    tags: ["Prophet", "Plotly", "Forecasting"],
    href: "https://sales-forecasting-8huzbpsjavjtzuuecold8x.streamlit.app/",
  },
  {
    fig: "PRJ. 05",
    name: "Multi-Scenario Forecasting Engine",
    blurb:
      "Models revenue, headcount, and inventory under custom growth assumptions, with AI-generated narrative summaries (OpenAI) comparing scenarios side by side.",
    tags: ["OpenAI", "Scenario Modeling", "Python"],
    href: "https://forecastingengine-6wyyebyusm583idejypkov.streamlit.app/",
  },
  {
    fig: "PRJ. 06",
    name: "FAQ Chatbot with RAG",
    blurb:
      "Retrieval-augmented chatbot using FAISS vector search to answer questions grounded in ingested company documents, cutting manual support load.",
    tags: ["RAG", "FAISS", "OpenAI API"],
    href: "https://chatbot-ten-green-62.vercel.app/",
  },
];

export const SKILLS: { group: string; items: string[] }[] = [
  {
    group: "ML & Computer Vision",
    items: [
      "TensorFlow",
      "PyTorch",
      "Keras",
      "YOLOv8",
      "OpenCV",
      "Scikit-learn",
      "XGBoost",
      "TF Lite",
      "CNNs",
    ],
  },
  {
    group: "AI Automation & Agents",
    items: ["n8n", "RAG", "FAISS", "OpenAI API", "LLM agents", "Prompt eng."],
  },
  {
    group: "Software & Backend",
    items: [
      "Python",
      "SQL",
      "JavaScript",
      "Django REST",
      "FastAPI",
      "React",
      "PostgreSQL",
      "MongoDB",
    ],
  },
  {
    group: "Cloud & Tools",
    items: ["AWS", "GCP", "Git", "Streamlit", "Pandas", "NumPy"],
  },
  {
    group: "Industrial Domain",
    items: [
      "CCTV / IP integration",
      "PPE detection",
      "Safety systems",
      "ERP / e-form workflows",
      "Mechanical fundamentals",
    ],
  },
];

export const LEADERSHIP = {
  fig: "FIG. 05",
  role: "Co-Founder",
  org: "TechNexus Club — Albukhary International University",
  period: "Since 2025",
  bullets: [
    "Co-founded a student-led club bridging academic learning and industry-ready tech skills — coding workshops, bootcamps, and peer-learning sessions for 150+ students.",
    "Designed and led hands-on sessions across coding fundamentals, AI, and cloud computing, building both technical capability and student confidence.",
  ],
  awards: [
    "Hult Prize Campus Winner, AIU 2025 — 3rd nationally in Malaysia (IoT + CV for sustainable agriculture)",
    "Swiss Innovation Challenge Participant 2025 — Poltrix poultry-monitoring system",
    "Google Cloud Professional Certification",
    "IBM Data Fundamentals · IBM Cloud Essentials",
  ],
};

export interface EducationItem {
  tag: string;
  degree: string;
  period: string;
  place: string;
  lang: string;
  detail: string;
}

// Ordered foundation -> intelligence; the diagram converges them into Industrial AI.
export const EDUCATION: EducationItem[] = [
  {
    tag: "MECH · ELEC",
    degree: "B.Sc. Electromechanical Engineering",
    period: "2021",
    place: "Algeria",
    lang: "Taught in French",
    detail:
      "Mechanical and electrical fundamentals — machines, motors, plant systems, and process reliability. The hardware half: how a factory physically works.",
  },
  {
    tag: "DATA · ML",
    degree: "B.Sc. Computer Science — Data Science",
    period: "Expected Nov 2026",
    place: "Malaysia",
    lang: "Taught in English · Dean's List every semester",
    detail:
      "Modeling, machine learning, software and data engineering. The intelligence half: making systems learn, predict, and decide from real data.",
  },
];

export const EDUCATION_CONVERGENCE = {
  kicker: "CONVERGENCE",
  label: "Industrial AI",
  text: "Two foundations, one discipline — AI that understands the machine it runs on, not just the model.",
};

export const NAV_SECTIONS = [
  { id: "about", label: "About", index: "01" },
  { id: "experience", label: "Experience", index: "02" },
  { id: "projects", label: "Projects", index: "03" },
  { id: "leadership", label: "Leadership", index: "04" },
  { id: "contact", label: "Contact", index: "05" },
];
