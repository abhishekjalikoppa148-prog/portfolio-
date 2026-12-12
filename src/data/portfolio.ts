export interface SkillItem {
  name: string;
  focus: "Core" | "Proficient" | "Applied";
  note: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  skills: SkillItem[];
}

export interface ProjectItem {
  id: string;
  title: string;
  shortTitle: string;
  category: string;
  description: string;
  technologies: string[];
  features: string[];
  previewImage: string;
  previewAlt: string;
  githubUrl?: string;
  liveDemoUrl?: string;
  statusNote?: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialUrl?: string;
}

export const PERSONAL_INFO = {
  name: "Abhishek J.",
  fullNameUpper: "ABHISHEK J.",
  role: "Computer Science & Engineering Student",
  tagline: "Passionate About Coding, AI & Technology.",
  heroIntro:
    "3rd-year B.E. Computer Science and Engineering student at Bapuji Institute of Engineering and Technology (BIET), Davangere, dedicated to crafting reliable full-stack applications and intelligent machine learning systems.",
  aboutParagraphs: [
    "I am a dedicated Computer Science and Engineering undergraduate currently in my 3rd year at Bapuji Institute of Engineering and Technology (BIET), Davangere. My academic and personal focus centers on software engineering, algorithmic problem-solving, and the practical application of artificial intelligence and machine learning.",
    "Across my coursework and independent engineering projects, I enjoy bridging clean user interfaces with dependable backend architectures and data-driven models. Whether processing physiological EEG signals for seizure risk prediction or designing responsive web platforms, I strive for clarity, maintainability, and thoughtful execution.",
    "I am actively seeking Software Development Intern and AI/ML Intern opportunities where I can contribute to real-world engineering teams, learn from experienced mentors, and grow toward roles as a Software Developer, Full-Stack Developer, or AI/ML Engineer."
  ],
  careerGoals: [
    "Software Developer",
    "AI/ML Engineer",
    "Full-Stack Developer",
    "Software Development Intern",
    "AI/ML Intern",
  ],
  email: "abhishekjalikoppa148@gmail.com",
  github: "https://github.com/abhishekjalikoppa148-prog",
  linkedin: "https://www.linkedin.com/in/abhishek-j-4b33b3311/",
  resumePath: "/Abhishek_J_Resume.pdf",
  heroPortrait: "/images/hero-profile.svg",
  aboutPortrait: "/images/about-profile.svg",
};

