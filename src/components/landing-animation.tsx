"use client";

import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

interface LandingAnimationProps {
  onAnimationComplete: () => void;
}

const LandingAnimation = ({ onAnimationComplete }: LandingAnimationProps) => {
  const [startAnimation, setStartAnimation] = useState(false);
  const [splitAnimation, setSplitAnimation] = useState(false);
  const [hideAnimation, setHideAnimation] = useState(false);

  useEffect(() => {
    // Start initial fade-in
    const startTimer = setTimeout(() => setStartAnimation(true), 100);

    // Trigger the split animation after 3 seconds
    const splitTimer = setTimeout(() => {
      setSplitAnimation(true);
    }, 3000);

    // Mark animation as complete for the main page to fade in
    const completeTimer = setTimeout(() => {
      onAnimationComplete();
      // Hide the animation component from the layout after it has finished
      const hideTimer = setTimeout(() => setHideAnimation(true), 1500); // 1s for split + 0.5s for fade-out
      return () => clearTimeout(hideTimer);
    }, 3000); // Animation starts completing at the same time as split

    return () => {
      clearTimeout(startTimer);
      clearTimeout(splitTimer);
      clearTimeout(completeTimer);
    };
  }, [onAnimationComplete]);

  if (hideAnimation) {
    return null;
  }

  const text = "COUPIFY";

  return (
    <div
      className={cn(
        "absolute inset-0 flex items-center justify-center bg-background z-50 transition-opacity duration-500",
        splitAnimation ? 'opacity-0' : 'opacity-100',
      )}
    >
      <div className={cn(
          "font-headline text-8xl md:text-[20vw] font-black tracking-wider text-primary",
          "transition-opacity duration-500",
          startAnimation ? "opacity-100" : "opacity-0"
        )}>
        <div className="relative">
          {/* Left half */}
          <div
            className={cn(
              "absolute top-1/2 left-0 -translate-y-1/2 w-full h-full",
              "clip-path-left",
              splitAnimation && "animate-slide-out-left"
            )}
          >
            {text}
          </div>
          {/* Right half */}
          <div
            className={cn(
              "absolute top-1/2 left-0 -translate-y-1/2 w-full h-full",
              "clip-path-right",
              splitAnimation && "animate-slide-out-right"
            )}
          >
            {text}
          </div>
          {/* This is for layout spacing, it's invisible */}
          <div className="opacity-0">{text}</div>
        </div>
      </div>
    </div>
  );
};

export default LandingAnimation;
