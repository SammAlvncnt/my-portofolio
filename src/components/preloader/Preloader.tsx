/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';

interface PreloaderProps {
  onComplete: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [isDone, setIsDone] = useState(false);
  const [isSlow, setIsSlow] = useState(false);

  useEffect(() => {
    // 1. Check session storage to see if preloader has already run once this session
    const hasShown = sessionStorage.getItem('portfolio-preloader-shown');
    if (hasShown === 'true') {
      onComplete();
      return;
    }

    // 2. Animate the progress bar smoothly
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        // Speed up progress as it goes
        const increment = Math.floor(Math.random() * 12) + 4;
        return Math.min(prev + increment, 100);
      });
    }, 120);

    // 3. Fallback alert for slow networks (8 seconds limit)
    const slowTimeout = setTimeout(() => {
      setIsSlow(true);
    }, 8000);

    return () => {
      clearInterval(interval);
      clearTimeout(slowTimeout);
    };
  }, [onComplete]);

  useEffect(() => {
    if (progress === 100) {
      // Small delay for the user to see full bar, then start exit transition
      const timeout = setTimeout(() => {
        setIsDone(true);
        // Save session state
        sessionStorage.setItem('portfolio-preloader-shown', 'true');
        // Complete preloading after exit animation completes (800ms)
        const completeTimeout = setTimeout(() => {
          onComplete();
        }, 800);
        return () => clearTimeout(completeTimeout);
      }, 500);

      return () => clearTimeout(timeout);
    }
  }, [progress, onComplete]);

  // If already shown in session, render an empty div that will quickly unmount
  const hasShown = sessionStorage.getItem('portfolio-preloader-shown');
  if (hasShown === 'true') {
    return null;
  }

  return (
    <div
      className={`fixed inset-0 z-55 flex flex-col items-center justify-center bg-zinc-950 text-white transition-transform duration-800 ease-in-out ${
        isDone ? '-translate-y-full' : 'translate-y-0'
      }`}
    >
      <div className="flex flex-col items-center max-w-sm w-full px-6 text-center">
        {/* Animated Creative Logo */}
        <div className="mb-8 relative flex items-center justify-center">
          <div className="w-16 h-16 border-t-2 border-indigo-500 rounded-full animate-spin duration-3000" />
          <span className="absolute text-2xl font-bold font-display tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-violet-400">
            AV
          </span>
        </div>

        {/* Brand Name */}
        <h1 className="text-xl font-bold tracking-widest uppercase font-display mb-2 text-zinc-100">
          ALVIN VINCENT
        </h1>
        <p className="text-xs tracking-wider text-zinc-400 mb-6 uppercase font-mono">
          {isSlow ? "Connecting securely..." : "Initializing Architect Portfolio"}
        </p>

        {/* Progress Bar Container */}
        <div className="relative w-full h-[3px] bg-zinc-800 rounded-full overflow-hidden mb-3">
          <div
            className="absolute top-0 left-0 h-full bg-gradient-to-r from-indigo-500 to-violet-500 transition-all duration-300 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Progress value */}
        <div className="flex justify-between w-full text-[10px] font-mono text-zinc-500">
          <span>BUFFERS_LOADED</span>
          <span className="text-indigo-400 font-semibold">{progress}%</span>
        </div>

        {/* Slow Network warning */}
        {isSlow && (
          <p className="mt-6 text-xs text-amber-400 animate-pulse font-mono">
            Loading taking longer than expected. Please wait...
          </p>
        )}
      </div>
    </div>
  );
};
