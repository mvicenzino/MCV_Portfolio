import { motion } from "framer-motion";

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
      ease: [0.22, 1, 0.36, 1] as const, // Custom cubic bezier for "tech" feel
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
  return (
    <motion.div
      variants={variants}
      initial="initial"
      animate="enter"
      exit="exit"
      className={`w-full h-full overflow-y-auto no-scrollbar ${className}`}
    >
      {children}
    </motion.div>
  );
};

export default PageTransition;
