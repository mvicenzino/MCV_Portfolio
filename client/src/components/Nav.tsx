import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";
import { useState } from "react";

const Nav = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [location] = useLocation();

  const links = [
    { name: "WORK", href: "/work" },
    { name: "ART", href: "/art" },
    { name: "CV", href: "/cv" },
    { name: "CONTACT", href: "/contact" },
  ];

  const NavLink = ({ href, children, mobile = false }: { href: string, children: React.ReactNode, mobile?: boolean }) => {
      const isActive = location === href;
      
      return (
          <Link href={href}>
            <a 
              className={`
                ${mobile ? 'text-2xl py-4 font-bold' : 'text-sm'}
                font-sans tracking-[0.2em] 
                ${isActive ? 'text-primary' : 'text-white/80'} 
                hover:text-primary transition-colors relative group
                block
                cursor-pointer
              `}
              onClick={() => mobile && setIsOpen(false)}
            >
                {children}
                {!mobile && (
                    <span className={`absolute -bottom-1 left-0 h-[1px] bg-primary transition-all duration-300 ${isActive ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
                )}
            </a>
          </Link>
      )
  }

  return (
    <motion.nav 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-6 py-6 md:px-12 mix-blend-difference"
    >
      <Link href="/">
        <a className="text-white font-heading font-bold text-xl tracking-widest hover:text-primary transition-colors cursor-pointer">
          MV
        </a>
      </Link>

      {/* Desktop Menu */}
      <div className="hidden md:flex items-center space-x-8">
        {links.map((link) => (
          <NavLink key={link.name} href={link.href}>
            {link.name}
          </NavLink>
        ))}
      </div>

      {/* Mobile Menu */}
      <div className="md:hidden">
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="text-white hover:text-primary">
                    <Menu className="h-6 w-6" />
                </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-black/95 border-l border-white/10 w-[300px] sm:w-[400px]">
                <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
                <div className="flex flex-col items-center justify-center h-full space-y-8">
                    {links.map((link) => (
                        <NavLink key={link.name} href={link.href} mobile>
                            {link.name}
                        </NavLink>
                    ))}
                </div>
            </SheetContent>
        </Sheet>
      </div>
    </motion.nav>
  );
};

export default Nav;