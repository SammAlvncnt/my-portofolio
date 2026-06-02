/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ExperienceEntry } from '../types';

export const experiences: ExperienceEntry[] = [
  {
    id: "exp-1",
    type: "work",
    position: "Senior Full Stack Architect",
    institution: "Stellar Cloud Systems",
    logo: "S",
    startDate: "2024-03",
    endDate: "Present",
    description: "Architecting high-concurrency micro-frontends with React 19 and custom Tailwind designs. Leading a team of 4 engineers to rebuild headless dashboards that lowered TTFB by 42%.",
    achievements: [
      "Designed and deployed a core web bundler layout resulting in 30% reduction in production asset payloads.",
      "Established strict WCAG AA standards audit checklists across 3 primary client systems.",
      "Integrated secure third-party gateway architectures resulting in seamless subscription processing."
    ]
  },
  {
    id: "exp-2",
    type: "work",
    position: "Frontend UI/UX Specialist",
    institution: "Digital Vision Studio",
    logo: "D",
    startDate: "2022-05",
    endDate: "2024-02",
    description: "Developed gorgeous immersive interfaces utilizing advanced CSS Custom Properties and frame-rate stable Canvas systems. Collaborated heavily with design leads to transition static Figma frames to live component structures.",
    achievements: [
      "Developed highly polished product filtering galleries utilizing fluid motion transitions.",
      "Configured robust localized SEO modules increasing organic Google and Bing traffic by 25%.",
      "Crafted an in-house accessible toolkit widely consumed across 10 separate company portfolios."
    ]
  },
  {
    id: "exp-3",
    type: "education",
    position: "B.S. in Computer Science & Interactive Media",
    institution: "Apex Technical University",
    logo: "A",
    startDate: "2018-09",
    endDate: "2022-04",
    description: "Graduated with honors. Specialized in human-computer-interaction (HCI), vector physics engines, discrete structures, database engines, and software engineering methodologies.",
    achievements: [
      "Published a state-of-the-art interactive graphics project exploring 60fps web browser fluid canvas simulations.",
      "Won the regional Creative Architecture Tech Hackathon with a responsive personal finance visualizer model."
    ]
  }
];
