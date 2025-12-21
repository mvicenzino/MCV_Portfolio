import { useEffect, useRef, useCallback } from "react";
import { useLocation } from "wouter";

const sections = [
  { id: "home", path: "/" },
  { id: "services", path: "/services" },
  { id: "work", path: "/work" },
  { id: "art", path: "/art" },
  { id: "cv", path: "/cv" },
  { id: "journey", path: "/journey" },
  { id: "contact", path: "/contact" },
];

interface ScrollNavigationProps {
  children: React.ReactNode;
}

export default function ScrollNavigation({ children }: ScrollNavigationProps) {
  const [location] = useLocation();
  const containerRef = useRef<HTMLDivElement>(null);
  const isScrollingRef = useRef(false);
  const scrollTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const smoothScrollTo = useCallback((element: HTMLElement) => {
    isScrollingRef.current = true;
    
    const container = containerRef.current;
    if (!container) return;

    const targetTop = element.offsetTop;
    const startTop = container.scrollTop;
    const distance = targetTop - startTop;
    const duration = 800;
    let startTime: number | null = null;

    const easeInOutCubic = (t: number): number => {
      return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    };

    const animateScroll = (currentTime: number) => {
      if (startTime === null) startTime = currentTime;
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeProgress = easeInOutCubic(progress);
      
      container.scrollTop = startTop + distance * easeProgress;

      if (progress < 1) {
        requestAnimationFrame(animateScroll);
      } else {
        if (scrollTimeoutRef.current) {
          clearTimeout(scrollTimeoutRef.current);
        }
        scrollTimeoutRef.current = setTimeout(() => {
          isScrollingRef.current = false;
        }, 100);
      }
    };

    requestAnimationFrame(animateScroll);
  }, []);

  useEffect(() => {
    const section = sections.find(s => s.path === location);
    if (section) {
      const element = document.getElementById(section.id);
      if (element && containerRef.current) {
        const container = containerRef.current;
        const elementTop = element.offsetTop;
        const currentTop = container.scrollTop;
        
        if (Math.abs(elementTop - currentTop) > 50) {
          smoothScrollTo(element);
        }
      }
    }
  }, [location, smoothScrollTo]);

  return (
    <div 
      ref={containerRef}
      className="h-full overflow-y-auto scroll-smooth"
    >
      {children}
    </div>
  );
}
