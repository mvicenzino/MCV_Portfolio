import { useEffect, useRef, useCallback } from "react";
import { useLocation } from "wouter";

const sections = [
  { id: "home", path: "/" },
  { id: "work", path: "/work" },
  { id: "art", path: "/art" },
  { id: "cv", path: "/cv" },
  { id: "contact", path: "/contact" },
];

interface ScrollNavigationProps {
  children: React.ReactNode;
}

export default function ScrollNavigation({ children }: ScrollNavigationProps) {
  const [location, setLocation] = useLocation();
  const containerRef = useRef<HTMLDivElement>(null);
  const isScrollingRef = useRef(false);
  const scrollTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const accumulatedDeltaRef = useRef(0);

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
          accumulatedDeltaRef.current = 0;
        }, 100);
      }
    };

    requestAnimationFrame(animateScroll);
  }, []);

  const scrollToSection = useCallback((sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      smoothScrollTo(element);
    }
  }, [smoothScrollTo]);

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

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleScroll = () => {
      if (isScrollingRef.current) return;

      const viewportHeight = container.clientHeight;
      let currentSection = sections[0];
      
      for (const section of sections) {
        const element = document.getElementById(section.id);
        if (element) {
          const rect = element.getBoundingClientRect();
          const containerRect = container.getBoundingClientRect();
          const relativeTop = rect.top - containerRect.top;
          
          if (relativeTop <= viewportHeight * 0.4) {
            currentSection = section;
          }
        }
      }

      if (currentSection.path !== location) {
        window.history.replaceState(null, "", currentSection.path);
        setLocation(currentSection.path);
      }
    };

    container.addEventListener("scroll", handleScroll, { passive: true });
    return () => container.removeEventListener("scroll", handleScroll);
  }, [location, setLocation]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scrollThreshold = 150;

    const handleWheel = (e: WheelEvent) => {
      if (isScrollingRef.current) {
        e.preventDefault();
        return;
      }

      const currentIndex = sections.findIndex(s => s.path === location);
      if (currentIndex === -1) return;

      const currentElement = document.getElementById(sections[currentIndex].id);
      if (!currentElement) return;

      const scrollableContent = currentElement.querySelector('[data-scrollable="true"]');
      if (scrollableContent) {
        const scrollContent = scrollableContent as HTMLElement;
        const scrollTop = scrollContent.scrollTop;
        const scrollHeight = scrollContent.scrollHeight;
        const clientHeight = scrollContent.clientHeight;
        
        const isAtTop = scrollTop <= 5;
        const isAtBottom = scrollTop >= scrollHeight - clientHeight - 5;
        
        const scrollingDown = e.deltaY > 0;
        const scrollingUp = e.deltaY < 0;
        
        if (scrollingDown && !isAtBottom) {
          accumulatedDeltaRef.current = 0;
          return;
        }
        
        if (scrollingUp && !isAtTop) {
          accumulatedDeltaRef.current = 0;
          return;
        }
      }

      e.preventDefault();
      
      accumulatedDeltaRef.current += e.deltaY;

      if (Math.abs(accumulatedDeltaRef.current) >= scrollThreshold) {
        const direction = accumulatedDeltaRef.current > 0 ? 1 : -1;
        const nextIndex = currentIndex + direction;

        if (nextIndex >= 0 && nextIndex < sections.length) {
          setLocation(sections[nextIndex].path);
        }
        
        accumulatedDeltaRef.current = 0;
      }
    };

    container.addEventListener("wheel", handleWheel, { passive: false });
    return () => container.removeEventListener("wheel", handleWheel);
  }, [location, setLocation]);

  return (
    <div 
      ref={containerRef}
      className="h-full overflow-hidden"
    >
      {children}
    </div>
  );
}
