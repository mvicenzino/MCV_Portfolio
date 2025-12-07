import { motion, AnimatePresence } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { useState, useEffect } from "react";
import type { Project } from "@shared/schema";

export default function Work() {
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 640);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);
  
  const { data: projects, isLoading } = useQuery({
    queryKey: ["projects"],
    queryFn: async () => {
      const response = await fetch("/api/projects");
      if (!response.ok) throw new Error("Failed to fetch projects");
      return response.json() as Promise<Project[]>;
    },
  });

  const expandedProject = projects?.find(p => p.id === expandedId);

  return (
    <div className="flex flex-col pt-16 sm:pt-20 md:pt-24 flex-1 overflow-y-auto pb-24 md:pb-8 scroll-smooth" data-scrollable="true">
      <div className="max-w-6xl mx-auto w-full px-4 sm:px-6 md:px-8 pb-24">
        <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-4 mb-6 sm:mb-8 md:mb-12 border-b border-white/10 pb-3 sm:pb-4">
          <span className="font-mono text-primary text-base sm:text-xl">02.</span>
          <h1 className="font-heading text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-bold text-white">
            SELECTED WORK
          </h1>
        </div>
        
        {isLoading ? (
          <div className="flex items-center justify-center h-[40vh]">
            <span className="font-mono text-primary animate-pulse">LOADING...</span>
          </div>
        ) : !projects || projects.length === 0 ? (
          <div className="flex items-center justify-center h-[40vh]">
            <span className="font-mono text-muted-foreground">No projects found</span>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-6 md:gap-8 pb-12">
            {projects.map((project, index) => (
              <motion.div 
                key={project.id}
                layoutId={isMobile ? undefined : `project-${project.id}`}
                data-testid={`card-project-${project.id}`}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: isMobile ? 0 : index * 0.03 }}
                whileHover={isMobile ? undefined : { scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setExpandedId(project.id)}
                className="bg-card/40 border border-white/10 rounded-sm p-4 sm:p-5 md:p-6 hover:border-primary/50 active:border-primary/50 transition-colors group cursor-pointer relative overflow-hidden flex flex-col justify-end min-h-[140px] sm:min-h-[180px] md:min-h-[200px] touch-manipulation active:bg-primary/5"
              >
                {/* Glitch overlay on hover */}
                <div className="absolute inset-0 bg-primary/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                
                <div className="relative z-10">
                  <motion.span layoutId={`category-${project.id}`} className="font-mono text-[10px] sm:text-xs text-primary/70 mb-1 sm:mb-2 block">
                    {project.category.toUpperCase()}
                  </motion.span>
                  <motion.h3 
                    layoutId={`title-${project.id}`}
                    className="font-heading text-lg sm:text-xl md:text-2xl text-white mb-1"
                    data-testid={`text-project-title-${project.id}`}
                  >
                    {project.title}
                  </motion.h3>
                  <motion.p layoutId={`desc-${project.id}`} className="text-muted-foreground font-sans text-xs sm:text-sm line-clamp-2">
                    {project.description}
                  </motion.p>
                  {project.tags && project.tags.length > 0 && (
                    <motion.div layoutId={`tags-${project.id}`} className="flex flex-wrap gap-1.5 sm:gap-2 mt-2 sm:mt-3">
                      {project.tags.slice(0, 3).map((tag, i) => (
                        <span 
                          key={i} 
                          className="text-[10px] sm:text-xs font-mono text-primary/60 border border-primary/20 px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-sm"
                        >
                          {tag}
                        </span>
                      ))}
                      {project.tags.length > 3 && (
                        <span className="text-[10px] sm:text-xs font-mono text-primary/40">
                          +{project.tags.length - 3}
                        </span>
                      )}
                    </motion.div>
                  )}
                </div>
                
                {/* Decor corner */}
                <div className="absolute top-0 right-0 p-2 opacity-0 group-hover:opacity-100 transition-opacity">
                   <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M0 0H20V20" stroke="currentColor" className="text-primary"/>
                   </svg>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Expanded Project Modal */}
      <AnimatePresence mode="wait">
        {expandedId && expandedProject && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setExpandedId(null)}
              className="fixed inset-0 bg-background/90 backdrop-blur-md z-[100]"
            />
            
            {/* Expanded Card */}
            <div className="fixed inset-0 z-[101] flex items-end sm:items-center justify-center sm:p-4 md:p-8 pointer-events-none overflow-hidden">
              <motion.div
                layoutId={isMobile ? undefined : `project-${expandedId}`}
                initial={isMobile ? { opacity: 0, y: 100 } : undefined}
                animate={isMobile ? { opacity: 1, y: 0 } : undefined}
                exit={isMobile ? { opacity: 0, y: 100 } : undefined}
                className="bg-card border-t sm:border border-primary/30 sm:rounded-sm w-full sm:max-w-4xl h-[90vh] sm:h-auto sm:max-h-[85vh] pointer-events-auto relative flex flex-col will-change-transform"
                transition={{ duration: 0.25, ease: "easeOut" }}
              >
                {/* Sticky Header with Close Button */}
                <div className="sticky top-0 z-20 bg-card/95 backdrop-blur-xl border-b border-white/10 sm:border-none px-4 sm:px-6 md:px-8 py-3 sm:py-0 sm:absolute sm:top-4 sm:right-4 sm:p-0 sm:bg-transparent sm:backdrop-blur-none flex items-center justify-between sm:block">
                  <span className="font-mono text-[10px] text-primary/70 tracking-widest sm:hidden">
                    {expandedProject.category.toUpperCase()}
                  </span>
                  <button
                    onClick={() => setExpandedId(null)}
                    className="w-10 h-10 sm:w-10 sm:h-10 flex items-center justify-center border border-white/20 hover:border-primary active:border-primary hover:bg-primary/10 active:bg-primary/10 transition-all rounded-sm group touch-manipulation bg-card/80 sm:bg-transparent"
                    data-testid="button-close-project"
                  >
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="text-white group-hover:text-primary group-active:text-primary transition-colors">
                      <path d="M1 1L13 13M1 13L13 1" stroke="currentColor" strokeWidth="2"/>
                    </svg>
                  </button>
                </div>
                
                {/* Scrollable Content */}
                <div className="flex-1 overflow-y-auto overscroll-contain p-4 sm:p-6 md:p-8 pt-2 sm:pt-6 scroll-smooth touch-pan-y">

                {/* Screenshot or Placeholder */}
                {expandedProject.title === "Mobile Games" ? (
                  <div className="w-full aspect-video bg-gradient-to-br from-white/5 to-white/0 border border-white/10 rounded-sm mb-6 relative overflow-hidden">
                    <div className="absolute inset-0 flex items-center justify-center">
                      {/* BubblePop - left side, behind */}
                      <div className="absolute left-[2%] top-[8%] w-[45%] h-[80%] transform -rotate-3 shadow-2xl shadow-primary/20 border border-white/20 rounded-sm overflow-hidden z-10 hover:z-40 transition-all duration-300 hover:scale-105">
                        <img 
                          src="/attached_assets/image_1764943146882.png" 
                          alt="BubblePop Game"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      {/* Kiddo Chore - center, middle layer */}
                      <div className="absolute left-[28%] top-[5%] w-[45%] h-[85%] transform rotate-1 shadow-2xl shadow-blue-500/30 border border-blue-400/30 rounded-sm overflow-hidden z-20 hover:z-40 transition-all duration-300 hover:scale-105">
                        <img 
                          src="/attached_assets/screenshot-1765110748526.png" 
                          alt="Kiddo Chore App"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      {/* Chicken Invaders - right side, front */}
                      <div className="absolute right-[2%] top-[10%] w-[45%] h-[80%] transform rotate-3 shadow-2xl shadow-cyan-500/30 border border-primary/30 rounded-sm overflow-hidden z-30 hover:z-40 transition-all duration-300 hover:scale-105">
                        <img 
                          src="/attached_assets/image_1764943207622.png" 
                          alt="Chicken Invaders Game"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                  </div>
                ) : expandedProject.title === "Enterprise Analytics Platform" ? (
                  <div className="w-full aspect-video bg-gradient-to-br from-white/5 to-white/0 border border-white/10 rounded-sm mb-6 relative overflow-hidden">
                    <div className="absolute inset-0">
                      {/* User Flow Diagram - background, bottom */}
                      <div className="absolute left-[2%] bottom-[5%] w-[35%] h-[40%] transform -rotate-2 shadow-xl shadow-black/30 border border-white/10 rounded-sm overflow-hidden z-10 hover:z-50 transition-all duration-300 hover:scale-110">
                        <img 
                          src="/attached_assets/image_1764943484714.png" 
                          alt="User Flow Diagram"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      {/* Dashboard Catalog - left middle */}
                      <div className="absolute left-[8%] top-[8%] w-[45%] h-[55%] transform rotate-1 shadow-xl shadow-primary/20 border border-white/20 rounded-sm overflow-hidden z-20 hover:z-50 transition-all duration-300 hover:scale-105">
                        <img 
                          src="/attached_assets/image_1764943443781.png" 
                          alt="Dashboard Catalog"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      {/* Search Results - right top */}
                      <div className="absolute right-[5%] top-[5%] w-[48%] h-[60%] transform -rotate-1 shadow-xl shadow-cyan-500/20 border border-primary/30 rounded-sm overflow-hidden z-30 hover:z-50 transition-all duration-300 hover:scale-105">
                        <img 
                          src="/attached_assets/image_1764943462963.png" 
                          alt="Analytics Dashboard"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      {/* Course Library - right bottom, front */}
                      <div className="absolute right-[15%] bottom-[8%] w-[42%] h-[50%] transform rotate-2 shadow-2xl shadow-primary/30 border border-primary/40 rounded-sm overflow-hidden z-40 hover:z-50 transition-all duration-300 hover:scale-105">
                        <img 
                          src="/attached_assets/image_1764943355234.png" 
                          alt="Course Library"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                  </div>
                ) : expandedProject.imageUrl ? (
                  <div className="w-full aspect-video bg-gradient-to-br from-white/5 to-white/0 border border-white/10 rounded-sm mb-6 relative overflow-hidden">
                    <img 
                      src={expandedProject.imageUrl} 
                      alt={expandedProject.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="w-full aspect-video bg-gradient-to-br from-white/5 to-white/0 border border-white/10 rounded-sm mb-6 flex items-center justify-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(6,182,212,0.03)_50%,transparent_75%)] bg-[length:20px_20px]"></div>
                    <div className="text-center z-10">
                      <div className="w-16 h-16 mx-auto mb-4 border border-primary/30 rounded-sm flex items-center justify-center">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-primary/50">
                          <rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="1.5"/>
                          <circle cx="8.5" cy="8.5" r="1.5" fill="currentColor"/>
                          <path d="M21 15L16 10L11 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                          <path d="M14 18L10 14L3 21" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                        </svg>
                      </div>
                      <span className="font-mono text-xs text-primary/50 tracking-widest">PROJECT SCREENSHOT</span>
                    </div>
                  </div>
                )}

                {/* Content */}
                <span className="font-mono text-[10px] sm:text-xs text-primary mb-2 sm:mb-3 block tracking-widest hidden sm:block">
                  {expandedProject.category.toUpperCase()}
                </span>
                
                <h3 className="font-heading text-xl sm:text-2xl md:text-4xl text-white mb-3 sm:mb-4 pr-2 sm:pr-10">
                  {expandedProject.title}
                </h3>
                
                <p className="text-muted-foreground font-sans text-sm sm:text-base md:text-lg leading-relaxed mb-4 sm:mb-6">
                  {expandedProject.description}
                </p>

                {/* Tech Stack */}
                {expandedProject.tags && expandedProject.tags.length > 0 && (
                  <div className="mb-4 sm:mb-6">
                    <h4 className="font-mono text-[10px] sm:text-xs text-primary/70 mb-2 sm:mb-3 uppercase tracking-widest">Tech Stack</h4>
                    <div className="flex flex-wrap gap-2 sm:gap-3">
                      {expandedProject.tags.map((tag, i) => (
                        <span 
                          key={i} 
                          className="text-xs sm:text-sm font-mono text-white/80 border border-primary/30 bg-primary/5 px-2 sm:px-4 py-1 sm:py-2 rounded-sm"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* View Project Link */}
                {expandedProject.url && (
                  <div className="mt-4 sm:mt-6">
                    <a 
                      href={expandedProject.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-testid={`link-project-${expandedProject.id}`}
                      className="inline-flex items-center gap-2 font-mono text-sm sm:text-base text-primary border border-primary/50 bg-primary/10 px-4 sm:px-6 py-2 sm:py-3 rounded-sm hover:bg-primary/20 hover:border-primary transition-all duration-300 group"
                    >
                      <span>View Project</span>
                      <svg 
                        className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300" 
                        fill="none" 
                        viewBox="0 0 24 24" 
                        stroke="currentColor"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </a>
                  </div>
                )}
                </div>

                {/* Decorative Elements - hidden on mobile */}
                <div className="hidden sm:block absolute top-0 left-0 w-8 h-8 border-t border-l border-primary/50"></div>
                <div className="hidden sm:block absolute bottom-0 right-0 w-8 h-8 border-b border-r border-primary/50"></div>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
