import PageTransition from "@/components/PageTransition";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <PageTransition className="flex flex-col justify-center items-center md:items-start h-full">
      <div className="relative z-20 px-4 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="overflow-hidden"
        >
          <h1 className="font-heading text-4xl sm:text-5xl md:text-7xl lg:text-9xl font-bold tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-white/50 mb-2 mix-blend-difference leading-tight">
            MICHAEL
          </h1>
          <h1 className="font-heading text-4xl sm:text-5xl md:text-7xl lg:text-9xl font-bold tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-white/50 mix-blend-difference leading-tight">
            VICENZINO
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="mt-8 flex items-center gap-4"
        >
          <div className="h-[1px] w-12 bg-primary"></div>
          <p className="font-sans text-sm md:text-lg tracking-[0.2em] text-primary/90 uppercase font-medium">
            Advanced Analytics & Customer Experience Leader
          </p>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="mt-4 max-w-md text-muted-foreground"
        >
          <p className="leading-relaxed">
            Bridging the gap between artificial intelligence and human intuition. 
            Crafting data-driven strategies that resonate.
          </p>
        </motion.div>
      </div>
    </PageTransition>
  );
}