export const EDUCATION = [
  {
    degree: "Bachelor of Engineering — Computer Science and Engineering",
    institution: "Bapuji Institute of Engineering and Technology (BIET), Davangere",
    status: "Currently pursuing 3rd year",
    highlights: [
      "Core focus on Data Structures, Algorithms, Operating Systems, Database Management Systems, and Software Engineering.",
      "Applying theoretical foundations in Artificial Intelligence, Machine Learning, and Full-Stack Web Development through hands-on academic and personal builds.",
    ],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "languages",
    title: "Programming Languages",
    subtitle: "Systems, object-oriented, and web programming foundations",
    skills: [
      { name: "C", focus: "Core", note: "Structured programming & memory fundamentals" },
      { name: "C++", focus: "Core", note: "Object-oriented design & algorithmic problem solving" },
      { name: "Python", focus: "Core", note: "AI/ML workflows, signal processing & scripting" },
      { name: "Java", focus: "Proficient", note: "Object-oriented architecture & core CS concepts" },
      { name: "JavaScript", focus: "Core", note: "Interactive frontend & Node.js runtime logic" },
    ],
  },
  {
    id: "frontend",
    title: "Frontend Development",
    subtitle: "Responsive interfaces and component-driven architecture",
    skills: [
      { name: "HTML", focus: "Core", note: "Semantic, accessible document structure" },
      { name: "CSS", focus: "Core", note: "Responsive layouts, transitions & modern styling" },
      { name: "React", focus: "Applied", note: "Modular UI components & interactive state" },
      { name: "Angular", focus: "Applied", note: "Structured single-page web applications" },
    ],
  },
  {
    id: "backend",
    title: "Backend Development",
    subtitle: "Server-side logic and structured service endpoints",
    skills: [
      { name: "Node.js", focus: "Applied", note: "Event-driven server runtime & tooling" },
      { name: "Express.js", focus: "Applied", note: "RESTful routing & middleware composition" },
      { name: "REST APIs", focus: "Applied", note: "Structured JSON contracts & integration" },
    ],
  },
  {
    id: "database",
    title: "Database",
    subtitle: "Relational and document-oriented data modeling",
    skills: [
      { name: "MySQL", focus: "Proficient", note: "Relational schemas, queries & normalization" },
      { name: "MongoDB", focus: "Applied", note: "Flexible document storage & application data" },
    ],
  },
  {
    id: "aiml",
    title: "AI and Machine Learning",
    subtitle: "Predictive modeling, signal analysis & neural architectures",
    skills: [
      { name: "Machine Learning", focus: "Applied", note: "Feature engineering, classification & risk modeling" },
      { name: "Deep Learning", focus: "Applied", note: "Neural network concepts & pattern recognition" },
    ],
  },
  {
    id: "tools",
    title: "Developer Tools",
    subtitle: "Version control, Linux workflows & interactive ML apps",
    skills: [
      { name: "Git", focus: "Core", note: "Branching, commits & collaborative workflows" },
      { name: "GitHub", focus: "Core", note: "Repository hosting & project documentation" },
      { name: "VS Code", focus: "Core", note: "Primary code editor & debugging environment" },
      { name: "Linux (Ubuntu)", focus: "Proficient", note: "CLI navigation, environments & tooling" },
      { name: "Streamlit", focus: "Applied", note: "Interactive Python ML & monitoring dashboards" },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "neuromitra",
    title: "NeuroMitra — EEG-Based Seizure Risk Prediction System",
    shortTitle: "NeuroMitra",
    category: "AI / Machine Learning",
    description:
      "A software-based seizure risk prediction project that analyzes EEG signals using machine learning to identify potential seizure risk and provide early warnings.",
    technologies: [
      "Python",
      "Machine Learning",
      "EEG Signal Processing",
      "Streamlit",
    ],
    features: [
      "EEG data processing",
      "Machine learning-based risk prediction",
      "Interactive monitoring dashboard",
      "Seizure risk visualization",
      "Early-warning concept",
    ],
    previewImage: "/projects/neuromitra-preview.svg",
    previewAlt: "NeuroMitra EEG signal analysis and seizure risk prediction dashboard preview",
    githubUrl: "https://github.com/Bhim6361/NeuroMitra",
    liveDemoUrl: "https://neuromitra-5xkv8uiburkhvm6evgbwft.streamlit.app/",
  },
  {
    id: "robofiesta",
    title: "RoboFiesta — Robotics Fest Website",
    shortTitle: "RoboFiesta",
    category: "Frontend Web Development",
    description:
      "A responsive website designed for a robotics festival to provide event information, schedules, registration, and an engaging visitor experience.",
    technologies: ["HTML", "CSS", "JavaScript"],
    features: [
      "Responsive design",
      "Event information",
      "Registration interface",
      "Interactive user interface",
      "Animations",
      "Mobile-friendly layout",
    ],
    previewImage: "/projects/robofiesta-preview.svg",
    previewAlt: "RoboFiesta responsive robotics festival website preview",
    statusNote: "Repository and live deployment links will be added once published.",
  },
];

export const EXPERIENCE_OVERVIEW = {
  badge: "Practical Engineering Foundation",
  headline: "Building Real-World Capability Through Projects & Applied CS Study",
  summary:
    "As a 3rd-year Computer Science and Engineering student, I am currently focused on translating core computer science theory into working software systems through hands-on project engineering and structured self-study rather than formal employment.",
  pillars: [
    {
      title: "Applied AI & Signal Engineering",
      detail:
        "Built NeuroMitra to process EEG signal data, apply machine learning risk classification, and present clear monitoring visualizations in Streamlit.",
    },
    {
      title: "Responsive Web & Interface Craft",
      detail:
        "Designed and developed RoboFiesta with HTML, CSS, and JavaScript to deliver structured event schedules, registration flows, and mobile-friendly animations.",
    },
    {
      title: "Full-Stack & Systems Readiness",
      detail:
        "Continuously strengthening fluency across C, C++, Python, Java, React, Angular, Node.js, Express.js, MySQL, MongoDB, and Linux (Ubuntu) for upcoming internship roles.",
    },
  ],
};

// Kept empty until verified certification details are provided.
// The Certifications section remains hidden automatically while this array is empty.
export const CERTIFICATIONS: CertificationItem[] = [];

export const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "resume", label: "Resume" },
  { id: "contact", label: "Contact" },
];
