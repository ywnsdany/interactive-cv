"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";

/* ============================================
   DATA & CONSTANTS
   ============================================ */

const PROFILE_PHOTO = "https://iam.younis-dany.com/me.png";

interface Skill {
  name: string;
  level: number; // 0-100
}

interface SkillCategory {
  title: string;
  icon: string;
  skills: Skill[];
}

interface Project {
  name: string;
  description: string;
  url: string;
  type: string;
  year: string;
  featured?: boolean;
}

interface Experience {
  title: string;
  company: string;
  period: string;
  description: string;
  details: string[];
}

interface SectionInfo {
  [key: string]: string;
}

const SECTIONS = [
  "header",
  "about",
  "skills",
  "projects",
  "experience",
  "education",
  "links",
] as const;

const SECTION_LABELS: Record<string, string> = {
  header: "Header",
  about: "About Me",
  skills: "Skills",
  projects: "Projects",
  experience: "Experience",
  education: "Education",
  links: "Links",
};

const SECTION_INFO: SectionInfo = {
  about:
    "This section provides a brief personal introduction, highlighting passion for web development and continuous learning.",
  skills:
    "Technical skills organized by category with proficiency levels. Hover over each skill to see the progress bar animate.",
  projects:
    "A curated selection of completed projects. Click to expand and see more details. Each project links to its live demo.",
  experience:
    "Professional experience timeline showing career progression, roles, and key achievements in web development.",
  education:
    "Educational background and continuous learning journey as a self-taught developer.",
  links:
    "All social media profiles, portfolio websites, and professional links. Click any link to visit.",
};

const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Programming Languages",
    icon: "code",
    skills: [
      { name: "HTML", level: 95 },
      { name: "CSS", level: 92 },
      { name: "JavaScript", level: 88 },
      { name: "PHP", level: 80 },
      { name: "Python", level: 70 },
      { name: "Java", level: 65 },
    ],
  },
  {
    title: "Frameworks & Libraries",
    icon: "layers",
    skills: [
      { name: "React", level: 90 },
      { name: "Bootstrap", level: 88 },
      { name: "Firebase", level: 82 },
      { name: "Flutter", level: 70 },
    ],
  },
  {
    title: "Databases & Tools",
    icon: "database",
    skills: [
      { name: "MySQL", level: 85 },
      { name: "Git", level: 88 },
      { name: "VS Code", level: 95 },
    ],
  },
  {
    title: "Design",
    icon: "palette",
    skills: [
      { name: "Photoshop", level: 80 },
      { name: "Illustrator", level: 75 },
      { name: "After Effects", level: 68 },
      { name: "UI/UX Design", level: 85 },
    ],
  },
];

const PROJECTS: Project[] = [
  {
    name: "Semo",
    description: "Interactive web application with modern design and dynamic features.",
    url: "https://semo.vercel.app",
    type: "Web App",
    year: "2025",
    featured: true,
  },
  {
    name: "Photo",
    description: "Interactive photo gallery with stunning visual presentation and filtering.",
    url: "https://photo.vercel.app",
    type: "Web App",
    year: "2025",
    featured: true,
  },
  {
    name: "MSWQ",
    description: "Content management platform with powerful editing and publishing tools.",
    url: "https://mswq.vercel.app",
    type: "Web App",
    year: "2025",
    featured: true,
  },
  {
    name: "MNKI",
    description: "Task management application with intuitive interface and real-time updates.",
    url: "https://mnki.vercel.app",
    type: "App",
    year: "2025",
    featured: true,
  },
  {
    name: "My Shop",
    description: "Complete e-commerce store with product catalog, cart, and checkout flow.",
    url: "https://my-shop.vercel.app",
    type: "E-Commerce",
    year: "2025",
  },
  {
    name: "MNKIB",
    description: "Library management system for organizing and tracking book inventories.",
    url: "https://mnkib.vercel.app",
    type: "Web App",
    year: "2025",
  },
  {
    name: "Saudi",
    description: "Saudi services website providing comprehensive information and booking.",
    url: "https://saudi.vercel.app",
    type: "Web App",
    year: "2025",
  },
  {
    name: "Bot Fateen",
    description: "Smart AI assistant bot with natural language understanding capabilities.",
    url: "https://botfateen.vercel.app",
    type: "App",
    year: "2025",
  },
  {
    name: "Puzzle",
    description: "Interactive puzzle game with engaging gameplay and smooth animations.",
    url: "https://puzzel.vercel.app",
    type: "App",
    year: "2025",
  },
];

const EXPERIENCE: Experience[] = [
  {
    title: "Freelance Web Developer & Designer",
    company: "Self-Employed",
    period: "2022 — Present",
    description:
      "Building modern, responsive websites and web applications for clients worldwide.",
    details: [
      "Specializing in React, PHP, and full-stack development",
      "Completed 162+ projects across various industries",
      "Delivering pixel-perfect, responsive designs",
      "Implementing modern best practices and clean code architecture",
      "Managing projects from concept to deployment",
    ],
  },
  {
    title: "UI/UX Designer",
    company: "Freelance",
    period: "2023 — Present",
    description:
      "Designing user interfaces and experiences for web and mobile applications.",
    details: [
      "Creating wireframes, prototypes, and high-fidelity designs",
      "Using modern design tools: Photoshop, Illustrator, Figma",
      "Applying user-centered design principles",
      "Conducting usability testing and iterating on feedback",
    ],
  },
];

