import { motion, useScroll, useSpring } from "framer-motion";
import { useRef, useEffect, useState } from "react";

interface ScrollIndicatorProps {
  containerRef: React.RefObject<HTMLElement>;
}

export default function ScrollIndicator({ containerRef }: ScrollIndicatorProps) {
  const { scrollYProgress } = useScroll({
    container: containerRef,
  });
  
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const [isScrollable, setIsScrollable] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (container) {
      const checkScrollable = () => {
        setIsScrollable(container.scrollHeight > container.clientHeight);
      };
      checkScrollable();
      const observer = new ResizeObserver(checkScrollable);
      observer.observe(container);
      return () => observer.disconnect();
    }
  }, [containerRef]);

  if (!isScrollable) return null;

  return (
    <div className="fixed right-4 top-1/2 -translate-y-1/2 z-50 hidden md:flex flex-col items-center gap-2">
      <div className="relative h-32 w-[2px] bg-white/10 rounded-full overflow-hidden">
        <motion.div 
          className="absolute top-0 left-0 right-0 bg-gradient-to-b from-primary via-primary to-cyan-300 origin-top rounded-full"
          style={{ scaleY, height: '100%' }}
        />
        <motion.div
          className="absolute left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-primary shadow-[0_0_15px_rgba(6,182,212,0.8)]"
          style={{ top: scaleY.get() * 100 + '%' }}
        />
      </div>
      
      <motion.div 
        className="font-mono text-[10px] text-primary/70 tracking-widest mt-2"
        style={{ opacity: scaleY }}
      >
        <motion.span>{Math.round(scrollYProgress.get() * 100)}%</motion.span>
      </motion.div>
    </div>
  );
}

export function ScrollIndicatorWrapper({ children }: { children: React.ReactNode }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    container: containerRef,
  });
  
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const [scrollPercent, setScrollPercent] = useState(0);
  const [isScrollable, setIsScrollable] = useState(false);

  useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (v) => {
      setScrollPercent(Math.round(v * 100));
    });
    return unsubscribe;
  }, [scrollYProgress]);

  useEffect(() => {
    const container = containerRef.current;
    if (container) {
      const checkScrollable = () => {
        setIsScrollable(container.scrollHeight > container.clientHeight);
      };
      checkScrollable();
      const observer = new ResizeObserver(checkScrollable);
      observer.observe(container);
      return () => observer.disconnect();
    }
  }, []);

  return (
    <div className="relative w-full h-full">
      <div 
        ref={containerRef} 
        className="w-full h-full overflow-y-auto custom-scrollbar"
      >
        {children}
      </div>
      
      {isScrollable && (
        <div className="fixed right-4 top-1/2 -translate-y-1/2 z-50 hidden md:flex flex-col items-center gap-2">
          <div className="relative h-40 w-[3px] bg-white/10 rounded-full overflow-hidden backdrop-blur-sm">
            <motion.div 
              className="absolute top-0 left-0 right-0 bg-gradient-to-b from-primary via-cyan-400 to-primary origin-top rounded-full"
              style={{ scaleY, height: '100%' }}
            />
          </div>
          
          <motion.div 
            className="absolute -left-6 font-mono text-[10px] text-primary tracking-widest"
            style={{ 
              top: `calc(${scrollPercent}% - 6px)`,
              opacity: scrollPercent > 0 ? 1 : 0.5
            }}
          >
            {scrollPercent.toString().padStart(2, '0')}
          </motion.div>

          <div className="mt-3 flex flex-col items-center gap-1">
            <div className="w-[1px] h-4 bg-primary/30"></div>
            <span className="font-mono text-[8px] text-primary/50 tracking-widest rotate-90 origin-center whitespace-nowrap">
              SCROLL
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
