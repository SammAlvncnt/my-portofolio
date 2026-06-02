/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { PersonalInfo } from '../types';

export const personalInfo: PersonalInfo = {
  name: "Alvin Vincent",
  tagline: "Building high-performance interactive architectures with pixel-perfect modern designs.",
  bio: "I am a Full Stack Developer and Creative Designer passionate about creating web applications that are as beautiful as they are technically optimized. With 4+ years of experience in JavaScript/TypeScript ecosystems, I specialize in React, Node.js, and immersive user interfaces. I love bridge-building: connecting complex backend architectures with smooth, animated frontend presentations.",
  roles: [
    "Full Stack Developer",
    "UI/UX Visual Designer",
    "Creative Technical Architect",
    "TypeScript Specialist"
  ],
  profilePhoto: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=600&h=600", // fallback premium photo from Unsplash
  cvPath: "#", // will trigger direct download helper mock or custom pdf
  stats: [
    { label: "Years Experience", value: 4, suffix: "+" },
    { label: "Completed Projects", value: 24, suffix: "" },
    { label: "Happy Clients", value: 12, suffix: "+" },
    { label: "Coffee Consumed", value: 320, suffix: "L" }
  ],
  socialLinks: [
    {
      platform: "github",
      url: "https://github.com",
      icon: "Github"
    },
    {
      platform: "linkedin",
      url: "https://linkedin.com",
      icon: "Linkedin"
    },
    {
      platform: "twitter",
      url: "https://twitter.com",
      icon: "Twitter"
    },
    {
      platform: "instagram",
      url: "https://instagram.com",
      icon: "Instagram"
    }
  ]
};