const SOCIAL_LINKS = [
  {
    name: "GitHub",
    url: "https://github.com/YounisDany",
    icon: "github",
  },
  {
    name: "Twitter",
    url: "https://twitter.com/Younis_Dany",
    icon: "twitter",
  },
  {
    name: "Facebook",
    url: "https://facebook.com/Younis_Dany",
    icon: "facebook",
  },
  {
    name: "Instagram",
    url: "https://www.instagram.com/vuodv",
    icon: "instagram",
  },
];

const PORTFOLIO_LINKS = [
  { name: "iam.younis-dany.com", url: "https://iam.younis-dany.com" },
  { name: "younis-dany.com", url: "https://younis-dany.com" },
];

/* ============================================
   SVG ICON COMPONENTS
   ============================================ */

function IconGitHub({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className="inline-block"
    >
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
    </svg>
  );
}

function IconTwitter({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className="inline-block"
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function IconFacebook({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className="inline-block"
    >
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

function IconInstagram({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className="inline-block"
    >
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
    </svg>
  );
}

function IconMail({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="inline-block"
    >
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

function IconPhone({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="inline-block"
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function IconLocation({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="inline-block"
    >
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function IconSun({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="inline-block"
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2" />
      <path d="M12 20v2" />
      <path d="m4.93 4.93 1.41 1.41" />
      <path d="m17.66 17.66 1.41 1.41" />
      <path d="M2 12h2" />
      <path d="M20 12h2" />
      <path d="m6.34 17.66-1.41 1.41" />
      <path d="m19.07 4.93-1.41 1.41" />
    </svg>
  );
}

function IconMoon({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="inline-block"
    >
      <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
    </svg>
  );
}

function IconDownload({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="inline-block"
    >
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" y1="15" x2="12" y2="3" />
    </svg>
  );
}

function IconExternalLink({ size = 14 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="inline-block"
    >
      <path d="M15 3h6v6" />
      <path d="M10 14 21 3" />
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    </svg>
  );
}

function IconChevronDown({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="inline-block"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

function IconChevronUp({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="inline-block"
    >
      <path d="m18 15-6-6-6 6" />
    </svg>
  );
}

function IconInfo({ size = 14 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="inline-block"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M12 16v-4" />
      <path d="M12 8h.01" />
    </svg>
  );
}

function IconGlobe({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="inline-block"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
      <path d="M2 12h20" />
    </svg>
  );
}

function IconCode({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="inline-block"
    >
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  );
}

function IconLayers({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="inline-block"
    >
      <path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z" />
      <path d="m2.6 17.08 8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9" />
      <path d="m2.6 11.58 8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9" />
    </svg>
  );
}

function IconDatabase({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="inline-block"
    >
      <ellipse cx="12" cy="5" rx="9" ry="3" />
      <path d="M3 5V19A9 3 0 0 0 21 19V5" />
      <path d="M3 12A9 3 0 0 0 21 12" />
    </svg>
  );
}

function IconPalette({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="inline-block"
    >
      <circle cx="13.5" cy="6.5" r="0.5" fill="currentColor" />
      <circle cx="17.5" cy="10.5" r="0.5" fill="currentColor" />
      <circle cx="8.5" cy="7.5" r="0.5" fill="currentColor" />
      <circle cx="6.5" cy="12.5" r="0.5" fill="currentColor" />
      <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z" />
    </svg>
  );
}

function IconBriefcase({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="inline-block"
    >
      <rect width="20" height="14" x="2" y="7" rx="2" ry="2" />
      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
    </svg>
  );
}

function IconGraduationCap({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="inline-block"
    >
      <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
      <path d="M6 12v5c0 1.1 2.7 3 6 3s6-1.9 6-3v-5" />
    </svg>
  );
}

function IconUser({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="inline-block"
    >
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}

function IconLink({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="inline-block"
    >
      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
    </svg>
  );
}

function IconFolder({ size = 14 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="inline-block"
    >
      <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
    </svg>
  );
}

function IconCalendar({ size = 14 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="inline-block"
    >
      <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
      <line x1="16" x2="16" y1="2" y2="6" />
      <line x1="8" x2="8" y1="2" y2="6" />
      <line x1="3" x2="21" y1="10" y2="10" />
    </svg>
  );
}

function IconRocket({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="inline-block"
    >
      <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
      <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
      <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
      <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
    </svg>
  );
}

function IconX({ size = 14 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="inline-block"
    >
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  );
}

/* ============================================
   SKILL CATEGORY ICON MAP
   ============================================ */

function SkillCategoryIcon({ icon }: { icon: string }) {
  switch (icon) {
    case "code":
      return <IconCode />;
    case "layers":
      return <IconLayers />;
    case "database":
      return <IconDatabase />;
    case "palette":
      return <IconPalette />;
    default:
      return <IconCode />;
  }
}

/* ============================================
   MAIN PAGE COMPONENT
   ============================================ */

export default function Home() {
  /* --- State --- */
  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window === "undefined") return false;
    try {
      return localStorage.getItem("cv-theme") === "dark";
    } catch {
      return false;
    }
  });
  const [expandedSections, setExpandedSections] = useState<Set<string>>(
    new Set()
  );
  const [activeTooltip, setActiveTooltip] = useState<string | null>(null);
  const [showAllProjects, setShowAllProjects] = useState(false);
  const [hoveredSkills, setHoveredSkills] = useState<Set<string>>(new Set());
  const [activeNavSection, setActiveNavSection] = useState("header");
  const [isLoaded, setIsLoaded] = useState(false);
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});

  /* --- Initialize on mount --- */
  useEffect(() => {
    // Set initial theme on DOM
    const savedTheme = localStorage.getItem("cv-theme");
    if (savedTheme === "dark") {
      document.documentElement.setAttribute("data-theme", "dark");
    }
    // Trigger entrance animation
    setTimeout(() => setIsLoaded(true), 100);
  }, []);

  /* --- Intersection Observer for nav dots --- */
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveNavSection(entry.target.id);
          }
        });
      },
      { threshold: 0.3, rootMargin: "-80px 0px -40% 0px" }
    );

    SECTIONS.forEach((section) => {
      const el = sectionRefs.current[section];
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [isLoaded]);

  /* --- Dark mode toggle --- */
  const toggleDarkMode = useCallback(() => {
    const newMode = !darkMode;
    setDarkMode(newMode);
    document.documentElement.setAttribute(
      "data-theme",
      newMode ? "dark" : "light"
    );
    localStorage.setItem("cv-theme", newMode ? "dark" : "light");
  }, [darkMode]);

  /* --- Section expand/collapse --- */
  const toggleSection = useCallback((section: string) => {
    setExpandedSections((prev) => {
      const next = new Set(prev);
      if (next.has(section)) {
        next.delete(section);
      } else {
        next.add(section);
      }
      return next;
    });
  }, []);

  /* --- Tooltip --- */
  const toggleTooltip = useCallback(
    (section: string, e: React.MouseEvent) => {
      e.stopPropagation();
      setActiveTooltip((prev) => (prev === section ? null : section));
    },
    []
  );

  const closeTooltip = useCallback(() => setActiveTooltip(null), []);

  /* --- Hover skill --- */
  const handleSkillHover = useCallback((skillName: string) => {
    setHoveredSkills((prev) => new Set(prev).add(skillName));
  }, []);

  /* --- Scroll to section --- */
  const scrollToSection = useCallback((sectionId: string) => {
    const el = sectionRefs.current[sectionId];
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  /* --- PDF Download --- */
  const handleDownloadPDF = useCallback(() => {
    window.print();
  }, []);

  /* --- Filtered projects --- */
  const displayedProjects = showAllProjects
    ? PROJECTS
    : PROJECTS.filter((p) => p.featured);
  const hiddenCount = PROJECTS.length - displayedProjects.length;

  /* ============================================
     RENDER
     ============================================ */
  return (
    <div className="min-h-screen transition-colors duration-300">
      {/* ========== DARK MODE TOGGLE ========== */}
      <button
        onClick={toggleDarkMode}
        className="no-print theme-toggle fixed top-5 right-5 z-50 flex h-10 w-10 items-center justify-center rounded-full border border-card-border bg-card-bg text-foreground shadow-sm"
        aria-label="Toggle dark mode"
        title={darkMode ? "Switch to light mode" : "Switch to dark mode"}
      >
        {darkMode ? <IconSun size={18} /> : <IconMoon size={18} />}
      </button>

      {/* ========== PDF DOWNLOAD BUTTON ========== */}
      <button
        onClick={handleDownloadPDF}
        className="no-print pdf-btn fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-white"
        aria-label="Download PDF"
        title="Download as PDF"
      >
        <IconDownload size={16} />
        <span className="hidden sm:inline">Download PDF</span>
      </button>

      {/* ========== NAVIGATION DOTS ========== */}
      <nav
        className="no-print nav-dots-container fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-3 lg:flex"
        aria-label="Section navigation"
      >
        {SECTIONS.filter((s) => s !== "header").map((section) => (
          <button
            key={section}
            onClick={() => scrollToSection(section)}
            className={`nav-dot h-2.5 w-2.5 rounded-full bg-nav-dot ${
              activeNavSection === section ? "active" : ""
            }`}
            aria-label={`Go to ${SECTION_LABELS[section]}`}
            title={SECTION_LABELS[section]}
          />
        ))}
      </nav>

      {/* ========== RESUME PAPER ========== */}
      <main
        className={`mx-auto min-h-screen max-w-[820px] bg-card-bg px-4 py-8 shadow-lg transition-all duration-700 sm:px-8 sm:py-12 md:px-12 md:shadow-xl ${
          isLoaded ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
        }`}
      >
        <div className="flex flex-col gap-0">
          {/* ====== HEADER SECTION ====== */}
          <section
            id="header"
            ref={(el) => { sectionRefs.current["header"] = el; }}
            className="pb-8"
          >
            <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-start">
              {/* Profile Photo */}
              <div className="relative h-28 w-28 flex-shrink-0 overflow-hidden rounded-full ring-4 ring-accent/20 sm:h-32 sm:w-32">
                <Image
                  src={PROFILE_PHOTO}
                  alt="Younis Dany"
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 640px) 112px, 128px"
                />
              </div>

              {/* Name & Title */}
              <div className="flex-1 text-center sm:text-left">
                <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                  Younis Dany
                </h1>
                <p className="mt-1 text-base font-medium text-accent">
                  Web Developer &amp; Designer
                </p>

                {/* Contact Info */}
                <div className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm text-muted sm:justify-start">
                  <span className="inline-flex items-center gap-1.5">
                    <IconMail size={14} />
                    <a
                      href="mailto:Younisdany0@gmail.com"
                      className="transition-colors hover:text-accent"
                    >
                      Younisdany0@gmail.com
                    </a>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <IconPhone size={14} />
                    <a
                      href="tel:+967772670025"
                      className="transition-colors hover:text-accent"
                    >
                      +967 772 670 025
                    </a>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <IconLocation size={14} />
                    <span>Sana&apos;a, Yemen</span>
                  </span>
                </div>

                {/* Social Links */}
                <div className="mt-3 flex items-center justify-center gap-3 sm:justify-start">
                  {SOCIAL_LINKS.map((link) => (
                    <a
                      key={link.name}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="social-link text-muted-light hover:text-accent"
                      aria-label={link.name}
                      title={link.name}
                    >
                      {link.icon === "github" && <IconGitHub size={18} />}
                      {link.icon === "twitter" && <IconTwitter size={18} />}
                      {link.icon === "facebook" && <IconFacebook size={18} />}
                      {link.icon === "instagram" && (
                        <IconInstagram size={18} />
                      )}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Stats Bar */}
            <div className="mt-8 grid grid-cols-3 gap-3 sm:gap-4">
              {[
                {
                  value: "162+",
                  label: "Projects",
                  icon: <IconRocket size={16} />,
                },
                {
                  value: "3+",
                  label: "Years Exp.",
                  icon: <IconBriefcase size={16} />,
                },
                {
                  value: "514+",
                  label: "Contributions",
                  icon: <IconGitHub size={16} />,
                },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="stat-card flex flex-col items-center gap-1.5 rounded-xl border border-card-border bg-background px-4 py-4 text-center"
                >
                  <span className="text-muted-light">{stat.icon}</span>
                  <span className="text-xl font-bold text-foreground sm:text-2xl">
                    {stat.value}
                  </span>
                  <span className="text-xs font-medium text-muted">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Divider */}
          <div className="h-px bg-divider" />

          {/* ====== ABOUT ME SECTION ====== */}
          <section
            id="about"
            ref={(el) => { sectionRefs.current["about"] = el; }}
            className={`resume-section ${
              expandedSections.has("about") ? "expanded" : ""
            }`}
            onClick={() => toggleSection("about")}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <IconUser size={16} className="text-accent" />
                <h2 className="text-lg font-semibold text-foreground">
                  About Me
                </h2>
              </div>
              <div className="flex items-center gap-2">
                <button
                  className="info-trigger no-print"
                  onClick={(e) => toggleTooltip("about", e)}
                  aria-label="About section info"
                  title="More info"
                >
                  <IconInfo size={14} />
                </button>
                <span className="section-chevron text-muted-light">
                  {expandedSections.has("about") ? (
                    <IconChevronUp size={16} />
                  ) : (
                    <IconChevronDown size={16} />
                  )}
                </span>
              </div>
            </div>

            {/* Tooltip */}
            {activeTooltip === "about" && (
              <div
                className="no-print tooltip-overlay absolute right-4 top-2 z-20 sm:right-0"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="tooltip-content max-w-xs rounded-lg border border-card-border bg-tooltip-bg px-4 py-3 text-sm shadow-lg">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="font-medium text-tooltip-text">
                      Section Info
                    </span>
                    <button
                      onClick={closeTooltip}
                      className="text-tooltip-text/60 transition-colors hover:text-tooltip-text"
                    >
                      <IconX size={14} />
                    </button>
                  </div>
                  <p className="text-xs leading-relaxed text-tooltip-text/80">
                    {SECTION_INFO.about}
                  </p>
                </div>
              </div>
            )}

            <p className="mt-3 text-sm leading-relaxed text-muted">
              I&apos;m Younis Dany from Sana&apos;a, Yemen. I&apos;m
              passionate about programming and web development, with expertise
              in building modern, professional websites and optimizing user
              experience. I fell in love with programming and have continuously
              expanded my skill set across web technologies, database management,
              UI/UX design, and digital marketing. I strive to build things that
              make a difference.
            </p>

            {/* Expandable Detail */}
            <div
              className={`section-detail ${
                expandedSections.has("about") ? "open" : ""
              }`}
            >
              <div className="rounded-lg border border-card-border bg-background p-4">
                <h3 className="mb-2 text-sm font-semibold text-foreground">
                  What drives me
                </h3>
                <p className="text-sm leading-relaxed text-muted">
                  I believe great software is built at the intersection of
                  design and engineering. Every project I take on is an
                  opportunity to create something meaningful — something that
                  solves real problems and delivers exceptional experiences. With
                  162+ completed projects and a growing open-source presence, I
                  continuously push the boundaries of what&apos;s possible on
                  the web.
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {[
                    "Clean Code",
                    "Responsive Design",
                    "User Experience",
                    "Performance",
                    "Accessibility",
                  ].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-accent-light px-3 py-1 text-xs font-medium text-accent-text"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Print-only full content */}
            <div className="print-show hidden">
              <p className="mt-3 text-sm leading-relaxed text-gray-600">
                I believe great software is built at the intersection of design
                and engineering. With 162+ completed projects, I continuously
                push the boundaries of what&apos;s possible on the web. My
                approach emphasizes Clean Code, Responsive Design, User
                Experience, Performance, and Accessibility.
              </p>
            </div>
          </section>

          {/* Divider */}
          <div className="h-px bg-divider" />

          {/* ====== SKILLS SECTION ====== */}
          <section
            id="skills"
            ref={(el) => { sectionRefs.current["skills"] = el; }}
            className={`resume-section ${
              expandedSections.has("skills") ? "expanded" : ""
            }`}
            onClick={() => toggleSection("skills")}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <IconCode size={16} className="text-accent" />
                <h2 className="text-lg font-semibold text-foreground">
                  Skills
                </h2>
              </div>
              <div className="flex items-center gap-2">
                <button
                  className="info-trigger no-print"
                  onClick={(e) => toggleTooltip("skills", e)}
                  aria-label="Skills section info"
                  title="More info"
                >
                  <IconInfo size={14} />
                </button>
                <span className="section-chevron text-muted-light">
                  {expandedSections.has("skills") ? (
                    <IconChevronUp size={16} />
                  ) : (
                    <IconChevronDown size={16} />
                  )}
                </span>
              </div>
            </div>

            {/* Tooltip */}
            {activeTooltip === "skills" && (
              <div
                className="no-print tooltip-overlay absolute right-4 top-2 z-20 sm:right-0"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="tooltip-content max-w-xs rounded-lg border border-card-border bg-tooltip-bg px-4 py-3 text-sm shadow-lg">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="font-medium text-tooltip-text">
                      Section Info
                    </span>
                    <button
                      onClick={closeTooltip}
                      className="text-tooltip-text/60 transition-colors hover:text-tooltip-text"
                    >
                      <IconX size={14} />
                    </button>
                  </div>
                  <p className="text-xs leading-relaxed text-tooltip-text/80">
                    {SECTION_INFO.skills}
                  </p>
                </div>
              </div>
            )}

            {/* Skill Categories */}
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {SKILL_CATEGORIES.map((category) => (
                <div
                  key={category.title}
                  className="rounded-lg border border-card-border bg-background p-4"
                >
                  <div className="mb-3 flex items-center gap-2">
                    <span className="text-accent">
                      <SkillCategoryIcon icon={category.icon} />
                    </span>
                    <h3 className="text-sm font-semibold text-foreground">
                      {category.title}
                    </h3>
                  </div>
                  <div className="space-y-2.5">
                    {category.skills.map((skill) => (
                      <div key={skill.name}>
                        <div className="mb-1 flex items-center justify-between">
                          <span className="text-xs font-medium text-muted">
                            {skill.name}
                          </span>
                          <span className="text-xs text-muted-light">
                            {skill.level}%
                          </span>
                        </div>
                        <div className="skill-bar-bg">
                          <div
                            className="skill-bar-fill"
                            style={{
                              width: hoveredSkills.has(skill.name)
                                ? `${skill.level}%`
                                : expandedSections.has("skills")
                                ? `${skill.level}%`
                                : `${skill.level}%`,
                            }}
                            onMouseEnter={() => handleSkillHover(skill.name)}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Expandable Detail */}
            <div
              className={`section-detail ${
                expandedSections.has("skills") ? "open" : ""
              }`}
            >
              <div className="rounded-lg border border-card-border bg-background p-4">
                <h3 className="mb-2 text-sm font-semibold text-foreground">
                  Learning &amp; Growth
                </h3>
                <p className="text-sm leading-relaxed text-muted">
                  I&apos;m constantly expanding my skill set through hands-on
                  projects and staying up-to-date with the latest web
                  technologies. Currently exploring Next.js, TypeScript, and
                  advanced UI/UX patterns.
                </p>
              </div>
            </div>
          </section>

          {/* Divider */}
          <div className="h-px bg-divider" />

          {/* ====== PROJECTS SECTION ====== */}
          <section
            id="projects"
            ref={(el) => { sectionRefs.current["projects"] = el; }}
            className={`resume-section ${
              expandedSections.has("projects") ? "expanded" : ""
            }`}
            onClick={() => toggleSection("projects")}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <IconLayers size={16} className="text-accent" />
                <h2 className="text-lg font-semibold text-foreground">
                  Projects
                </h2>
                <span className="rounded-full bg-accent/10 px-2 py-0.5 text-xs font-medium text-accent">
                  {PROJECTS.length}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  className="info-trigger no-print"
                  onClick={(e) => toggleTooltip("projects", e)}
                  aria-label="Projects section info"
                  title="More info"
                >
                  <IconInfo size={14} />
                </button>
                <span className="section-chevron text-muted-light">
                  {expandedSections.has("projects") ? (
                    <IconChevronUp size={16} />
                  ) : (
                    <IconChevronDown size={16} />
                  )}
                </span>
              </div>
            </div>

            {/* Tooltip */}
            {activeTooltip === "projects" && (
              <div
                className="no-print tooltip-overlay absolute right-4 top-2 z-20 sm:right-0"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="tooltip-content max-w-xs rounded-lg border border-card-border bg-tooltip-bg px-4 py-3 text-sm shadow-lg">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="font-medium text-tooltip-text">
                      Section Info
                    </span>
                    <button
                      onClick={closeTooltip}
                      className="text-tooltip-text/60 transition-colors hover:text-tooltip-text"
                    >
                      <IconX size={14} />
                    </button>
                  </div>
                  <p className="text-xs leading-relaxed text-tooltip-text/80">
                    {SECTION_INFO.projects}
                  </p>
                </div>
              </div>
            )}

            {/* Project Cards */}
            <div
              className="mt-4 grid gap-3 sm:grid-cols-2"
              onClick={(e) => e.stopPropagation()}
            >
              {displayedProjects.map((project) => (
                <a
                  key={project.name}
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-card group flex flex-col gap-2 rounded-xl border border-card-border bg-background p-4"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h3 className="text-sm font-semibold text-foreground transition-colors group-hover:text-accent">
                          {project.name}
                        </h3>
                        <IconExternalLink size={12} className="text-muted-light transition-colors group-hover:text-accent" />
                      </div>
                      <div className="mt-1 flex items-center gap-2">
                        <span className="inline-flex items-center gap-1 text-xs text-muted-light">
                          <IconFolder size={12} />
                          {project.type}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs text-muted-light">
                          <IconCalendar size={12} />
                          {project.year}
                        </span>
                      </div>
                    </div>
                    {project.featured && (
                      <span className="rounded-full bg-accent/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-accent">
                        Featured
                      </span>
                    )}
                  </div>
                  <p className="text-xs leading-relaxed text-muted">
                    {project.description}
                  </p>
                </a>
              ))}
            </div>

            {/* Show More Button */}
            {!showAllProjects && hiddenCount > 0 && (
              <div
                className="no-print mt-3 flex justify-center"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  onClick={() => setShowAllProjects(true)}
                  className="text-xs font-medium text-accent transition-colors hover:text-accent-text"
                >
                  + Show {hiddenCount} more project
                  {hiddenCount > 1 ? "s" : ""}
                </button>
              </div>
            )}
            {showAllProjects && (
              <div
                className="no-print mt-3 flex justify-center"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  onClick={() => setShowAllProjects(false)}
                  className="text-xs font-medium text-accent transition-colors hover:text-accent-text"
                >
                  Show less
                </button>
              </div>
            )}

            {/* Expandable Detail */}
            <div
              className={`section-detail ${
                expandedSections.has("projects") ? "open" : ""
              }`}
            >
              <div className="rounded-lg border border-card-border bg-background p-4">
                <h3 className="mb-2 text-sm font-semibold text-foreground">
                  Project Highlights
                </h3>
                <p className="text-sm leading-relaxed text-muted">
                  Each project represents a unique challenge solved with clean
                  code and thoughtful design. From e-commerce platforms to
                  interactive games and AI-powered tools, the portfolio
                  demonstrates versatility across different domains and
                  technologies.
                </p>
                <div className="mt-3 grid grid-cols-3 gap-2">
                  {[
                    { label: "Web Apps", count: "6+" },
                    { label: "Mobile Apps", count: "2+" },
                    { label: "E-Commerce", count: "1+" },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="rounded-lg bg-accent/5 p-2 text-center"
                    >
                      <span className="text-sm font-bold text-accent">
                        {item.count}
                      </span>
                      <p className="text-[10px] text-muted">{item.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Divider */}
          <div className="h-px bg-divider" />

          {/* ====== EXPERIENCE SECTION ====== */}
          <section
            id="experience"
            ref={(el) => { sectionRefs.current["experience"] = el; }}
            className={`resume-section ${
              expandedSections.has("experience") ? "expanded" : ""
            }`}
            onClick={() => toggleSection("experience")}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <IconBriefcase size={16} className="text-accent" />
                <h2 className="text-lg font-semibold text-foreground">
                  Experience
                </h2>
              </div>
              <div className="flex items-center gap-2">
                <button
                  className="info-trigger no-print"
                  onClick={(e) => toggleTooltip("experience", e)}
                  aria-label="Experience section info"
                  title="More info"
                >
                  <IconInfo size={14} />
                </button>
                <span className="section-chevron text-muted-light">
                  {expandedSections.has("experience") ? (
                    <IconChevronUp size={16} />
                  ) : (
                    <IconChevronDown size={16} />
                  )}
                </span>
              </div>
            </div>

            {/* Tooltip */}
            {activeTooltip === "experience" && (
              <div
                className="no-print tooltip-overlay absolute right-4 top-2 z-20 sm:right-0"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="tooltip-content max-w-xs rounded-lg border border-card-border bg-tooltip-bg px-4 py-3 text-sm shadow-lg">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="font-medium text-tooltip-text">
                      Section Info
                    </span>
                    <button
                      onClick={closeTooltip}
                      className="text-tooltip-text/60 transition-colors hover:text-tooltip-text"
                    >
                      <IconX size={14} />
                    </button>
                  </div>
                  <p className="text-xs leading-relaxed text-tooltip-text/80">
                    {SECTION_INFO.experience}
                  </p>
                </div>
              </div>
            )}

            {/* Timeline */}
            <div className="relative mt-4 space-y-6 pl-6">
              {/* Timeline line */}
              <div className="timeline-line" />

              {EXPERIENCE.map((exp, index) => (
                <div key={index} className="timeline-item relative">
                  {/* Timeline dot */}
                  <div className="absolute -left-6 top-0">
                    <div className="timeline-dot" />
                  </div>

                  <div className="rounded-lg border border-card-border bg-background p-4">
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <h3 className="text-sm font-semibold text-foreground">
                          {exp.title}
                        </h3>
                        <p className="text-xs text-muted">{exp.company}</p>
                      </div>
                      <span className="text-xs font-medium text-accent">
                        {exp.period}
                      </span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-muted">
                      {exp.description}
                    </p>

                    {/* Expandable details */}
                    <div
                      className={`section-detail ${
                        expandedSections.has("experience") ? "open" : ""
                      }`}
                    >
                      <ul className="ml-4 list-disc space-y-1">
                        {exp.details.map((detail, i) => (
                          <li key={i} className="text-xs text-muted">
                            {detail}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Print details */}
                    <ul className="print-show mt-2 ml-4 hidden list-disc space-y-1">
                      {exp.details.map((detail, i) => (
                        <li key={i} className="text-xs text-gray-600">
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Divider */}
          <div className="h-px bg-divider" />

          {/* ====== EDUCATION SECTION ====== */}
          <section
            id="education"
            ref={(el) => { sectionRefs.current["education"] = el; }}
            className={`resume-section ${
              expandedSections.has("education") ? "expanded" : ""
            }`}
            onClick={() => toggleSection("education")}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <IconGraduationCap size={16} className="text-accent" />
                <h2 className="text-lg font-semibold text-foreground">
                  Education
                </h2>
              </div>
              <div className="flex items-center gap-2">
                <button
                  className="info-trigger no-print"
                  onClick={(e) => toggleTooltip("education", e)}
                  aria-label="Education section info"
                  title="More info"
                >
                  <IconInfo size={14} />
                </button>
                <span className="section-chevron text-muted-light">
                  {expandedSections.has("education") ? (
                    <IconChevronUp size={16} />
                  ) : (
                    <IconChevronDown size={16} />
                  )}
                </span>
              </div>
            </div>

            {/* Tooltip */}
            {activeTooltip === "education" && (
              <div
                className="no-print tooltip-overlay absolute right-4 top-2 z-20 sm:right-0"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="tooltip-content max-w-xs rounded-lg border border-card-border bg-tooltip-bg px-4 py-3 text-sm shadow-lg">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="font-medium text-tooltip-text">
                      Section Info
                    </span>
                    <button
                      onClick={closeTooltip}
                      className="text-tooltip-text/60 transition-colors hover:text-tooltip-text"
                    >
                      <IconX size={14} />
                    </button>
                  </div>
                  <p className="text-xs leading-relaxed text-tooltip-text/80">
                    {SECTION_INFO.education}
                  </p>
                </div>
              </div>
            )}

            <div className="mt-4 rounded-lg border border-card-border bg-background p-5">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent">
                  <IconGraduationCap size={20} />
                </div>
                <div className="flex-1">
                  <h3 className="text-sm font-semibold text-foreground">
                    Self-taught Developer
                  </h3>
                  <p className="text-xs text-muted">Continuous Learning</p>
                  <p className="mt-2 text-xs leading-relaxed text-muted">
                    Continuously learning through online courses, open-source
                    contributions, and hands-on project building. Focus on modern
                    web technologies and software engineering best practices.
                  </p>

                  {/* Expandable Detail */}
                  <div
                    className={`section-detail ${
                      expandedSections.has("education") ? "open" : ""
                    }`}
                  >
                    <div className="mt-3 flex flex-wrap gap-2">
                      {[
                        "Online Courses",
                        "Open Source",
                        "Documentation",
                        "Community",
                        "Pair Programming",
                      ].map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-accent-light px-2.5 py-1 text-[10px] font-medium text-accent-text"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Divider */}
          <div className="h-px bg-divider" />

          {/* ====== LINKS SECTION ====== */}
          <section
            id="links"
            ref={(el) => { sectionRefs.current["links"] = el; }}
            className={`resume-section ${
              expandedSections.has("links") ? "expanded" : ""
            }`}
            onClick={() => toggleSection("links")}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <IconLink size={16} className="text-accent" />
                <h2 className="text-lg font-semibold text-foreground">
                  Links &amp; Portfolio
                </h2>
              </div>
              <div className="flex items-center gap-2">
                <button
                  className="info-trigger no-print"
                  onClick={(e) => toggleTooltip("links", e)}
                  aria-label="Links section info"
                  title="More info"
                >
                  <IconInfo size={14} />
                </button>
                <span className="section-chevron text-muted-light">
                  {expandedSections.has("links") ? (
                    <IconChevronUp size={16} />
                  ) : (
                    <IconChevronDown size={16} />
                  )}
                </span>
              </div>
            </div>

            {/* Tooltip */}
            {activeTooltip === "links" && (
              <div
                className="no-print tooltip-overlay absolute right-4 top-2 z-20 sm:right-0"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="tooltip-content max-w-xs rounded-lg border border-card-border bg-tooltip-bg px-4 py-3 text-sm shadow-lg">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="font-medium text-tooltip-text">
                      Section Info
                    </span>
                    <button
                      onClick={closeTooltip}
                      className="text-tooltip-text/60 transition-colors hover:text-tooltip-text"
                    >
                      <IconX size={14} />
                    </button>
                  </div>
                  <p className="text-xs leading-relaxed text-tooltip-text/80">
                    {SECTION_INFO.links}
                  </p>
                </div>
              </div>
            )}

            {/* Social Links Grid */}
            <div
              className="mt-4 grid gap-2 sm:grid-cols-2"
              onClick={(e) => e.stopPropagation()}
            >
              {SOCIAL_LINKS.map((link) => (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-lg border border-card-border bg-background px-4 py-3 transition-all hover:border-accent/30 hover:bg-section-hover"
                >
                  <span className="text-muted-light">
                    {link.icon === "github" && <IconGitHub size={18} />}
                    {link.icon === "twitter" && <IconTwitter size={18} />}
                    {link.icon === "facebook" && <IconFacebook size={18} />}
                    {link.icon === "instagram" && (
                      <IconInstagram size={18} />
                    )}
                  </span>
                  <span className="flex-1 text-sm font-medium text-foreground">
                    {link.name}
                  </span>
                  <IconExternalLink size={12} className="text-muted-light" />
                </a>
              ))}
            </div>

            {/* Portfolio Links */}
            <div
              className="mt-3 grid gap-2 sm:grid-cols-2"
              onClick={(e) => e.stopPropagation()}
            >
              {PORTFOLIO_LINKS.map((link) => (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-lg border border-accent/20 bg-accent/5 px-4 py-3 transition-all hover:bg-accent/10"
                >
                  <IconGlobe size={16} className="text-accent" />
                  <span className="flex-1 text-sm font-medium text-foreground">
                    {link.name}
                  </span>
                  <IconExternalLink size={12} className="text-accent" />
                </a>
              ))}
            </div>

            {/* Contact Links */}
            <div
              className="mt-3 flex flex-col gap-2 sm:flex-row"
              onClick={(e) => e.stopPropagation()}
            >
              <a
                href="mailto:Younisdany0@gmail.com"
                className="flex flex-1 items-center gap-3 rounded-lg border border-card-border bg-background px-4 py-3 transition-all hover:border-accent/30 hover:bg-section-hover"
              >
                <IconMail size={16} className="text-muted-light" />
                <span className="text-sm text-foreground">
                  Younisdany0@gmail.com
                </span>
              </a>
              <a
                href="tel:+967772670025"
                className="flex flex-1 items-center gap-3 rounded-lg border border-card-border bg-background px-4 py-3 transition-all hover:border-accent/30 hover:bg-section-hover"
              >
                <IconPhone size={16} className="text-muted-light" />
                <span className="text-sm text-foreground">
                  +967 772 670 025
                </span>
              </a>
            </div>
          </section>

          {/* ====== FOOTER ====== */}
          <footer className="pt-6 text-center">
            <div className="h-px bg-divider mb-6" />
            <p className="text-xs text-muted-light">
              Built with passion by{" "}
              <span className="font-medium text-foreground">
                Younis Dany
              </span>{" "}
              &middot; Last updated 2025
            </p>
          </footer>
        </div>
      </main>
    </div>
  );
}
