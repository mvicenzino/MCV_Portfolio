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

  const scrollToSection = useCallback((sectionId: string, smooth = true) => {
    const element = document.getElementById(sectionId);
    if (element && containerRef.current) {
      isScrollingRef.current = true;
      element.scrollIntoView({ behavior: smooth ? "smooth" : "auto" });
      
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }
      scrollTimeoutRef.current = setTimeout(() => {
        isScrollingRef.current = false;
      }, 1000);
    }
  }, []);

  useEffect(() => {
    const section = sections.find(s => s.path === location);
    if (section) {
      scrollToSection(section.id, location !== "/");
    }
  }, [location, scrollToSection]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleScroll = () => {
      if (isScrollingRef.current) return;

      const scrollTop = container.scrollTop;
      const viewportHeight = container.clientHeight;
      
      let currentSection = sections[0];
      
      for (const section of sections) {
        const element = document.getElementById(section.id);
        if (element) {
          const rect = element.getBoundingClientRect();
          const containerRect = container.getBoundingClientRect();
          const relativeTop = rect.top - containerRect.top;
          
          if (relativeTop <= viewportHeight * 0.5) {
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

    let lastScrollTime = 0;
    const scrollCooldown = 800;

    const handleWheel = (e: WheelEvent) => {
      const now = Date.now();
      if (now - lastScrollTime < scrollCooldown) return;

      const currentIndex = sections.findIndex(s => s.path === location);
      if (currentIndex === -1) return;

      const currentElement = document.getElementById(sections[currentIndex].id);
      if (!currentElement) return;

      const rect = currentElement.getBoundingClientRect();
      const containerRect = container.getBoundingClientRect();
      
      const isAtTop = Math.abs(rect.top - containerRect.top) < 10;
      const isAtBottom = Math.abs(rect.bottom - containerRect.bottom) < 10;
      
      const scrollingDown = e.deltaY > 0;
      const scrollingUp = e.deltaY < 0;

      const scrollableContent = currentElement.querySelector('[data-scrollable="true"]');
      if (scrollableContent) {
        const scrollContent = scrollableContent as HTMLElement;
        const canScrollDown = scrollContent.scrollTop < scrollContent.scrollHeight - scrollContent.clientHeight - 10;
        const canScrollUp = scrollContent.scrollTop > 10;
        
        if ((scrollingDown && canScrollDown) || (scrollingUp && canScrollUp)) {
          return;
        }
      }

      if (scrollingDown && currentIndex < sections.length - 1) {
        e.preventDefault();
        lastScrollTime = now;
        setLocation(sections[currentIndex + 1].path);
      } else if (scrollingUp && currentIndex > 0) {
        e.preventDefault();
        lastScrollTime = now;
        setLocation(sections[currentIndex - 1].path);
      }
    };

    container.addEventListener("wheel", handleWheel, { passive: false });
    return () => container.removeEventListener("wheel", handleWheel);
  }, [location, setLocation]);

  return (
    <div 
      ref={containerRef}
      className="h-full overflow-y-auto scroll-smooth snap-y snap-mandatory"
      style={{ scrollBehavior: "smooth" }}
    >
      {children}
    </div>
  );
}
