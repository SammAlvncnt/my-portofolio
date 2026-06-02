/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type ProjectCategory = 'web' | 'mobile' | 'ui-ux' | 'all';

export interface TechTag {
  name: string;
  color?: string;
}

export interface Project {
  id: string;
  title: string;
  shortDescription: string;
  longDescription: string;
  thumbnail: string;         // path/URL to thumbnail image
  screenshots: string[];     // screenshot gallery for modals
  category: 'web' | 'mobile' | 'ui-ux';
  tags: string[];
  challenges: string;
  demoUrl?: string;          // optional demo URL
  repoUrl?: string;          // optional repo URL
  featured: boolean;
}

export type SkillCategory = 'frontend' | 'backend' | 'tools' | 'design';

export interface Skill {
  id: string;
  name: string;
  icon: string;              // icon name or SVG path / illustration
  percentage: number;        // skill level (0 - 100)
  description: string;       // tooltip description
  category: SkillCategory;
}

export interface SkillTag {
  id: string;
  name: string;
  category: SkillCategory;
}

export type EntryType = 'work' | 'education';

export interface ExperienceEntry {
  id: string;
  type: EntryType;
  position: string;          // Position title or Degree
  institution: string;       // Company or School name
  logo: string;              // Optional logo text/icon
  startDate: string;         // YYYY-MM or Year
  endDate: string;           // YYYY-MM or "Present" or Year
  description: string;
  achievements?: string[];
}

export interface SocialLink {
  platform: 'github' | 'linkedin' | 'twitter' | 'instagram' | 'email';
  url: string;
  icon: string;
}

export interface PersonalInfo {
  name: string;
  tagline: string;
  bio: string;
  roles: string[];           // for Hero Section typewriter text
  profilePhoto: string;
  cvPath: string;
  stats: { label: string; value: number; suffix?: string }[];
  socialLinks: SocialLink[];
}

export type Theme = 'dark' | 'light';

export interface Toast {
  id: string;
  message: string;
  type: 'success' | 'error';
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}
