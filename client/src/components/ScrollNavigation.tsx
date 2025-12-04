import { useEffect, useRef, useCallback, useState } from "react";
import { useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";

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
  const atEdgeCountRef = useRef(0);
  const [showMoreIndicator, setShowMoreIndicator] = useState(false);
  const touchStartRef = useRef<{ y: number; time: number } | null>(null);
  const touchDeltaRef = useRef(0);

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
          atEdgeCountRef.current = 0;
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
    atEdgeCountRef.current = 0;
    setShowMoreIndicator(false);
  }, [location, smoothScrollTo]);

  useEffect(() => {
    const checkScrollable = () => {
      const currentIndex = sections.findIndex(s => s.path === location);
      if (currentIndex === -1) return;

      const currentElement = document.getElementById(sections[currentIndex].id);
      if (!currentElement) return;

      const scrollableContent = currentElement.querySelector('[data-scrollable="true"]');
      if (scrollableContent) {
        const scrollContent = scrollableContent as HTMLElement;
        const hasMoreContent = scrollContent.scrollHeight > scrollContent.clientHeight;
        const isAtBottom = scrollContent.scrollTop >= scrollContent.scrollHeight - scrollContent.clientHeight - 10;
        setShowMoreIndicator(hasMoreContent && !isAtBottom);
      } else {
        setShowMoreIndicator(false);
      }
    };

    checkScrollable();
    
    const interval = setInterval(checkScrollable, 500);
    return () => clearInterval(interval);
  }, [location]);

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
    const edgeScrollsRequired = 3;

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
          atEdgeCountRef.current = 0;
          setShowMoreIndicator(true);
          return;
        }
        
        if (scrollingUp && !isAtTop) {
          accumulatedDeltaRef.current = 0;
          atEdgeCountRef.current = 0;
          return;
        }

        if ((scrollingDown && isAtBottom) || (scrollingUp && isAtTop)) {
          atEdgeCountRef.current++;
          setShowMoreIndicator(false);
          
          if (atEdgeCountRef.current < edgeScrollsRequired) {
            e.preventDefault();
            return;
          }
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
        atEdgeCountRef.current = 0;
      }
    };

    const handleInnerScroll = () => {
      const currentIndex = sections.findIndex(s => s.path === location);
      if (currentIndex === -1) return;

      const currentElement = document.getElementById(sections[currentIndex].id);
      if (!currentElement) return;

      const scrollableContent = currentElement.querySelector('[data-scrollable="true"]');
      if (scrollableContent) {
        const scrollContent = scrollableContent as HTMLElement;
        const isAtBottom = scrollContent.scrollTop >= scrollContent.scrollHeight - scrollContent.clientHeight - 10;
        setShowMoreIndicator(!isAtBottom && scrollContent.scrollHeight > scrollContent.clientHeight);
      }
    };

    const currentIndex = sections.findIndex(s => s.path === location);
    const currentElement = currentIndex >= 0 ? document.getElementById(sections[currentIndex].id) : null;
    const scrollableContent = currentElement?.querySelector('[data-scrollable="true"]');
    
    if (scrollableContent) {
      scrollableContent.addEventListener("scroll", handleInnerScroll, { passive: true });
    }

    container.addEventListener("wheel", handleWheel, { passive: false });
    
    return () => {
      container.removeEventListener("wheel", handleWheel);
      if (scrollableContent) {
        scrollableContent.removeEventListener("scroll", handleInnerScroll);
      }
    };
  }, [location, setLocation]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const touchThreshold = 100;
    const edgeTouchesRequired = 2;

    const handleTouchStart = (e: TouchEvent) => {
      touchStartRef.current = {
        y: e.touches[0].clientY,
        time: Date.now()
      };
      touchDeltaRef.current = 0;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (!touchStartRef.current || isScrollingRef.current) return;
      
      const deltaY = touchStartRef.current.y - e.touches[0].clientY;
      touchDeltaRef.current = deltaY;
    };

    const handleTouchEnd = () => {
      if (!touchStartRef.current || isScrollingRef.current) return;

      const currentIndex = sections.findIndex(s => s.path === location);
      if (currentIndex === -1) return;

      const currentElement = document.getElementById(sections[currentIndex].id);
      if (!currentElement) return;

      const scrollableContent = currentElement.querySelector('[data-scrollable="true"]');
      const deltaY = touchDeltaRef.current;
      const absDelta = Math.abs(deltaY);

      if (scrollableContent) {
        const scrollContent = scrollableContent as HTMLElement;
        const scrollTop = scrollContent.scrollTop;
        const scrollHeight = scrollContent.scrollHeight;
        const clientHeight = scrollContent.clientHeight;
        
        const isAtTop = scrollTop <= 5;
        const isAtBottom = scrollTop >= scrollHeight - clientHeight - 5;
        
        const scrollingDown = deltaY > 0;
        const scrollingUp = deltaY < 0;

        if (scrollingDown && !isAtBottom) {
          touchStartRef.current = null;
          return;
        }
        
        if (scrollingUp && !isAtTop) {
          touchStartRef.current = null;
          return;
        }

        if ((scrollingDown && isAtBottom) || (scrollingUp && isAtTop)) {
          atEdgeCountRef.current++;
          setShowMoreIndicator(false);
          
          if (atEdgeCountRef.current < edgeTouchesRequired) {
            touchStartRef.current = null;
            return;
          }
        }
      }

      if (absDelta >= touchThreshold) {
        const direction = deltaY > 0 ? 1 : -1;
        const nextIndex = currentIndex + direction;

        if (nextIndex >= 0 && nextIndex < sections.length) {
          setLocation(sections[nextIndex].path);
        }
        
        atEdgeCountRef.current = 0;
      }

      touchStartRef.current = null;
    };

    container.addEventListener("touchstart", handleTouchStart, { passive: true });
    container.addEventListener("touchmove", handleTouchMove, { passive: true });
    container.addEventListener("touchend", handleTouchEnd, { passive: true });
    
    return () => {
      container.removeEventListener("touchstart", handleTouchStart);
      container.removeEventListener("touchmove", handleTouchMove);
      container.removeEventListener("touchend", handleTouchEnd);
    };
  }, [location, setLocation]);

  return (
    <div 
      ref={containerRef}
      className="h-full overflow-hidden"
    >
      {children}
      
      <AnimatePresence>
        {showMoreIndicator && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="fixed bottom-24 md:bottom-8 left-1/2 -translate-x-1/2 z-50 flex flex-col items-center gap-2"
          >
            <span className="font-mono text-[10px] text-primary/70 tracking-widest">SCROLL FOR MORE</span>
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="text-primary/70">
                <path d="M10 4v12M5 11l5 5 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
