import Nav from "@/components/Nav";
import { motion } from "framer-motion";

export default function Work() {
  return (
    <main className="bg-background min-h-screen w-full text-foreground pt-24 px-6">
      <Nav />
      <div className="max-w-5xl mx-auto">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-heading text-4xl md:text-6xl font-bold mb-8 text-primary"
        >
          SELECTED WORK
        </motion.h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {[1, 2, 3, 4].map((item) => (
            <motion.div 
              key={item}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: item * 0.1 }}
              className="bg-card border border-border aspect-video rounded-lg p-6 hover:border-primary/50 transition-colors group cursor-pointer relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative z-10 h-full flex flex-col justify-end">
                <h3 className="font-heading text-xl">Project {item}</h3>
                <p className="text-muted-foreground font-sans text-sm mt-2">Analytics & Strategy</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  );
}
