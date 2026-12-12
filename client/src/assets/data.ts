import { FaInstagram } from "react-icons/fa";
import { FaWhatsapp } from "react-icons/fa";
import { BiLogoGmail } from "react-icons/bi";
import { FiLinkedin } from "react-icons/fi";
import { FaGithub } from "react-icons/fa";

// skills icons
import {
  SiTailwindcss,
  SiPython,
  SiExpress,
  SiGo,
  SiNextdotjs,
  SiMysql,
  SiMongodb,
  SiReacthookform,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import { FaReact, FaHtml5, FaCss3Alt, FaJs, FaNodeJs } from "react-icons/fa";
import { SiTypescript, SiPostgresql, SiPrisma } from "react-icons/si";

export const socialIcons = [
  {
    id: 1,
    icon: FaGithub,
    color: "#181717",
    label: "GitHub",
    link: "https://github.com/atlas-devel",
  },
  {
    id: 2,
    icon: FaInstagram,
    color: "#E1306C",
    label: "Instagram",
    link: "https://www.instagram.com/_____leon_____________?igsh=MWRmZWYyZTY0anYydQ==",
  },
  {
    id: 3,
    icon: FaWhatsapp,
    color: "#25D366",
    label: "WhatsApp",
    link: "https://wa.me/250787723139",
  },
  {
    id: 4,
    icon: BiLogoGmail,
    color: "#D14836",
    label: "Email Leon",
    link: "mailto:irakaramale@gmail.com",
  },
  {
    id: 5,
    icon: FiLinkedin,
    color: "#0A66C2",
    label: "LinkedIn",
    link: "https://www.linkedin.com/in/irakarama-jean-francois-leon-070831278",
  },
];

export const skillIcons = [
  { name: "React", Icon: FaReact, color: "#61DAFB" },
  { name: "HTML5", Icon: FaHtml5, color: "#E34F26" },
  { name: "CSS3", Icon: FaCss3Alt, color: "#1572B6" },
  { name: "JavaScript", Icon: FaJs, color: "#F7DF1E" },
  { name: "Node.js", Icon: FaNodeJs, color: "#339933" },
  { name: "Express.js", Icon: SiExpress, color: "#d1d5db" },
  { name: "Tailwind CSS", Icon: SiTailwindcss, color: "#38B2AC" },
  { name: "GitHub", Icon: FaGithub, color: "#ffffff" },
  { name: "Python", Icon: SiPython, color: "#3776AB" },
  { name: "Go", Icon: SiGo, color: "#00ADD8" },
  { name: "Next.js", Icon: SiNextdotjs, color: "#ffffff" },
  { name: "TypeScript", Icon: SiTypescript, color: "#3178C6" },
  { name: "PostgreSQL", Icon: SiPostgresql, color: "#336791" },
  { name: "MySQL", Icon: SiMysql, color: "#4479A1" },
  { name: "MongoDB", Icon: SiMongodb, color: "#47A248" },
  { name: "Prisma ORM", Icon: SiPrisma, color: "#0EA5A9" },
  { name: "React Hook Form", Icon: SiReacthookform, color: "#EC5990" },
  { name: "VS Code", Icon: VscVscode, color: "#007ACC" },
];

export const frontEndSkills = [
  { name: "HTML5 & CSS3", rate: 95 },
  { name: "JavaScript", rate: 85 },
  { name: "TypeScript", rate: 80 },
  { name: "React.js", rate: 85 },
  { name: "Next.js", rate: 80 },
  { name: "Tailwind CSS", rate: 85 },
  { name: "Zustand", rate: 70 },
  { name: "React Hook Form", rate: 90 },
];

export const BackendSkills = [
  { name: "Node.js", rate: 85 },
  { name: "Express.js", rate: 85 },
  { name: "Python", rate: 85 },
  { name: "Go", rate: 90 },
  { name: "PostgreSQL", rate: 80 },
  { name: "Prisma", rate: 75 },
];

export const toolsAndTech = [
  { name: "TanStack Query", rate: 80 },
  { name: "REST APIs", rate: 90 },
  { name: "Git & GitHub", rate: 90 },
  { name: "VS Code", rate: 95 },
  { name: "MySQL", rate: 60 },
];

export interface WorkExperience {
  role: string;
  organization: string;
  location: string;
  period: string;
  highlights: string[];
}

export const workExperience: WorkExperience[] = [
  {
    role: "Co-Founder, CTO & Full-Stack Engineer",
    organization: "9Coll",
    location: "Kigali, Rwanda",
    period: "April 2026 – Present",
    highlights: [
      "Contribute to the company’s technical direction and engineering decisions.",
      "Build software solutions across frontend and backend as part of the product team.",
      "Support product development and help turn requirements into practical technical plans.",
    ],
  },
  {
    role: "Frontend Engineer & Team Lead",
    organization: "Infinity Innovations",
    location: "Remote",
    period: "June 2026 – October 2026",
    highlights: [
      "Led frontend development and coordinated implementation tasks across the team.",
      "Built and reviewed code with React, Next.js, TypeScript, and Tailwind CSS.",
      "Supported other developers and contributed to the Fast2Hire frontend migration.",
    ],
  },
  {
    role: "Technical Support & Maintenance",
    organization: "Smart Ibiruhuko",
    location: "Kigali, Rwanda",
    period: "September 2026 – November 2026",
    highlights: [
      "Worked in a technical fellowship providing ICT infrastructure maintenance and technical support to educational institutions.",
      "Performed diagnostics, maintenance, and troubleshooting across more than 20 computers.",
      "Prepared technical reports and documented the work completed during the fellowship.",
    ],
  },
  {
    role: "Frontend Developer Intern",
    organization: "Mastery Hub Rwanda",
    location: "Kigali, Rwanda",
    period: "May 2026 – June 2026",
    highlights: [
      "Contributed to the frontend development of Bobo250, an e-commerce platform.",
      "Improved product browsing and interface usability across shopping workflows.",
      "Developed the Home, About, and Contact page interfaces for Bobo250.",
    ],
  },
];

export const education = [
  {
    institution: "RP College of Kigali",
    location: "Kigali City, Rwanda",
    qualification: "Advanced Diploma in Information Technology",
    period: "2024 – Present · Expected June 2027",
    detail:
      "Currently completing the program, with graduation expected in June 2027.",
  },
  {
    institution: "World Mission High School",
    location: "Kigali City, Rwanda",
    qualification: "Advanced Level Certificate (A2)",
    period: "2021 – 2023",
    detail:
      "Finished in the top 3 of the class and served as Class Monitor for two years.",
  },
];

export const recognitions = [
  {
    title: "Top 3 Project",
    detail: "KOICA Arduino Training Program · Cohort 1",
  },
  {
    title: "Top 5 Project",
    detail: "KOICA Arduino Training Program · Cohort 2",
  },
];

export const languages = [
  { name: "English", level: "Proficient" },
  { name: "Kinyarwanda", level: "Native" },
  { name: "Russian", level: "Beginner" },
];

// navigations Nav Componets
export const navbar = [
  { name: "Home", link: "home" },
  { name: "About", link: "about" },
  { name: "Skills", link: "skills" },
  { name: "Experience", link: "experience" },
  { name: "Background", link: "background" },
  { name: "Projects", link: "projects" },
  { name: "Contact", link: "contacts" },
];
