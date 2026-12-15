import {
  BrainCircuit,
  Code2,
  Database,
  GraduationCap,
  Laptop,
  Server,
  Wrench,
  type LucideIcon
} from "lucide-react";

export interface NavItem {
  id: string;
  label: string;
}

export interface SkillGroup {
  title: string;
  description: string;
  icon: LucideIcon;
  skills: string[];
}

export interface Project {
  id: string;
  number: string;
  name: string;
  category: string;
  status: string;
  summary: string;
  features: string[];
  technologies: string[];
  icon: LucideIcon;
}

export interface EducationItem {
  degree: string;
  school: string;
  period: string;
  status: string;
  description: string;
}

export interface Certification {
  title: string;
  provider: string;
  instructor: string;
  duration: string;
  completed: string;
  certificateId: string;
  verificationUrl: string;
  image: string;
}

/**
 * Single source of truth for the portfolio content.
 *
 */
export const profile = {
  firstName: "Negasa",
  lastName: "Chala",
  fullName: "Negasa Chala",
  title: "Full-Stack Web Developer | AI Engineering Enthusiast",
  role: "Full-Stack Web Developer & AI Engineering Enthusiast",
  shortRole: "Full-Stack Developer · AI Engineering Enthusiast",
  university: "Ambo University",
  department: "Computer Science",
  academicLevel: "Third-Year Student",
  program: "Third-Year Computer Science Student",
  location: "Ethiopia",
  phones: ["+251 934 566 901", "+251 903 585 187"],
  linkedin: "https://www.linkedin.com/in/negasa-chala-66a82b406",
  github: "https://github.com/Negaach1",
  githubHandle: "@Negaach1",
  email: "chalanegasa82@gmail.com",
  cv: {
    available: true,
    href: "/cv/Negasa-Chala-CV.pdf",
    label: "Download CV",
    unavailableLabel: "CV coming soon"
  }
} as const;

export const navItems: NavItem[] = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "certifications", label: "Certifications" },
  { id: "cv", label: "CV" },
  { id: "contact", label: "Contact" }
];

export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend Development",
    description:
      "Building accessible, responsive interfaces with a strong focus on detail and performance.",
    icon: Code2,
    skills: ["HTML5", "CSS3", "JavaScript", "React.js", "Next.js", "TypeScript", "Tailwind CSS"]
  },
  {
    title: "Backend Development",
    description:
      "Designing APIs and authentication workflows for practical full-stack applications.",
    icon: Server,
    skills: ["Node.js", "Python", "REST APIs", "Authentication", "Authorization"]
  },
  {
    title: "Database",
    description:
      "Working with document and relational databases to structure application data.",
    icon: Database,
    skills: ["MongoDB", "Mongoose", "PostgreSQL"]
  },
  {
    title: "AI Engineering",
    description:
      "Exploring local language models, prompting and agent-style workflows for practical tools.",
    icon: BrainCircuit,
    skills: [
      "AI Applications",
      "RAG",
      "AI Agents",
      "MCP",
      "Prompt Engineering",
      "Ollama",
      "Qwen2.5-Coder 7B",
      "Local AI Development"
    ]
  },
  {
    title: "Tools & Technologies",
    description:
      "The development tools and environments used to build, test and refine projects.",
    icon: Wrench,
    skills: ["Git", "GitHub", "VS Code", "Linux", "Ubuntu", "npm"]
  }
];

export const toolbelt: string[] = [
  "Git",
  "GitHub",
  "VS Code",
  "Linux",
  "Ubuntu",
  "npm"
];

export const projects: Project[] = [
  {
    id: "odaacoding",
    number: "01",
    name: "OdaaCoding",
    category: "AI Engineering",
    status: "In development",
    summary:
      "A local AI coding assistant designed to support Afaan Oromoo and English. It runs on a locally hosted language model so coding help and document workflows can happen on-device.",
    features: [
      "AI coding assistance",
      "Local LLM integration",
      "PDF reading and generation",
      "Afaan Oromoo & English focus"
    ],
    technologies: ["Python", "Streamlit", "Ollama", "Qwen2.5-Coder 7B"],
    icon: BrainCircuit
  },
  {
    id: "learnhub",
    number: "02",
    name: "LearnHub",
    category: "Full-Stack Development",
    status: "In development",
    summary:
      "An online learning platform inspired by Udemy, built around student and instructor roles, course delivery and progress tracking.",
    features: [
      "Student & instructor authentication",
      "Role-based access control",
      "Course management",
      "Learning paths, quizzes & progress tracking"
    ],
    technologies: ["React", "Vite", "Node.js", "Express", "MongoDB", "Mongoose"],
    icon: GraduationCap
  },
  {
    id: "aquapulse",
    number: "03",
    name: "AquaPulse",
    category: "AI-Powered Community Water Platform",
    status: "In development",
    summary:
      "An AI-powered community water platform concept focused on presenting water information and supporting community access through practical digital workflows.",
    features: [
      "Community water information",
      "AI-assisted platform workflows",
      "Responsive web experience"
    ],
    technologies: ["Web technologies", "AI-assisted workflows"],
    icon: Laptop
  },
  {
    id: "portfolio",
    number: "04",
    name: "Personal Developer Portfolio",
    category: "Portfolio & Professional Profile",
    status: "In development",
    summary:
      "A responsive personal portfolio that presents my skills, projects, education and certificates in a dark walnut and gold visual identity.",
    features: [
      "Responsive portfolio sections",
      "Professional CV and print view",
      "Project and certification presentation"
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    icon: Code2
  }
];

export const education: EducationItem[] = [
  {
    degree: "Bachelor's Studies in Computer Science",
    school: "Ambo University",
    period: "Third-Year Student",
    status: "In progress",
    description:
      "Studying Computer Science, software development, algorithms, databases and modern computing while building practical full-stack and AI projects."
  }
];

export const certifications: Certification[] = [
  {
    title: "AI Engineering Bootcamp: Apps, RAG, Agents & MCP",
    provider: "Udemy",
    instructor: "Arjun Vaid, School of AI",
    duration: "21 Total Hours",
    completed: "November 30, 2026",
    certificateId: "UC-5914b55f-9c75-49d5-962e-f8f155a7f650",
    verificationUrl:
      "https://ude.my/UC-5914b55f-9c75-49d5-962e-f8f155a7f650",
    image: "/images/UC-5914b55f-9c75-49d5-962e-f8f155a7f650.jpg"
  },
  {
    title: "JavaScript, jQuery & TypeScript: Full-Stack Web Development",
    provider: "Udemy",
    instructor: "Sara Academy",
    duration: "6 Total Hours",
    completed: "November 17, 2026",
    certificateId: "UC-f51322ed-cf93-469e-a730-14d37583d110",
    verificationUrl:
      "https://ude.my/UC-f51322ed-cf93-469e-a730-14d37583d110",
    image: "/images/UC-f51322ed-cf93-469e-a730-14d37583d110.jpg"
  }
];

export const professionalSummary =
  "Third-year Computer Science student at Ambo University and aspiring Full-Stack Web Developer with growing expertise in AI engineering. Practical experience developing responsive web applications, REST-based software workflows, authentication concepts and AI-powered tools using modern frontend, backend and local AI technologies. Independent project experience includes local coding assistants, RAG and agent-oriented development, with a strong focus on software engineering fundamentals, continuous learning and building useful real-world solutions.";

export const focusAreas: string[] = [
  "Building full-stack web applications from interface to database.",
  "Creating AI-powered tools with local language models.",
  "Exploring how technology can support education and local languages.",
  "Turning ideas into practical, well-crafted software."
];
