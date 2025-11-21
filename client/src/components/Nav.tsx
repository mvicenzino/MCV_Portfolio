import { Link } from "wouter";
import { motion } from "framer-motion";

const Nav = () => {
  const links = [
    { name: "WORK", href: "/work" },
    { name: "ART", href: "/art" },
    { name: "CV", href: "/cv" },
    { name: "CONTACT", href: "/contact" },
  ];

  return (
    <motion.nav 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-6 py-6 md:px-12 mix-blend-difference"
    >
      <Link href="/">
        <a className="text-white font-heading font-bold text-xl tracking-widest hover:text-primary transition-colors">
          MV
        </a>
      </Link>

      <div className="hidden md:flex items-center space-x-8">
        {links.map((link) => (
          <a 
            key={link.name} 
            href={link.href}
            className="text-sm font-sans tracking-[0.2em] text-white/80 hover:text-primary transition-colors relative group"
          >
            {link.name}
            <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-primary transition-all duration-300 group-hover:w-full"></span>
          </a>
        ))}
      </div>

      {/* Mobile Menu Button Placeholder - can be expanded later */}
      <button className="md:hidden text-white">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 9h16.5m-16.5 6.75h16.5" />
        </svg>
      </button>
    </motion.nav>
  );
};

export default Nav;
