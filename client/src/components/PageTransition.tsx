import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef, useEffect, useState } from "react";

const variants = {
  initial: { 
    opacity: 0, 
    x: 100,
    filter: "blur(10px)",
    scale: 0.95
  },
  enter: { 
    opacity: 1, 
    x: 0, 
    filter: "blur(0px)",
    scale: 1,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1] as const,
      staggerChildren: 0.1
    }
  },
  exit: { 
    opacity: 0, 
    x: -100, 
    filter: "blur(10px)",
    scale: 0.95,
    transition: {
      duration: 0.4,
      ease: "easeIn" as const
    }
  }
};

const PageTransition = ({ children, className = "" }: { children: React.ReactNode, className?: string }) => {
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
      setTimeout(checkScrollable, 100);
      const observer = new ResizeObserver(checkScrollable);
      observer.observe(container);
      return () => observer.disconnect();
    }
  }, []);

  return (
    <motion.div
      variants={variants}
      initial="initial"
      animate="enter"
      exit="exit"
      className={`w-full h-full relative ${className}`}
    >
      <div 
        ref={containerRef} 
        className="w-full h-full overflow-y-auto custom-scrollbar pr-8"
      >
        {children}
      </div>
      
      {isScrollable && (
        <div className="fixed right-4 md:right-8 top-1/2 -translate-y-1/2 z-50 flex flex-col items-center gap-2">
          <div className="relative h-32 md:h-48 w-[2px] bg-white/10 rounded-full overflow-hidden backdrop-blur-sm">
            <motion.div 
              className="absolute top-0 left-0 right-0 bg-gradient-to-b from-primary via-cyan-400 to-primary origin-top rounded-full shadow-[0_0_10px_rgba(6,182,212,0.5)]"
              style={{ scaleY, height: '100%' }}
            />
            <motion.div
              className="absolute left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-white shadow-[0_0_20px_rgba(6,182,212,1)]"
              style={{ top: `${scrollPercent}%` }}
            />
          </div>
          
          <motion.div 
            className="font-mono text-[10px] text-primary tracking-widest mt-2 tabular-nums"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            {scrollPercent.toString().padStart(2, '0')}%
          </motion.div>

          <div className="mt-2 flex flex-col items-center">
            <motion.div 
              className="w-[1px] h-6 bg-gradient-to-b from-primary/50 to-transparent"
              animate={{ 
                opacity: scrollPercent < 90 ? [0.3, 1, 0.3] : 0,
                y: scrollPercent < 90 ? [0, 4, 0] : 0
              }}
              transition={{ 
                repeat: Infinity, 
                duration: 1.5,
                ease: "easeInOut"
              }}
            />
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default PageTransition;
