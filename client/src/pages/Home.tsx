import PageTransition from "@/components/PageTransition";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <PageTransition className="flex flex-col justify-center items-center md:items-start h-full pt-16 md:pt-24">
      <div className="relative z-20 px-4 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="overflow-hidden"
        >
          <h1 className="font-heading text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold tracking-wider text-white leading-none">
            MICHAEL
          </h1>
          <h1 className="font-heading text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-cyan-400 leading-none -mt-1">
            VICENZINO
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="mt-6 flex items-center gap-4"
        >
          <div className="h-[1px] w-12 bg-primary"></div>
          <p className="font-sans text-sm md:text-base tracking-[0.15em] text-primary/90 uppercase font-medium">
            AI & Data Strategy Leader | Artist
          </p>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="mt-4 max-w-lg text-muted-foreground"
        >
          <p className="leading-relaxed text-sm md:text-base">
            Blending analytical precision with creative vision. I leverage AI and advanced analytics to drive strategic decisions, while exploring the intersection of technology and art through both AI-generated and hand-drawn works.
          </p>
        </motion.div>
      </div>
    </PageTransition>
  );
}
