import Nav from "@/components/Nav";
import { motion } from "framer-motion";

export default function Art() {
  return (
    <main className="bg-background min-h-screen w-full text-foreground pt-24 px-6">
      <Nav />
      <div className="max-w-5xl mx-auto">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-heading text-4xl md:text-6xl font-bold mb-8 text-primary"
        >
          ART & CREATIVITY
        </motion.h1>
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <motion.div 
              key={item}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: item * 0.1 }}
              className="bg-card border border-border rounded-lg overflow-hidden hover:border-primary/50 transition-colors break-inside-avoid"
            >
              <div className={`w-full bg-muted/20 ${item % 2 === 0 ? 'aspect-[3/4]' : 'aspect-square'} flex items-center justify-center`}>
                <span className="text-muted-foreground font-heading text-xs">ARTWORK {item}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  );
}
