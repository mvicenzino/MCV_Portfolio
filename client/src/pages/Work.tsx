import PageTransition from "@/components/PageTransition";
import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import type { Project } from "@shared/schema";

export default function Work() {
  const { data: projects, isLoading } = useQuery({
    queryKey: ["projects"],
    queryFn: async () => {
      const response = await fetch("/api/projects");
      if (!response.ok) throw new Error("Failed to fetch projects");
      return response.json() as Promise<Project[]>;
    },
  });

  return (
    <PageTransition className="flex flex-col justify-center h-full">
      <div className="max-w-6xl mx-auto w-full px-4 pb-24 md:pb-0">
        <div className="flex items-baseline gap-4 mb-8 md:mb-12 border-b border-white/10 pb-4">
          <span className="font-mono text-primary text-xl">01.</span>
          <h1 className="font-heading text-3xl md:text-6xl font-bold text-white">
            SELECTED WORK
          </h1>
        </div>
        
        {isLoading ? (
          <div className="flex items-center justify-center h-[40vh]">
            <span className="font-mono text-primary animate-pulse">LOADING...</span>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 pb-12">
            {projects?.map((project, index) => (
              <motion.div 
                key={project.id}
                data-testid={`card-project-${project.id}`}
                initial={{ opacity: 0, y: 50, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ scale: 1.02, backgroundColor: "hsl(var(--card) / 0.8)" }}
                className="bg-card/40 backdrop-blur-sm border border-white/10 aspect-video rounded-sm p-6 hover:border-primary/50 transition-all group cursor-pointer relative overflow-hidden flex flex-col justify-end min-h-[200px]"
              >
                {/* Glitch overlay on hover */}
                <div className="absolute inset-0 bg-primary/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                
                <div className="relative z-10">
                  <span className="font-mono text-xs text-primary/70 mb-2 block">
                    {project.category.toUpperCase()}
                  </span>
                  <h3 
                    className="font-heading text-xl md:text-2xl text-white mb-1"
                    data-testid={`text-project-title-${project.id}`}
                  >
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground font-sans text-sm line-clamp-2">
                    {project.description}
                  </p>
                  {project.tags && project.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-3">
                      {project.tags.map((tag, i) => (
                        <span 
                          key={i} 
                          className="text-xs font-mono text-primary/60 border border-primary/20 px-2 py-1 rounded-sm"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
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
    </PageTransition>
  );
}
