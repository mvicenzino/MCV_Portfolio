import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";

const Nav = () => {
  const [location] = useLocation();

  const links = [
    { name: "HOME", href: "/", id: "00" },
    { name: "WORK", href: "/work", id: "01" },
    { name: "ART", href: "/art", id: "02" },
    { name: "CV", href: "/cv", id: "03" },
    { name: "CONTACT", href: "/contact", id: "04" },
  ];

  return (
    <motion.nav 
      className="fixed right-0 top-0 bottom-0 z-50 flex flex-col justify-center items-end pr-6 md:pr-12 pointer-events-none"
    >
      <div className="flex flex-col space-y-6 pointer-events-auto">
        {links.map((link) => {
          const isActive = location === link.href;
          return (
            <Link key={link.name} href={link.href}>
              <a className="group flex items-center justify-end space-x-4 cursor-pointer">
                <div className={`flex flex-col items-end transition-all duration-300 ${isActive ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4 group-hover:opacity-50 group-hover:translate-x-2'}`}>
                   <span className="text-[10px] font-mono text-primary tracking-widest">{link.id}</span>
                   <span className="text-sm font-heading font-bold text-white tracking-widest">{link.name}</span>
                </div>
                
                <div className={`relative w-1.5 h-1.5 transition-all duration-300 ${isActive ? 'bg-primary scale-150 shadow-[0_0_10px_rgba(6,182,212,0.8)]' : 'bg-white/20 group-hover:bg-white/50'}`}>
                   {isActive && (
                     <motion.div 
                       layoutId="activeNav"
                       className="absolute inset-0 bg-primary blur-[2px]"
                       transition={{ type: "spring", stiffness: 300, damping: 30 }}
                     />
                   )}
                </div>
              </a>
            </Link>
          )
        })}
      </div>
      
      {/* Decorative Line */}
      <div className="absolute right-[27px] md:right-[51px] top-1/2 -translate-y-1/2 w-[1px] h-[40vh] bg-white/10 -z-10"></div>
    </motion.nav>
  );
};

export default Nav;
