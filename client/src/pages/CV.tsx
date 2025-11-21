import Nav from "@/components/Nav";
import { motion } from "framer-motion";

export default function CV() {
  return (
    <main className="bg-background min-h-screen w-full text-foreground pt-24 px-6">
      <Nav />
      <div className="max-w-3xl mx-auto">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-heading text-4xl md:text-6xl font-bold mb-12 text-primary"
        >
          CURRICULUM VITAE
        </motion.h1>
        
        <div className="space-y-12">
          {[
            { role: "Advanced Analytics Leader", company: "Tech Corp", year: "2020 - Present" },
            { role: "Senior Data Scientist", company: "Innovation Labs", year: "2017 - 2020" },
            { role: "UX Researcher", company: "Creative Agency", year: "2015 - 2017" }
          ].map((job, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="border-l-2 border-primary/30 pl-6 py-2"
            >
              <span className="text-sm text-primary font-mono mb-2 block">{job.year}</span>
              <h3 className="text-2xl font-heading mb-1">{job.role}</h3>
              <p className="text-muted-foreground text-lg">{job.company}</p>
              <p className="mt-4 text-muted-foreground/80 leading-relaxed">
                Leading strategic initiatives at the intersection of data science and customer experience.
                Driving value through predictive modeling and AI implementations.
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  );
}
