import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import { useActiveSection } from "@/context/ActiveSectionContext";

const Nav = () => {
  const [location] = useLocation();
  const { activeSection } = useActiveSection();

  const links = [
    { name: "HOME", href: "/", id: "00", sectionId: "home", matchPaths: ["/"] },
    { name: "SERVICES", href: "/services", id: "01", sectionId: "services", matchPaths: ["/services", "/services-detail"] },
    { name: "WORK", href: "/work", id: "02", sectionId: "work", matchPaths: ["/work"] },
    { name: "ART", href: "/art", id: "03", sectionId: "art", matchPaths: ["/art"] },
    { name: "CV", href: "/cv", id: "04", sectionId: "cv", matchPaths: ["/cv"] },
    { name: "JOURNEY", href: "/journey", id: "05", sectionId: "journey", matchPaths: ["/journey"] },
    { name: "CONTACT", href: "/contact", id: "06", sectionId: "contact", matchPaths: ["/contact"] },
  ];

  const isLinkActive = (sectionId: string, matchPaths: string[]) => {
    if (location === "/" || location.startsWith("/services") || location.startsWith("/work") || 
        location.startsWith("/art") || location.startsWith("/cv") || 
        location.startsWith("/journey") || location.startsWith("/contact")) {
      return activeSection === sectionId;
    }
    return matchPaths.some(path => location === path || (path !== "/" && location.startsWith(path)));
  };

  return (
    <>
      {/* Desktop Navigation (Right Side) */}
      <motion.nav 
        className="hidden md:flex fixed right-0 top-0 bottom-0 z-50 flex-col justify-center items-end pr-6 md:pr-12 pointer-events-none"
      >
        <div className="flex flex-col space-y-6 pointer-events-auto">
          {links.map((link) => {
            const isActive = isLinkActive(link.sectionId, link.matchPaths);
            return (
              <Link key={link.name} href={link.href} className="group flex items-center justify-end space-x-4 cursor-pointer">
                  <div className={`flex flex-col items-end transition-all duration-300 ${isActive ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4 group-hover:opacity-50 group-hover:translate-x-2'}`}>
                     <span className="text-[10px] font-mono text-primary tracking-widest">{link.id}</span>
                     <span className="text-sm font-heading font-bold text-white tracking-widest">{link.name}</span>
                  </div>
                  
                  <div className={`relative w-1.5 h-1.5 transition-all duration-300 ${isActive ? 'bg-primary scale-150 shadow-[0_0_10px_rgba(6,182,212,0.8)]' : 'bg-white/20 group-hover:bg-white/50'}`}>
                     {isActive && (
                       <motion.div 
                         layoutId="activeNavDesktop"
                         className="absolute inset-0 bg-primary blur-[2px]"
                         transition={{ type: "spring", stiffness: 300, damping: 30 }}
                       />
                     )}
                  </div>
              </Link>
            )
          })}
        </div>
        
        {/* Decorative Line */}
        <div className="absolute right-[27px] md:right-[51px] top-1/2 -translate-y-1/2 w-[1px] h-[40vh] bg-white/10 -z-10"></div>
      </motion.nav>

      {/* Mobile Navigation (Bottom Bar) */}
      <motion.nav 
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-lg border-t border-white/10 px-2 safe-area-pb"
        style={{ paddingBottom: 'max(env(safe-area-inset-bottom), 12px)' }}
      >
        <div className="flex justify-around items-center max-w-lg mx-auto py-2">
          {links.map((link) => {
            const isActive = isLinkActive(link.sectionId, link.matchPaths);
            return (
              <Link 
                key={link.name} 
                href={link.href} 
                className={`flex flex-col items-center justify-center py-2 px-3 min-w-[56px] min-h-[48px] cursor-pointer touch-manipulation transition-colors ${isActive ? 'text-primary' : 'text-white/50 active:text-white/80'}`}
              >
                  <span className="text-[9px] sm:text-[10px] font-heading font-bold tracking-widest whitespace-nowrap">{link.name}</span>
                  <div className={`w-1.5 h-1.5 rounded-full transition-all duration-300 mt-1 ${isActive ? 'bg-primary shadow-[0_0_8px_rgba(6,182,212,0.8)]' : 'bg-transparent'}`}></div>
              </Link>
            )
          })}
        </div>
      </motion.nav>
    </>
  );
};

export default Nav;
