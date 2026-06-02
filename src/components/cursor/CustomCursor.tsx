/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { useCursorContext } from '../../context/CursorContext';

export const CustomCursor: React.FC = () => {
  const { isHovering, isClicking } = useCursorContext();
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [trail, setTrail] = useState({ x: -100, y: -100 });
  const [isVisible, setIsVisible] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    // 1. Detect if desktop & non-touch device
    const checkDevice = () => {
      const touchCapable =
        'ontouchstart' in window ||
        navigator.maxTouchPoints > 0 ||
        (window.matchMedia && window.matchMedia('(any-pointer: coarse)').matches);
      
      const desktopWidth = window.innerWidth >= 768;
      
      setIsDesktop(desktopWidth && !touchCapable);
    };

    checkDevice();
    window.addEventListener('resize', checkDevice);

    return () => {
      window.removeEventListener('resize', checkDevice);
    };
  }, []);

  useEffect(() => {
    if (!isDesktop) {
      document.body.style.cursor = '';
      return;
    }

    // Hide normal cursor
    document.body.style.cursor = 'none';

    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      setIsVisible(true);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      document.body.style.cursor = '';
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [isDesktop]);

  // Trail physics animation loop
  useEffect(() => {
    if (!isDesktop || !isVisible) return;

    let animFrameId: number;
    
    const updateTrail = () => {
      setTrail(prev => {
        // Linear interpolation for smoothing trigger trail
        const ease = 0.15; // smoothness factor
        const dx = position.x - prev.x;
        const dy = position.y - prev.y;
        
        return {
          x: prev.x + dx * ease,
          y: prev.y + dy * ease
        };
      });

      animFrameId = requestAnimationFrame(updateTrail);
    };

    animFrameId = requestAnimationFrame(updateTrail);

    return () => {
      cancelAnimationFrame(animFrameId);
    };
  }, [position, isDesktop, isVisible]);

  if (!isDesktop || !isVisible) return null;

  return (
    <>
      {/* Center Small Dot */}
      <div
        className={`fixed top-0 left-0 w-2 h-2 rounded-full bg-indigo-600 dark:bg-indigo-400 pointer-events-none z-55 -translate-x-1/2 -translate-y-1/2 transition-transform duration-100 mix-blend-difference ${
          isClicking ? 'scale-75' : 'scale-100'
        }`}
        style={{ left: `${position.x}px`, top: `${position.y}px` }}
      />

      {/* Trailing Outer Ring */}
      <div
        className={`fixed top-0 left-0 rounded-full border border-indigo-500/70 pointer-events-none z-55 -translate-x-1/2 -translate-y-1/2 transition-all duration-300 ease-out mix-blend-difference ${
          isClicking ? 'w-10 h-10 border-indigo-400 bg-indigo-500/10' :
          isHovering ? 'w-14 h-14 border-indigo-400 bg-indigo-500/10' : 'w-7 h-7'
        }`}
        style={{ left: `${trail.x}px`, top: `${trail.y}px` }}
      />
    </>
  );
};
