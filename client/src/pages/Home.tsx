import { motion } from "framer-motion";
import { useLocation } from "wouter";
import { useState, useEffect } from "react";
const profileImage = "/attached_assets/58D72056-F24E-4C66-988B-6AF2B8EC546E_1_102_o_1764812960489.jpeg";

function TypewriterText({ text, delay = 0, speed = 30 }: { text: string; delay?: number; speed?: number }) {
  const [displayedText, setDisplayedText] = useState("");
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;
    let currentIndex = 0;
    
    const startTyping = () => {
      const typeNextChar = () => {
        if (currentIndex < text.length) {
          setDisplayedText(text.slice(0, currentIndex + 1));
          currentIndex++;
          timeout = setTimeout(typeNextChar, speed + Math.random() * 20);
        } else {
          setIsComplete(true);
        }
      };
      typeNextChar();
    };

    timeout = setTimeout(startTyping, delay);
    return () => clearTimeout(timeout);
  }, [text, delay, speed]);

  return (
    <span>
      {displayedText}
      {!isComplete && (
        <motion.span
          animate={{ opacity: [1, 0] }}
          transition={{ duration: 0.5, repeat: Infinity }}
          className="inline-block w-[2px] h-[1em] bg-primary ml-1 align-middle"
        />
      )}
    </span>
  );
}

