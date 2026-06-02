/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Project } from '../types';

export const projects: Project[] = [
  {
    id: "vortex-commerce",
    title: "Vortex E-Commerce Engine",
    shortDescription: "A high-performance storefront with headless commerce architecture, sub-second pageloads, and fluid micro-interactions.",
    longDescription: "Vortex is a premium, headless e-commerce engineering showcase. It handles heavy catalog sorting, complex filter states, and cart updates with zero delay. It utilizes smart caching structures, edge computing, and custom animations to optimize user conversion rates.",
    thumbnail: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800&h=500",
    screenshots: [
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800&h=500",
      "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&q=80&w=800&h=500",
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800&h=500"
    ],
    category: "web",
    tags: ["React 19", "Typescript", "Tailwind 4", "Vite", "Motion"],
    challenges: "Handling persistent cart reconciliation while preserving layout transitions and keeping Bundle sizes below 150kb. Resolved by fine-grained code splitting and using standard local triggers for cart storage.",
    demoUrl: "https://example.com/vortex",
    repoUrl: "https://github.com/example/vortex-commerce",
    featured: true
  },
  {
    id: "nexus-tracker",
    title: "Nexus Finance Mobile Dashboard",
    shortDescription: "Biometric secure mobile financial manager providing smart analytics and automatic categorizations.",
    longDescription: "Nexus Finance is a responsive mobile-first dashboard aimed at personal wealth tracking. Written primarily to demonstrate mobile UX, it features touch-friendly slider components, beautiful responsive pie charts, and smart interactive transaction list filtering.",
    thumbnail: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=800&h=500",
    screenshots: [
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=800&h=500",
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800&h=500"
    ],
    category: "mobile",
    tags: ["React 19", "Tailwind Native", "Spring Hooks", "D3 Charts"],
    challenges: "Building highly performing charts that compile safely on mobile web browsers without layout shifts. Fixed by wrapping chart containers in ResizeObserver hooks that auto-scale responsive elements.",
    demoUrl: "https://example.com/nexus",
    repoUrl: "https://github.com/example/nexus-tracker",
    featured: true
  },
  {
    id: "stellar-ui",
    title: "Stellar Design System",
    shortDescription: "A geometric, high-contrast, accessible system built purely around utility guidelines & WCAG AA standards.",
    longDescription: "Stellar UI is an enterprise-ready design system specifying fine typographic pairings, micro-vibrancy layouts, accessible focus boundaries, and smooth CSS custom animations. Built to serve fast prototyping needs with precise customizability.",
    thumbnail: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&q=80&w=800&h=500",
    screenshots: [
      "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&q=80&w=800&h=500",
      "https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&q=80&w=800&h=500"
    ],
    category: "ui-ux",
    tags: ["Figma Tokenize", "CSS Variables", "Tailwind CSS", "Semantic HTML"],
    challenges: "Ensuring dark and light theme variations maintain WCAG AA standard 4.5:1 color contrast ratio. Resolved by establishing a token validator that audits output contrast dynamically.",
    repoUrl: "https://github.com/example/stellar-ui",
    featured: false
  },
  {
    id: "cosmic-canvas",
    title: "Cosmic Particles Simulator",
    shortDescription: "Interactive custom canvas application demonstrating fluid mechanical simulations and vector-applied forces.",
    longDescription: "A creative programming exercise demonstrating vector simulations, particle clustering, and parallax layout backdrops. High-performance canvas renders up to 5,000 active particles smoothly at 60 FPS under mouse interaction dynamics.",
    thumbnail: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&q=80&w=800&h=500",
    screenshots: [
      "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&q=80&w=800&h=500"
    ],
    category: "web",
    tags: ["HTML5 Canvas", "Vector Physics", "Math Modules", "Vite JS"],
    challenges: "Managing mouse position variables and collision states at scale without causing frame-rate drops. Handled using spatial partitioning grids and debouncing mouse-move events.",
    demoUrl: "https://example.com/cosmic",
    repoUrl: "https://github.com/example/cosmic-canvas",
    featured: true
  }
];
