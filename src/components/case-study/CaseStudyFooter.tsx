import React, { useCallback, useEffect, useRef } from 'react';
import { UmanaBurstIcon } from './UmanaBurstIcon';
import type { ContinuityTransitionData } from '../../types';

export interface CaseStudyFooterProps {
  theme?: "dark" | "light";
  title?: string;
  onWorkTogetherClick?: () => void;
  onNavigate?: (view: any, options?: any) => void;
  currentProjectImage?: string;
  currentProjectImageAlt?: string;
  marqueeWords?: string[];
  nextProjectTitle?: string;
  nextProjectHeroImage?: string;
  onNextProjectClick?: (continuity?: ContinuityTransitionData) => void;
}

export const CaseStudyFooter: React.FC<CaseStudyFooterProps> = ({
  title = "ARE YOU READY\nTO RALLY AROUND\nYOUR BIG IDEA?",
  currentProjectImage = "/images/rappi_outro_routine.jpg",
  currentProjectImageAlt = "The Secret Routine Turbo - Fresh + Rappi",
  marqueeWords = ["BARRETT", "SESSIONS"],
  nextProjectHeroImage = "/assets/aistudio/SG_Barrett_Sessions_47bb38c5.png",
  nextProjectTitle = "Barrett Sessions",
  onWorkTogetherClick,
  onNavigate,
  onNextProjectClick,
  theme = "light"
}) => {
  const isDark = theme === "dark";

  const progressRowRef = useRef<HTMLDivElement>(null);
  const progressFillRef = useRef<HTMLDivElement>(null);
  const nextHeroContainerRef = useRef<HTMLDivElement>(null);
  const nextHeroImgRef = useRef<HTMLImageElement>(null);
  const onNextProjectClickRef = useRef(onNextProjectClick);
  const nextProjectHeroImageRef = useRef(nextProjectHeroImage);

  const targetProgressRef = useRef(0);
  const displayProgressRef = useRef(0);
  const hasTriggeredRef = useRef(false);

  // Control de gestos para normalizar wheel / trackpad y touch (3 scrollings largos para completar)
  const lastWheelTimeRef = useRef(0);
  const prevWheelDyRef = useRef(0);
  const wheelGestureAddedRef = useRef(0);
  const lastTouchYRef = useRef<number | null>(null);
  const touchGestureAddedRef = useRef(0);

  useEffect(() => {
    onNextProjectClickRef.current = onNextProjectClick;
  }, [onNextProjectClick]);

  useEffect(() => {
    nextProjectHeroImageRef.current = nextProjectHeroImage;
  }, [nextProjectHeroImage]);

  const triggerNextCase = useCallback(() => {
    if (hasTriggeredRef.current) return;
    hasTriggeredRef.current = true;
    const rect = nextHeroContainerRef.current?.getBoundingClientRect();
    onNextProjectClickRef.current?.({
      heroImage: nextProjectHeroImageRef.current,
      fromRect: rect
        ? {
            top: rect.top,
            left: rect.left,
            width: rect.width,
            height: rect.height,
          }
        : undefined,
    });
  }, []);

  // Reiniciar estado si cambia el caso siguiente (por seguridad)
  useEffect(() => {
    targetProgressRef.current = 0;
    displayProgressRef.current = 0;
    hasTriggeredRef.current = false;
    if (progressFillRef.current) {
      progressFillRef.current.style.width = '0%';
    }
    if (nextHeroImgRef.current) {
      nextHeroImgRef.current.style.transform = '';
    }
  }, [nextProjectTitle]);

  useEffect(() => {
    const MAX_GESTURE_INCREMENT = 0.34; // 3 scrollings largos (~34% cada uno) para llegar al 100%
    const WHEEL_DELTA_DIVISOR = 920;
    const TOUCH_DELTA_DIVISOR = 700;

    const isAtCaseEnd = () => {
      const row = progressRowRef.current;
      if (!row) return false;
      const rect = row.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight;
      const scrollBottom = window.scrollY + vh;
      const docHeight = document.documentElement.scrollHeight;
      return rect.top <= vh * 0.88 || docHeight - scrollBottom <= 160;
    };

    const isAboveCaseEnd = () => {
      const row = progressRowRef.current;
      if (!row) return true;
      const rect = row.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight;
      const scrollBottom = window.scrollY + vh;
      const docHeight = document.documentElement.scrollHeight;
      return rect.top > vh * 0.96 && docHeight - scrollBottom > 300;
    };

    const handleWheel = (e: WheelEvent) => {
      if (hasTriggeredRef.current) return;

      let dy = e.deltaY;
      if (e.deltaMode === 1) dy *= 32;
      else if (e.deltaMode === 2) dy *= (window.innerHeight || 800) * 0.8;

      if (Math.abs(dy) < 0.5) return;

      if (!isAtCaseEnd()) {
        if (isAboveCaseEnd()) {
          targetProgressRef.current = 0;
        }
        return;
      }

      const now = performance.now();
      const absDy = Math.abs(dy);

      if (dy > 0) {
        const isNewGesture =
          now - lastWheelTimeRef.current > 135 ||
          (absDy > prevWheelDyRef.current * 2.0 && absDy >= 16 && wheelGestureAddedRef.current >= 0.14);

        if (isNewGesture) {
          wheelGestureAddedRef.current = 0;
        }

        const rawStep = dy / WHEEL_DELTA_DIVISOR;
        const remainingAllowed = Math.max(0, MAX_GESTURE_INCREMENT - wheelGestureAddedRef.current);
        const step = Math.min(rawStep, remainingAllowed);

        if (step > 0) {
          targetProgressRef.current = Math.min(1, targetProgressRef.current + step);
          wheelGestureAddedRef.current += step;
        }
      } else {
        const backStep = absDy / 700;
        targetProgressRef.current = Math.max(0, targetProgressRef.current - backStep);
      }

      lastWheelTimeRef.current = now;
      prevWheelDyRef.current = absDy;
    };

    const handleTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 1) {
        lastTouchYRef.current = e.touches[0].clientY;
        touchGestureAddedRef.current = 0;
      }
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (hasTriggeredRef.current || e.touches.length !== 1 || lastTouchYRef.current === null) return;
      const currentY = e.touches[0].clientY;
      const dy = lastTouchYRef.current - currentY; // > 0 cuando desliza hacia arriba (scroll abajo)
      lastTouchYRef.current = currentY;

      if (Math.abs(dy) < 1) return;

      if (!isAtCaseEnd()) {
        if (isAboveCaseEnd()) {
          targetProgressRef.current = 0;
        }
        return;
      }

      if (dy > 0) {
        const rawStep = dy / TOUCH_DELTA_DIVISOR;
        const remainingAllowed = Math.max(0, MAX_GESTURE_INCREMENT - touchGestureAddedRef.current);
        const step = Math.min(rawStep, remainingAllowed);
        if (step > 0) {
          targetProgressRef.current = Math.min(1, targetProgressRef.current + step);
          touchGestureAddedRef.current += step;
        }
      } else {
        targetProgressRef.current = Math.max(0, targetProgressRef.current - Math.abs(dy) / 600);
      }
    };

    const handleTouchEnd = () => {
      lastTouchYRef.current = null;
      touchGestureAddedRef.current = 0;
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (hasTriggeredRef.current) return;
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)) {
        return;
      }
      if (!isAtCaseEnd()) return;

      if (e.key === 'ArrowDown') {
        targetProgressRef.current = Math.min(1, targetProgressRef.current + 0.17);
      } else if (e.key === 'PageDown' || (e.key === ' ' && !e.shiftKey)) {
        targetProgressRef.current = Math.min(1, targetProgressRef.current + 0.34);
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        targetProgressRef.current = Math.max(0, targetProgressRef.current - 0.18);
      }
    };

    const handleScroll = () => {
      if (hasTriggeredRef.current) return;
      if (isAboveCaseEnd()) {
        targetProgressRef.current = 0;
      }
    };

    let rafId = 0;
    const animateProgress = () => {
      const target = targetProgressRef.current;
      const lerpFactor = target >= 1 ? 0.32 : 0.22;
      displayProgressRef.current += (target - displayProgressRef.current) * lerpFactor;

      if (Math.abs(target - displayProgressRef.current) < 0.002) {
        displayProgressRef.current = target;
      }

      if (progressFillRef.current) {
        const pct = Math.min(100, Math.max(0, displayProgressRef.current * 100));
        progressFillRef.current.style.width = `${pct.toFixed(2)}%`;
      }

      if (nextHeroImgRef.current && displayProgressRef.current > 0.001) {
        const scale = 1 + displayProgressRef.current * 0.04;
        nextHeroImgRef.current.style.transform = `scale(${scale.toFixed(4)})`;
      } else if (nextHeroImgRef.current) {
        nextHeroImgRef.current.style.transform = '';
      }

      if (target >= 1 && displayProgressRef.current >= 0.985 && !hasTriggeredRef.current) {
        triggerNextCase();
      }

      rafId = requestAnimationFrame(animateProgress);
    };

    rafId = requestAnimationFrame(animateProgress);
    window.addEventListener('wheel', handleWheel, { passive: true });
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('touchend', handleTouchEnd, { passive: true });
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleWorkTogether = () => {
    if (onWorkTogetherClick) {
      onWorkTogetherClick();
    } else if (onNavigate) {
      onNavigate('work-with-us');
    }
  };

  const handleMenuClick = () => {
    if (onNavigate) {
      onNavigate('work');
    }
  };

  const handleHomeClick = () => {
    if (onNavigate) {
      onNavigate('home');
    }
  };

  return (
    <div className={`w-full flex flex-col transition-colors duration-500 overflow-hidden ${
      isDark ? "bg-[#0a0a0a] text-[#F3F4F6]" : "bg-white text-black"
    }`}>
      
      {/* 1. TOP MINIMAL NAVIGATION BAR (Burst icon with ® on left, 'Work with us' & 'Menu' on right) */}
      <nav className="w-full px-6 sm:px-10 md:px-14 lg:px-20 pt-8 sm:pt-12 pb-8 flex items-center justify-between">
        <button 
          onClick={handleHomeClick} 
          className="flex items-start gap-1 cursor-pointer group focus:outline-none"
          aria-label="Henri Barrett Home"
        >
          <UmanaBurstIcon className={`w-7 h-7 transition-transform duration-500 group-hover:rotate-45 ${isDark ? 'text-white' : 'text-black'}`} />
          <span className={`text-[10px] font-bold leading-none -mt-0.5 ${isDark ? 'text-white' : 'text-black'}`}>®</span>
        </button>

        <div className="flex items-center gap-6 sm:gap-10 text-sm sm:text-base">
          <button 
            onClick={handleWorkTogether} 
            className={`animated-underline pb-0.5 cursor-pointer font-medium font-[500] ${
              isDark ? 'text-white' : 'text-black'
            }`}
          >
            Work with us
          </button>
          <button 
            onClick={handleMenuClick} 
            className={`animated-underline pb-0.5 cursor-pointer font-normal font-[400] ${
              isDark ? 'text-white' : 'text-black'
            }`}
          >
            Menu
          </button>
        </div>
      </nav>

      {/* 2. MAIN HEADLINE AND 'LET'S WORK TOGETHER' CTA */}
      <section className="w-full px-6 sm:px-10 md:px-14 lg:px-20 pt-8 sm:pt-14 pb-12 sm:pb-16 max-w-[1700px] mx-auto">
        <div className="flex flex-col items-start gap-6 sm:gap-10">
          <h2 className="text-[3.25rem] sm:text-[5rem] md:text-[6.5rem] lg:text-[7.75rem] xl:text-[8.75rem] leading-[0.91] tracking-[-0.04em] font-[450] whitespace-pre-line uppercase font-sans max-w-[1500px]">
            {title}
          </h2>
          
          <button 
            onClick={handleWorkTogether}
            className={`animated-underline text-base sm:text-lg font-normal tracking-tight pb-0.5 cursor-pointer ${
              isDark ? "text-white" : "text-black"
            }`}
          >
            Let's work together
          </button>
        </div>
      </section>

      {/* 3. TRANSITION / SHOWCASE IMAGE */}
      <div className="w-full px-6 sm:px-10 md:px-14 lg:px-20 max-w-[1700px] mx-auto">
        <div className="w-full aspect-[16/10] sm:aspect-[16/9] md:aspect-[1.62/1] overflow-hidden shadow-sm bg-neutral-900">
          <img 
            src={currentProjectImage} 
            alt={currentProjectImageAlt}
            className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-[1.01]"
            loading="lazy"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>

      {/* 4. 'KEEP SCROLLING FOR THE NEXT CASE STUDY' + SCROLL-CHARGED LOADER BAR */}
      <div
        ref={progressRowRef}
        className="w-full px-6 sm:px-10 md:px-14 lg:px-20 max-w-[1700px] mx-auto flex flex-col sm:flex-row justify-between items-start sm:items-end mt-8 sm:mt-12 mb-12 sm:mb-16 gap-6"
      >
        <p className="text-sm sm:text-base md:text-lg font-normal leading-snug">
          Keep scrolling for the<br />next case study.
        </p>
        
        {/* PROGRESS INDICATOR LOADER BAR */}
        <div className="flex items-center w-full sm:w-auto">
          <div className={`relative h-[2px] w-48 sm:w-72 overflow-hidden ${isDark ? "bg-white/25" : "bg-black/15"}`}>
            <div
              ref={progressFillRef}
              className={`absolute top-0 left-0 h-full will-change-transform ${isDark ? "bg-white" : "bg-black"}`}
              style={{ width: '0%' }}
            />
          </div>
        </div>
      </div>

      {/* 5. MARQUEE GIGANTE */}
      <div className="relative z-20 w-full overflow-hidden select-none py-2 sm:py-4">
        <div 
          className="flex w-max animate-marquee-left whitespace-nowrap will-change-transform items-center" 
          style={{ animationDuration: '30s' }}
        >
          {[0, 1].map((setIndex) => {
            const wordsList = marqueeWords.length > 0 ? marqueeWords : ["RAPPI"];
            return (
              <div key={setIndex} className="flex items-center shrink-0">
                {[0, 1, 2, 3].map((repIndex) => (
                  <div key={repIndex} className="flex items-center shrink-0">
                    {wordsList.map((word, wIdx) => (
                      <div key={wIdx} className="flex items-center shrink-0">
                        <span className={`text-[15vw] sm:text-[14vw] md:text-[13vw] font-[450] uppercase tracking-[-0.035em] leading-none ${
                          isDark ? "text-white" : "text-black"
                        } font-sans pr-4 sm:pr-8 md:pr-12`}>
                          {word}
                        </span>

                        <div className="pr-4 sm:pr-8 md:pr-12 flex items-center justify-center">
                          <UmanaBurstIcon className={`w-[9vw] h-[9vw] min-w-[50px] min-h-[50px] max-w-[130px] max-h-[130px] ${
                            isDark ? "text-white" : "text-black"
                          } animate-[spin_24s_linear_infinite]`} />
                        </div>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            );
          })}
        </div>
      </div>

      {/* 6. NEXT PROJECT HERO */}
      <div 
        ref={nextHeroContainerRef}
        onClick={triggerNextCase}
        className="w-full overflow-hidden relative cursor-pointer group"
        title={`Discover ${nextProjectTitle}`}
      >
        <div className="w-full aspect-[16/10] sm:aspect-[16/9] md:aspect-[2.1/1] overflow-hidden relative bg-[#EBECEE]">
          <img 
            ref={nextHeroImgRef}
            src={nextProjectHeroImage} 
            alt={nextProjectTitle}
            className="w-full h-full object-cover object-center transition-transform duration-700 will-change-transform group-hover:scale-[1.02]"
            loading="lazy"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>
      </div>
      
    </div>
  );
};
