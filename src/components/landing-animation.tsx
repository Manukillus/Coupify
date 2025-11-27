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
      const hideTimer = setTimeout(() => setHideAnimation(true), 1000);
      return () => clearTimeout(hideTimer);
    }, 2000);

    return () => {
      clearTimeout(startTimer);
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
        "absolute inset-0 flex items-center justify-center transition-opacity duration-500",
        hideAnimation ? 'opacity-0 pointer-events-none' : 'opacity-100'
      )}
      style={{
        perspective: '1000px',
        transitionDelay: hideAnimation ? '0s' : '1s',
      }}
    >
      <div
        className="relative font-headline text-7xl md:text-9xl font-black tracking-wider text-primary"
        style={{ transformStyle: 'preserve-3d' }}
      >
        <div
          className={cn(
            "absolute inset-0 origin-bottom transition-transform duration-[1500ms] ease-[cubic-bezier(0.8,0,0.2,1)]",
            startAnimation ? 'opacity-0 [transform:rotateX(-90deg)]' : 'opacity-100 [transform:rotateX(0deg)]'
          )}
          style={{
            clipPath: 'polygon(0 0, 100% 0, 100% 50%, 0 50%)',
            backfaceVisibility: 'hidden'
          }}
        >
          {text}
        </div>
        <div
          className={cn(
            "absolute inset-0 origin-top transition-transform duration-[1500ms] ease-[cubic-bezier(0.8,0,0.2,1)]",
            startAnimation ? 'opacity-0 [transform:rotateX(90deg)]' : 'opacity-100 [transform:rotateX(0deg)]'
          )}
          style={{
            clipPath: 'polygon(0 50%, 100% 50%, 100% 100%, 0 100%)',
            backfaceVisibility: 'hidden'
          }}
        >
          {text}
        </div>
         <div
          className={cn(
            "text-background/80 transition-opacity duration-1000",
             startAnimation ? 'opacity-0' : 'opacity-100'
          )}
        >
          {text}
        </div>
      </div>
    </div>
  );
};

export default LandingAnimation;
