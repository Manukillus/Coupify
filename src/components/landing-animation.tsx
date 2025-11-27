"use client";

import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

interface LandingAnimationProps {
  onAnimationComplete: () => void;
}

const LandingAnimation = ({ onAnimationComplete }: LandingAnimationProps) => {
  const [startAnimation, setStartAnimation] = useState(false);
  const [hideAnimation, setHideAnimation] = useState(false);

  useEffect(() => {
    const startTimer = setTimeout(() => setStartAnimation(true), 100);
    const completeTimer = setTimeout(() => {
      onAnimationComplete();
      const hideTimer = setTimeout(() => setHideAnimation(true), 1000); // Wait for fade out
      return () => clearTimeout(hideTimer);
    }, 2500); // Animation duration

    return () => {
      clearTimeout(startTimer);
      clearTimeout(completeTimer);
    };
  }, [onAnimationComplete]);

  const text = "COUPIFY";

  return (
    <div
      className={cn(
        "absolute inset-0 flex items-center justify-center transition-opacity duration-1000",
        startAnimation && !hideAnimation ? 'opacity-0' : 'opacity-100',
        hideAnimation ? 'z-[-1]' : 'z-10'
      )}
    >
      <div
        className={cn(
          "font-headline text-8xl md:text-[20vw] font-black tracking-wider text-primary transition-all duration-[2500ms] ease-[cubic-bezier(0.8,0,0.2,1)]",
          startAnimation ? "scale-[0.25] opacity-0" : "scale-100 opacity-100"
        )}
      >
        {text}
      </div>
    </div>
  );
};

export default LandingAnimation;
