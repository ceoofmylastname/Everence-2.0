
import React, { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const HorizontalHero: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const wordsRef = useRef<HTMLDivElement>(null);
  const decoratorRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const words = gsap.utils.toArray<HTMLElement>('.word');
      const container = wordsRef.current;
      
      if (!container) return;

      // Calculate the horizontal travel distance
      // We want the text to end up far enough to the left that "Life" has passed through the focus area
      const totalWidth = container.scrollWidth;
      const xDistance = totalWidth - window.innerWidth + (window.innerWidth * 0.2);

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=400%", // Longer scroll for smoother experience
          pin: true,
          scrub: 1.2,
          invalidateOnRefresh: true,
        }
      });

      // 1. Initial State: Transition from Stacked to Horizontal Row
      // We use a specific duration at the start of the timeline for the "collapse" into a row
      tl.to(words, {
        y: 0,
        x: 0,
        opacity: 1,
        stagger: 0.05,
        duration: 0.8,
        ease: "power3.inOut"
      }, 0);

      // 2. The Horizontal Scroll Motion
      tl.to(container, {
        x: -xDistance,
        ease: "none",
        duration: 4, // Main scroll duration relative to timeline
      }, 0.5);

      // 3. Decorator Animation (Rotation and Pulse)
      tl.to(decoratorRef.current, {
        rotation: 720,
        scale: 1.3,
        duration: 2,
        ease: "none"
      }, 0.5);

      // 4. Per-word Focus Highlighting
      // As words move through the center of the viewport, they darken/embolden
      words.forEach((word, i) => {
        // Entrance highlight
        tl.to(word, {
          color: "#000000",
          opacity: 1,
          duration: 0.4,
          ease: "power2.out"
        }, (i * 0.5) + 0.3);

        // Exit ghosting (unless it's an emphasis word we want to keep somewhat visible)
        if (!word.classList.contains('emphasis')) {
          tl.to(word, {
            color: "#B8B8B8",
            opacity: 0.3,
            duration: 0.4,
            ease: "power2.in"
          }, (i * 0.5) + 0.9);
        } else {
           tl.to(word, {
            color: "#1A4D3E", // Final brand color for emphasis words
            opacity: 1,
            duration: 0.4,
          }, (i * 0.5) + 0.9);
        }
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={sectionRef} 
      className="hero-section relative bg-white overflow-hidden h-[500vh]"
    >
      <div className="sticky-wrap sticky top-0 h-screen flex items-center justify-center overflow-hidden">
        
        {/* Subtle Branding Background */}
        <div className="absolute inset-0 flex items-center justify-center opacity-[0.02] pointer-events-none select-none">
          <span className="text-[45vw] font-black tracking-tighter">EVERENCE</span>
        </div>

        <div 
          ref={wordsRef} 
          className="text-container relative flex items-center whitespace-nowrap px-[30vw] gap-[4vw]"
        >
          {/* "Strategic Financial" - Light Gray Initial Group */}
          <div className="word text-[12vw] lg:text-[13vw] font-light text-[#B8B8B8] opacity-0 transform translate-y-[-30vh]">
            Strategic
          </div>
          <div className="word text-[12vw] lg:text-[13vw] font-light text-[#B8B8B8] opacity-0 transform translate-y-[-10vh]">
            Financial
          </div>
          
          {/* Decorative Section Separator */}
          <div 
            ref={decoratorRef}
            className="decorator text-[6vw] text-[#1A4D3E] flex items-center justify-center mx-8"
          >
            <div className="w-16 h-16 lg:w-28 lg:h-28 rounded-full border-[1px] border-gray-200 flex items-center justify-center overflow-hidden relative group">
              <span className="text-4xl lg:text-6xl mb-2">*</span>
            </div>
          </div>

          {/* "Planning for Life" - Emphasized Group */}
          <div className="word emphasis text-[12vw] lg:text-[13vw] font-black text-[#B8B8B8] opacity-0 transform translate-y-[10vh]">
            Planning
          </div>
          <div className="word emphasis text-[12vw] lg:text-[13vw] font-black text-[#B8B8B8] opacity-0 transform translate-y-[30vh]">
            for
          </div>
          <div className="word emphasis text-[12vw] lg:text-[13vw] font-black text-[#B8B8B8] opacity-0 transform translate-y-[50vh]">
            Life
          </div>
        </div>

        {/* Dynamic Scroll UI */}
        <div className="absolute bottom-12 left-12 flex flex-col gap-1">
          <div className="h-[1px] w-24 bg-gray-100 relative overflow-hidden">
             <div className="absolute inset-0 bg-[#1A4D3E] origin-left scale-x-0 group-scroll-progress"></div>
          </div>
          <span className="text-[10px] font-bold tracking-widest text-gray-300 uppercase">Scroll Horizon</span>
        </div>

        <div className="absolute bottom-12 right-12 text-right">
           <p className="text-[10px] font-bold tracking-widest text-[#1A4D3E] uppercase opacity-40">Est. 1998</p>
        </div>
      </div>

      <style>{`
        .word {
          transition: transform 0.1s ease-out;
          will-change: transform, opacity, color;
        }
        
        @media (max-width: 1024px) {
          .text-container {
             padding-left: 10vw;
             gap: 8vw;
          }
          .word {
            font-size: 18vw !important;
          }
        }

        /* Standard Mobile Fallback: On very small screens, the horizontal scroll is still handled by GSAP, 
           but we adjust padding for visibility */
        @media (max-width: 640px) {
          .text-container {
             padding-left: 5vw;
          }
        }
      `}</style>
    </section>
  );
};

export default HorizontalHero;
