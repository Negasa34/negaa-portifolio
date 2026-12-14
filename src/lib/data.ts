import {
  BrainCircuit,
  Code2,
  GraduationCap,
  Laptop,
  Server,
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

/**
 * Single source of truth for the portfolio content.
 *
 * CV: when a real PDF exists, place it at `public/cv/Negasa-Chala-CV.pdf`
 * and set `cv.available` to `true` and `cv.href` to the file path.
 * Until then the UI shows a clearly-labelled, disabled "CV coming soon"
 * control instead of a broken download link.
 */
export const profile = {
  firstName: "Negasa",
  lastName: "Chala",
  fullName: "Negasa Chala",
  role: "Full-Stack Web Developer & AI Engineer",
  shortRole: "Full-Stack Developer & AI Engineer",
  university: "Ambo University",
  program: "Computer Science Student",
  location: "Ethiopia",
  github: "https://github.com/Negaach1",
  githubHandle: "@Negaach1",
  email: "chalanegasa83@gmail.com",
  cv: {
    available: false,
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
  { id: "contact", label: "Contact" }
];

export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend Engineering",
    description:
      "Building accessible, responsive interfaces with a strong focus on detail and performance.",
    icon: Code2,
    skills: ["HTML5", "CSS3", "JavaScript", "TypeScript", "React", "Next.js"]
  },
  {
    title: "Backend & Data",
    description:
      "Designing APIs, authentication flows and data models for full-stack applications.",
    icon: Server,
    skills: ["Node.js", "Express", "MongoDB", "Mongoose", "Python"]
  },
  {
    title: "AI Engineering",
    description:
      "Exploring local language models, prompting and agent-style workflows for practical tools.",
    icon: BrainCircuit,
    skills: [
      "AI Engineering",
      "Ollama",
      "Large Language Models",
      "AI Agents",
      "Prompt Design"
    ]
  }
];

export const toolbelt: string[] = [
  "Git",
  "GitHub",
  "VS Code",
  "Streamlit",
  "Vite",
  "REST APIs",
  "MongoDB Atlas"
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
    id: "freshman-exam-archive",
    number: "03",
    name: "Freshman Exam Archive",
    category: "Educational Technology",
    status: "In development",
    summary:
      "An educational platform for organizing university freshman examinations, books and learning resources in one structured archive.",
    features: [
      "Freshman exam archive",
      "Books & learning resources",
      "Organized study material"
    ],
    technologies: ["React", "Vite", "JavaScript", "Node.js"],
    icon: Laptop
  }
];

export const education: EducationItem[] = [
  {
    degree: "BSc in Computer Science",
    school: "Ambo University",
    period: "In progress",
    status: "Current",
    description:
      "Studying programming, software development, algorithms, databases and modern computing, with a focus on building practical software."
  },
  {
    degree: "AI Engineering & Web Development",
    school: "Self-directed learning",
    period: "Ongoing",
    status: "Continuous",
    description:
      "Independent study across full-stack web development, local language models, retrieval workflows and AI agent patterns."
  }
];

export const focusAreas: string[] = [
  "Building full-stack web applications from interface to database.",
  "Creating AI-powered tools with local language models.",
  "Exploring how technology can support education and local languages.",
  "Turning ideas into practical, well-crafted software."
];
