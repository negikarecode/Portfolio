export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

export interface ProjectTerminalSpec {
  windowLabel?: string;
  metrics: string[];
  pipeline: string;
}

export interface Project {
  id: string;
  title: string;
  tag: string;
  subtitle: string;
  role: string;
  period: string;
  goal: string;
  solution: string;
  bullets: string[];
  techStack: string[];
  links?: {
    demo?: string;
    code?: string;
  };
  terminalSpec?: ProjectTerminalSpec;
  screenshots?: ProjectScreenshot[];
  isFlagship?: boolean;
  isShopifyStore?: boolean;
  nextImprovement?: string;
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  duration?: string;
  location: string;
  category: 'engineering' | 'operations';
  description: string;
  bullets: string[];
  techStack: string[];
  badgeColor: 'yellow' | 'mint' | 'pink' | 'sky';
}

export interface EducationItem {
  school: string;
  degree: string;
  period: string;
  location: string;
  details: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  year?: string;
  credentialUrl?: string;
  certificatePdfUrl?: string;
  topicsCovered: string[];
}

export type ToolIconType =
  | 'react'
  | 'python'
  | 'typescript'
  | 'nodejs'
  | 'cpp'
  | 'sql'
  | 'bash'
  | 'fastapi'
  | 'express'
  | 'websockets'
  | 'api'
  | 'django'
  | 'sqlalchemy'
  | 'nextjs'
  | 'postgresql'
  | 'redis'
  | 'mysql'
  | 'docker'
  | 'nginx'
  | 'prometheus'
  | 'grafana'
  | 'linux'
  | 'git'
  | 'javascript'
  | 'shopify'
  | 'html'
  | 'tailwind'
  | 'vscode';

export interface SkillItem {
  name: string;
  tagColor: 'yellow' | 'mint' | 'pink' | 'sky' | 'lavender';
  iconType: ToolIconType;
}

export interface SkillCategory {
  title: string;
  skills: SkillItem[];
}

export interface PortfolioData {
  personal: {
    name: string;
    firstName: string;
    lastName: string;
    title: string;
    positioning: string;
    availability: string;
    location: string;
    email: string;
    social: {
      github: string;
      githubDisplay: string;
      linkedin: string;
      linkedinDisplay: string;
    };
    bio: {
      headline: string;
      short: string;
      paragraphs: string[];
    };
    resumePdfUrl: string;
  };
  experiences: ExperienceItem[];
  projects: Project[];
  skills: SkillCategory[];
  education: EducationItem[];
  certifications: CertificationItem[];
}
