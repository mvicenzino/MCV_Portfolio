import PageTransition from "@/components/PageTransition";
import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import type { CvEntry } from "@shared/schema";

export default function CV() {
  const { data: cvEntries, isLoading } = useQuery({
    queryKey: ["cvEntries"],
    queryFn: async () => {
      const response = await fetch("/api/cv-entries");
      if (!response.ok) throw new Error("Failed to fetch CV entries");
      return response.json() as Promise<CvEntry[]>;
    },
  });

  return (
    <PageTransition className="flex flex-col justify-center h-full">
      <div className="max-w-4xl mx-auto w-full px-4 pb-24 md:pb-0">
        <div className="flex items-baseline gap-4 mb-8 md:mb-12 border-b border-white/10 pb-4">
          <span className="font-mono text-primary text-xl">03.</span>
          <h1 className="font-heading text-3xl md:text-6xl font-bold text-white">
            CURRICULUM VITAE
          </h1>
        </div>
        
        {isLoading ? (
          <div className="flex items-center justify-center h-[40vh]">
            <span className="font-mono text-primary animate-pulse">LOADING...</span>
          </div>
        ) : (
          <div className="relative pb-12">
            {/* Timeline Line */}
            <div className="absolute left-2 top-0 bottom-0 w-[1px] bg-white/10"></div>

            <div className="space-y-12 md:space-y-16 pl-12">
              {cvEntries?.map((entry, i) => (
                <motion.div 
                  key={entry.id}
                  data-testid={`card-cv-entry-${entry.id}`}
                  initial={{ opacity: 0, x: -50, filter: "blur(5px)" }}
                  whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.6, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
                  className="relative group"
                >
                  {/* Timeline Dot */}
                  <div className="absolute -left-[45px] top-2 w-3 h-3 rounded-full bg-background border border-primary group-hover:bg-primary transition-colors shadow-[0_0_10px_rgba(6,182,212,0.3)]"></div>
                  
                  <span className="text-xs font-mono text-primary mb-2 block tracking-widest">
                    {entry.period}
                  </span>
                  <h3 
                    className="text-2xl md:text-3xl font-heading text-white mb-1 group-hover:text-primary transition-colors"
                    data-testid={`text-cv-role-${entry.id}`}
                  >
                    {entry.role}
                  </h3>
                  <p className="text-lg md:text-xl text-white/60 mb-4">{entry.company}</p>
                  <p className="text-muted-foreground leading-relaxed max-w-2xl text-sm md:text-base">
                    {entry.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>
    </PageTransition>
  );
}