function PixelImage({ src, alt }: { src: string; alt: string }) {
  const [isAssembled, setIsAssembled] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const gridSize = 16;
  
  const pixels = [];
  for (let row = 0; row < gridSize; row++) {
    for (let col = 0; col < gridSize; col++) {
      const angle = Math.random() * Math.PI * 2;
      const distance = 80 + Math.random() * 120;
      pixels.push({ 
        row, 
        col, 
        id: `${row}-${col}`,
        startX: Math.cos(angle) * distance,
        startY: Math.sin(angle) * distance,
        shade: Math.random() > 0.5 ? 'bg-white' : 'bg-gray-400',
      });
    }
  }

  useEffect(() => {
    if (imageLoaded) {
      const timer = setTimeout(() => setIsAssembled(true), 100);
      return () => clearTimeout(timer);
    }
  }, [imageLoaded]);

  return (
    <div className="w-full h-full relative overflow-hidden rounded-sm">
      <img 
        src={src} 
        alt={alt}
        onLoad={() => setImageLoaded(true)}
        className={`w-full h-full object-cover transition-all duration-700 ${isAssembled ? 'opacity-100 grayscale hover:grayscale-0' : 'opacity-0'}`}
      />
      {imageLoaded && (
        <div 
          className="absolute inset-0 pointer-events-none"
          style={{ 
            display: 'grid',
            gridTemplateColumns: `repeat(${gridSize}, 1fr)`,
            gridTemplateRows: `repeat(${gridSize}, 1fr)`,
          }}
        >
          {pixels.map(({ row, col, id, startX, startY, shade }) => {
            const centerDistance = Math.sqrt(Math.pow(row - gridSize/2, 2) + Math.pow(col - gridSize/2, 2));
            const delay = centerDistance * 0.02;
            
            return (
              <motion.div
                key={id}
                initial={{ 
                  opacity: 0.9, 
                  x: startX, 
                  y: startY, 
                  scale: 0.3,
                }}
                animate={{ 
                  opacity: isAssembled ? 0 : 0.9, 
                  x: 0, 
                  y: 0, 
                  scale: 1,
                }}
                transition={{ 
                  type: "spring",
                  stiffness: 30,
                  damping: 15,
                  mass: 1.2,
                  delay: delay * 1.5,
                }}
                className={`${shade} rounded-[1px]`}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}

const sectionTiles = [
  { 
    id: "01", 
    name: "SERVICES", 
    path: "/services-detail", 
    description: "What I offer",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
      </svg>
    )
  },
  { 
    id: "02", 
    name: "WORK", 
    path: "/work", 
    description: "Strategic projects & products",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="2" y="3" width="20" height="14" rx="2"/>
        <path d="M8 21h8M12 17v4"/>
      </svg>
    )
  },
  { 
    id: "03", 
    name: "ART", 
    path: "/art", 
    description: "AI-generated & original works",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 2L2 7l10 5 10-5-10-5z"/>
        <path d="M2 17l10 5 10-5"/>
        <path d="M2 12l10 5 10-5"/>
      </svg>
    )
  },
  { 
    id: "04", 
    name: "CV", 
    path: "/cv", 
    description: "Experience & expertise",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
        <path d="M14 2v6h6"/>
        <path d="M16 13H8M16 17H8M10 9H8"/>
      </svg>
    )
  },
  { 
    id: "05", 
    name: "JOURNEY", 
    path: "/journey", 
    description: "My story & vision",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="10"/>
        <path d="M12 2a10 10 0 0 1 0 20"/>
        <path d="M12 8v8M8 12h8"/>
      </svg>
    )
  },
  { 
    id: "06", 
    name: "CONTACT", 
    path: "/contact", 
    description: "Let's connect",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
        <path d="M22 6l-10 7L2 6"/>
      </svg>
    )
  },
];

export default function Home() {
  const [, setLocation] = useLocation();

  return (
    <div className="flex flex-col justify-start sm:justify-center items-center min-h-full pt-6 pb-8 sm:py-12 md:py-16 px-4 sm:px-6 md:px-12 lg:px-16 overflow-y-auto" data-scrollable="true">
      <div className="relative z-20 w-full max-w-6xl mx-auto">
        <div className="flex flex-col lg:grid lg:grid-cols-2 gap-4 sm:gap-8 lg:gap-16 items-center lg:items-start">
          {/* Left side - Hero content */}
          <div className="w-full text-center lg:text-left">
            {/* Profile image and name - stacked on mobile, side by side on tablet+ */}
            <div className="flex flex-col sm:flex-row items-center sm:items-center gap-4 sm:gap-6 mb-4 sm:mb-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="relative flex-shrink-0"
              >
                <div className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 lg:w-36 lg:h-36 relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/20 to-blue-500/20 rounded-sm blur-xl" />
                  <div className="absolute inset-0 border border-primary/50 rounded-sm" />
                  <div className="absolute -top-1 -left-1 w-2 h-2 sm:w-3 sm:h-3 border-t-2 border-l-2 border-primary" />
                  <div className="absolute -top-1 -right-1 w-2 h-2 sm:w-3 sm:h-3 border-t-2 border-r-2 border-primary" />
                  <div className="absolute -bottom-1 -left-1 w-2 h-2 sm:w-3 sm:h-3 border-b-2 border-l-2 border-primary" />
                  <div className="absolute -bottom-1 -right-1 w-2 h-2 sm:w-3 sm:h-3 border-b-2 border-r-2 border-primary" />
                  <PixelImage src={profileImage} alt="Michael Vicenzino" />
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="overflow-hidden"
              >
                <h1 className="font-heading text-xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold tracking-wider text-white leading-none">
                  MICHAEL
                </h1>
                <h1 className="font-heading text-xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-cyan-400 leading-none -mt-0.5 sm:-mt-1">
                  VICENZINO
                </h1>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="mt-4 sm:mt-6 flex items-center justify-center sm:justify-start gap-3 sm:gap-4"
            >
              <div className="h-[1px] w-8 sm:w-12 bg-primary"></div>
              <p className="font-sans text-xs sm:text-sm md:text-base tracking-[0.1em] sm:tracking-[0.15em] text-primary/90 uppercase font-medium">
                AI & Data Strategy Leader | Artist
              </p>
            </motion.div>
            
            <div className="mt-3 sm:mt-6 max-w-lg mx-auto lg:mx-0 text-muted-foreground">
              <p className="leading-relaxed text-xs sm:text-base md:text-lg">
                <TypewriterText 
                  text="Blending analytical precision with creative vision." 
                  delay={1200} 
                  speed={25}
                />
              </p>
              <p className="leading-relaxed text-xs sm:text-base md:text-lg mt-2 sm:mt-4">
                <TypewriterText 
                  text="I leverage AI and advanced analytics to drive strategic decisions, while exploring the intersection of technology and art through both AI-generated and hand-drawn works." 
                  delay={3000} 
                  speed={20}
                />
              </p>
            </div>

            {/* Scroll indicator - hidden on mobile to save space */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2, duration: 0.8 }}
              className="hidden sm:flex mt-8 lg:mt-10 items-center justify-center lg:justify-start gap-3"
            >
              <motion.div 
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                className="w-5 h-8 sm:w-6 sm:h-10 border border-primary/50 rounded-full flex justify-center pt-1.5 sm:pt-2"
              >
                <motion.div className="w-1 h-1.5 sm:h-2 bg-primary rounded-full" />
              </motion.div>
              <span className="font-mono text-[10px] sm:text-xs text-primary/60 tracking-widest">SCROLL TO EXPLORE</span>
            </motion.div>
          </div>

          {/* Right side - Quick navigation tiles */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6, duration: 0.8, ease: "easeOut" }}
            className="grid grid-cols-2 gap-3 sm:gap-4 w-full max-w-md lg:max-w-none mx-auto"
          >
            {sectionTiles.map((tile, index) => (
              <motion.button
                key={tile.id}
                onClick={() => setLocation(tile.path)}
                data-testid={`tile-${tile.name.toLowerCase()}`}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 + index * 0.1, duration: 0.5 }}
                whileHover={{ scale: 1.03, borderColor: "rgba(6, 182, 212, 0.5)" }}
                whileTap={{ scale: 0.97 }}
                className="group relative bg-card/30 backdrop-blur-sm border border-white/10 p-3 sm:p-5 md:p-6 text-left transition-all hover:bg-card/50 active:bg-card/60 flex flex-col justify-between overflow-hidden min-h-[90px] sm:min-h-[120px] md:aspect-square touch-manipulation"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 group-active:opacity-100 transition-opacity duration-300" />
                
                <div className="absolute top-0 right-0 w-4 h-4 sm:w-6 sm:h-6 border-t border-r border-primary/30 opacity-0 group-hover:opacity-100 group-active:opacity-100 transition-opacity" />
                <div className="absolute bottom-0 left-0 w-4 h-4 sm:w-6 sm:h-6 border-b border-l border-primary/30 opacity-0 group-hover:opacity-100 group-active:opacity-100 transition-opacity" />

                <div className="relative z-10">
                  <span className="font-mono text-[9px] sm:text-[10px] text-primary/60 tracking-widest">{tile.id}</span>
                  <div className="mt-1.5 sm:mt-2 text-primary/70 group-hover:text-primary group-active:text-primary transition-colors">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="sm:w-6 sm:h-6">
                      {tile.id === "01" && <><circle cx="12" cy="12" r="10"/><path d="M12 2a10 10 0 0 1 0 20"/><path d="M12 8v8M8 12h8"/></>}
                      {tile.id === "02" && <><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></>}
                      {tile.id === "03" && <><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></>}
                      {tile.id === "04" && <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M16 13H8M16 17H8M10 9H8"/></>}
                      {tile.id === "05" && <><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><path d="M22 6l-10 7L2 6"/></>}
                    </svg>
                  </div>
                </div>
                
                <div className="relative z-10">
                  <h3 className="font-heading text-base sm:text-lg md:text-xl text-white group-hover:text-primary group-active:text-primary transition-colors tracking-wider">
                    {tile.name}
                  </h3>
                  <p className="font-mono text-[9px] sm:text-[10px] md:text-xs text-muted-foreground mt-0.5 sm:mt-1 tracking-wide line-clamp-1">
                    {tile.description}
                  </p>
                </div>

                <motion.div 
                  className="absolute bottom-3 sm:bottom-4 right-3 sm:right-4 opacity-0 group-hover:opacity-100 group-active:opacity-100 transition-opacity"
                >
                  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="text-primary sm:w-4 sm:h-4">
                    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </motion.div>
              </motion.button>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
