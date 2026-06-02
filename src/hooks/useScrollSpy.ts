/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';

export function useScrollSpy(selectors: string[], options?: IntersectionObserverInit): string {
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    if (typeof window === 'undefined' || !window.IntersectionObserver) return;

    const elements = selectors
      .map(id => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    const visibleSections: Record<string, boolean> = {};

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          visibleSections[entry.target.id] = entry.isIntersecting;
        });

        // Find the first visible section from the top
        const activeSection = selectors.find(id => visibleSections[id]);
        if (activeSection) {
          setActiveId(activeSection);
        }
      },
      {
        rootMargin: '-20% 0px -60% 0px', // focused toward standard reading viewport center
        threshold: 0,
        ...options
      }
    );

    elements.forEach(el => observer.observe(el));

    // Fallback: If scrolled to the absolute bottom of the page, select the last section
    const handleScroll = () => {
      const isAtBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 10;
      if (isAtBottom && selectors.length > 0) {
        setActiveId(selectors[selectors.length - 1]);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      elements.forEach(el => observer.unobserve(el));
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
    };
  }, [selectors, options]);

  return activeId || selectors[0] || '';
}
