import PageTransition from "@/components/PageTransition";
import { motion } from "framer-motion";

export default function CV() {
  return (
    <PageTransition className="flex flex-col justify-center h-full">
      <div className="max-w-4xl mx-auto w-full px-4 pb-24 md:pb-0">
        <div className="flex items-baseline gap-4 mb-8 md:mb-12 border-b border-white/10 pb-4">
          <span className="font-mono text-primary text-xl">03.</span>
          <h1 className="font-heading text-3xl md:text-6xl font-bold text-white">
            CURRICULUM VITAE
          </h1>
        </div>
        
        <div className="md:h-[60vh] md:overflow-y-auto md:pr-6 custom-scrollbar relative pb-12">
          {/* Timeline Line */}
          <div className="absolute left-2 top-0 bottom-0 w-[1px] bg-white/10"></div>

          <div className="space-y-12 md:space-y-16 pl-12">
            {[
              { role: "Advanced Analytics Leader", company: "Tech Corp", year: "2020 - Present" },
              { role: "Senior Data Scientist", company: "Innovation Labs", year: "2017 - 2020" },
              { role: "UX Researcher", company: "Creative Agency", year: "2015 - 2017" }
            ].map((job, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative group"
              >
                {/* Timeline Dot */}
                <div className="absolute -left-[45px] top-2 w-3 h-3 rounded-full bg-background border border-primary group-hover:bg-primary transition-colors shadow-[0_0_10px_rgba(6,182,212,0.3)]"></div>
                
                <span className="text-xs font-mono text-primary mb-2 block tracking-widest">{job.year}</span>
                <h3 className="text-2xl md:text-3xl font-heading text-white mb-1 group-hover:text-primary transition-colors">{job.role}</h3>
                <p className="text-lg md:text-xl text-white/60 mb-4">{job.company}</p>
                <p className="text-muted-foreground leading-relaxed max-w-2xl text-sm md:text-base">
                  Leading strategic initiatives at the intersection of data science and customer experience.
                  Driving value through predictive modeling and AI implementations. Orchestrating cross-functional teams to deliver high-impact solutions.
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
