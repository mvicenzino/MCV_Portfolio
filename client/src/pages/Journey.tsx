import { motion } from "framer-motion";

export default function Journey() {
  return (
    <div className="flex flex-col pt-16 sm:pt-20 md:pt-24 flex-1 overflow-y-auto pb-24 md:pb-8" data-scrollable="true">
      <div className="max-w-4xl mx-auto w-full px-4 sm:px-6 md:px-8 pb-24">
        <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-4 mb-6 sm:mb-8 md:mb-12 border-b border-white/10 pb-3 sm:pb-4">
          <span className="font-mono text-primary text-base sm:text-xl">01.</span>
          <h1 className="font-heading text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-bold text-white">
            MY JOURNEY
          </h1>
        </div>

        <div className="space-y-8 md:space-y-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="prose prose-invert max-w-none"
          >
            <p className="text-muted-foreground text-base sm:text-lg md:text-xl leading-relaxed">
              My journey has always followed a simple belief: <span className="text-white font-medium">creativity and technology can elevate people's lives when they're brought together with intention.</span> I began in design, captivated by the idea that clarity and empathy could transform something complex into something usable and meaningful. I didn't know it at the time, but that foundation would shape every chapter that followed.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="bg-card/30 backdrop-blur-sm border border-primary/30 p-6 sm:p-8 md:p-10 relative"
          >
            <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-primary"></div>
            <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-primary"></div>
            
            <div className="font-mono text-primary text-xs sm:text-sm mb-3 tracking-widest">1997 // DEFINING MOMENT</div>
            <h3 className="font-heading text-xl sm:text-2xl md:text-3xl text-white mb-4">Deep Blue vs. Garry Kasparov</h3>
            <p className="text-muted-foreground text-base sm:text-lg leading-relaxed mb-4">
              One of the first defining moments came in 1997, when I led the creative direction for IBM's historic Deep Blue vs. Garry Kasparov rematch. Standing behind the scenes of an event where a world champion faced a machine didn't just change my career—<span className="text-primary">it reframed how I saw the future.</span> It was the earliest glimpse of what would become modern AI, a moment that revealed both the promise and responsibility of building technology that interacts directly with human intelligence. That experience stayed with me, quietly influencing the choices I'd make years later.
            </p>
            <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
              The poster from that match now lives in the <a href="https://americanhistory.si.edu/collections/object/nmah_1022949" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-primary/80 underline underline-offset-2 transition-colors">Smithsonian Institution's permanent collection</a>—a small reminder that some moments become history.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p className="text-muted-foreground text-base sm:text-lg md:text-xl leading-relaxed mb-6">
              As I stepped deeper into analytics, product strategy, and ultimately AI, I realized that I wasn't leaving design behind—I was expanding it.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 my-8">
              <div className="bg-card/20 border border-white/10 p-5 sm:p-6 text-center hover:border-primary/50 transition-colors">
                <div className="font-mono text-primary text-xs mb-2">DISCIPLINE 01</div>
                <h4 className="font-heading text-lg sm:text-xl text-white mb-2">Design</h4>
                <p className="text-muted-foreground text-sm">Taught me to see <span className="text-white">systems</span></p>
              </div>
              <div className="bg-card/20 border border-white/10 p-5 sm:p-6 text-center hover:border-primary/50 transition-colors">
                <div className="font-mono text-primary text-xs mb-2">DISCIPLINE 02</div>
                <h4 className="font-heading text-lg sm:text-xl text-white mb-2">Analytics</h4>
                <p className="text-muted-foreground text-sm">Taught me to see <span className="text-white">truth</span></p>
              </div>
              <div className="bg-card/20 border border-white/10 p-5 sm:p-6 text-center hover:border-primary/50 transition-colors">
                <div className="font-mono text-primary text-xs mb-2">DISCIPLINE 03</div>
                <h4 className="font-heading text-lg sm:text-xl text-white mb-2">AI</h4>
                <p className="text-muted-foreground text-sm">Taught me to see <span className="text-white">possibility</span></p>
              </div>
            </div>
            
            <p className="text-muted-foreground text-base sm:text-lg leading-relaxed">
              Those disciplines didn't pull me in different directions; they pulled together into a single path.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h3 className="font-heading text-xl sm:text-2xl md:text-3xl text-white mb-4">Today</h3>
            <p className="text-muted-foreground text-base sm:text-lg md:text-xl leading-relaxed">
              Today, I'm focused on building tools, teams, and experiences that sit at the intersection of creativity, data, and AI. Whether I'm shaping analytics strategies for global organizations, designing products that simplify life for families, or exploring the next generation of AI-assisted decision-making, my goal is the same: <span className="text-white font-medium">use technology as a force multiplier for clarity, connection, and human potential.</span>
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="border-l-2 border-primary pl-6 sm:pl-8"
          >
            <p className="text-muted-foreground text-base sm:text-lg leading-relaxed mb-4">
              This journey isn't just about where I started.<br />
              It's about where I'm heading—and what I believe:
            </p>
            <p className="text-white text-lg sm:text-xl md:text-2xl font-medium leading-relaxed">
              We're entering an era where design, analytics, and AI aren't separate lanes. They're one engine. And when we use them together with purpose, we can build things that truly make life better.
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
