/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Skill, SkillTag } from '../types';

export const skills: Skill[] = [
  // Frontend
  {
    id: "react",
    name: "React 19 & Next.js",
    icon: "Layout",
    percentage: 95,
    description: "Highly componentized workflows, custom state engines, suspense patterns, and responsive routing.",
    category: "frontend"
  },
  {
    id: "typescript",
    name: "TypeScript & ESNext",
    icon: "Code",
    percentage: 90,
    description: "Generics, type safety assertions, design patterns, and asynchronous promise-chain compilation.",
    category: "frontend"
  },
  {
    id: "tailwind",
    name: "Tailwind CSS & Motion",
    icon: "Palette",
    percentage: 95,
    description: "Utility frameworks, custom layout triggers, smooth transforms, and hardware-accelerated animations.",
    category: "frontend"
  },
  
  // Backend
  {
    id: "nodejs",
    name: "Node.js & Express",
    icon: "Cpu",
    percentage: 85,
    description: "RESTful API routes, asynchronous file streams, event queues, and route middleware logic.",
    category: "backend"
  },
  {
    id: "graphql",
    name: "GraphQL & WebSockets",
    icon: "Activity",
    percentage: 80,
    description: "Real-time subscriptions, query optimizing, custom schemas, and lightweight communication.",
    category: "backend"
  },

  // Tools & Design
  {
    id: "figma",
    name: "Figma UI/UX Design",
    icon: "Layers",
    percentage: 85,
    description: "Advanced token usage, component properties, responsive layouts, and modern wireframing principles.",
    category: "design"
  },
  {
    id: "git",
    name: "Git & CI/CD Pipelines",
    icon: "GitBranch",
    percentage: 88,
    description: "Version branch control, merging strategies, automated testing workflows, and deployment configs.",
    category: "tools"
  }
];

export const skillTags: SkillTag[] = [
  { id: "t1", name: "Redux Toolkit", category: "frontend" },
  { id: "t2", name: "Zustand State", category: "frontend" },
  { id: "t3", name: "Vite Bundler", category: "tools" },
  { id: "t4", name: "PostgreSQL", category: "backend" },
  { id: "t5", name: "MongoDB", category: "backend" },
  { id: "t6", name: "REST APIs", category: "backend" },
  { id: "t7", name: "WCAG Accessibility", category: "design" },
  { id: "t8", name: "Framer Motion", category: "frontend" },
  { id: "t9", name: "Responsive Systems", category: "design" },
  { id: "t10", name: "Jest & Vitest", category: "tools" }
];
