export interface Achievement {
  id: string;
  label: string;
  value: string;
  icon: string; // Clock, Briefcase, Smile, CheckCircle, etc.
}

export interface Project {
  id: string;
  title: string;
  slogan: string;
  description: string;
  features: string[];
  techTags: string[];
  colorTheme: string; // construction, paint, elearning, custom gradient
  demoUrl?: string;
  githubUrl?: string;
  imageUrl?: string;
}

export interface SkillItem {
  name: string;
  iconName: string; // HTML5, CSS3, JavaScript, React, Tailwind, Node, etc.
}

export interface SkillCategory {
  title: string;
  skills: SkillItem[];
}

export interface ContactInfo {
  fullName: string;
  email: string;
  address: string;
  availability: string;
}

export interface PortfolioData {
  name: string;
  jobTitle: string;
  focusTitle: string; // e.g., Chuyên React & Node.js
  bio: string;
  socials: {
    github: string;
    linkedin: string;
    facebook: string;
    email: string;
  };
  achievements: Achievement[];
  projects: Project[];
  skillCategories: SkillCategory[];
  contactInfo: ContactInfo;
}
