import { useLocation, Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import Nav from "./Nav";
import Hero from "./Hero";

const Layout = ({ children }: { children: React.ReactNode }) => {
  const [location] = useLocation();

  return (
    <div className="relative w-full h-[100dvh] overflow-hidden bg-background text-foreground selection:bg-primary selection:text-background font-sans">
      {/* Persistent Background Layer */}
      <div className="fixed inset-0 z-0">
        <Hero />
      </div>

      {/* Scanline Overlay */}
      <div className="fixed inset-0 z-40 pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
      <div className="fixed inset-0 z-40 pointer-events-none bg-gradient-to-b from-transparent via-primary/5 to-transparent opacity-50 bg-[length:100%_4px]"></div>

      {/* Navigation Layer */}
      <Nav />

      {/* Main Content Area - The "Viewport" */}
      <main className="relative z-10 w-full h-full flex items-center justify-center pt-4 pb-20 md:p-12 lg:p-20">
        <div className="w-full h-full max-w-7xl relative perspective-1000">
           {children}
        </div>
      </main>

      {/* Decor elements */}
      <AnimatePresence>
        {location !== "/" && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="fixed top-6 left-6 z-50 mix-blend-difference"
          >
            <Link href="/">
              <a className="group cursor-pointer block">
                <h2 className="font-heading text-sm md:text-lg font-bold text-white tracking-widest leading-none group-hover:text-primary transition-colors">
                  MICHAEL VICENZINO
                </h2>
                <span className="font-mono text-[10px] text-primary/70 tracking-widest block mt-1 group-hover:text-primary transition-colors">
                  SYS.V.2.0 // ONLINE
                </span>
              </a>
            </Link>
          </motion.div>
        )}
      </AnimatePresence>

      {location === "/" && (
        <div className="fixed top-6 left-6 z-50 font-mono text-[10px] md:text-xs text-primary/50 tracking-widest pointer-events-none mix-blend-difference hidden md:block">
          SYS.V.2.0 // ONLINE
        </div>
      )}
      
      <div className="fixed bottom-24 md:bottom-6 right-6 z-50 font-mono text-[10px] md:text-xs text-primary/50 tracking-widest pointer-events-none mix-blend-difference hidden md:block">
        {location.toUpperCase()} SECTOR
      </div>
    </div>
  );
};

export default Layout;
