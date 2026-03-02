import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import type { CvEntry } from "@shared/schema";

const certifications = [
  {
    id: 1,
    name: "Anthropic AI Certification",
    issuer: "Anthropic Courses",
    date: "March 2026",
    credentialId: "3t2ya4wgtbwg",
    verifyUrl: "https://verify.skilljar.com/c/3t2ya4wgtbwg",
  },
];

const skills = [
  { name: "AI & Machine Learning", level: 90 },
  { name: "Application Development", level: 88 },
  { name: "Product Management", level: 95 },
  { name: "Strategic Planning", level: 90 },
  { name: "Cross-Functional Leadership", level: 92 },
  { name: "Data Analytics & Visualization", level: 88 },
  { name: "User Experience Design", level: 85 },
  { name: "Agile Methodologies", level: 90 },
];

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
    <div className="flex flex-col pt-16 sm:pt-20 md:pt-24 flex-1 overflow-y-auto pb-24 md:pb-8" data-scrollable="true">
      <div className="max-w-5xl mx-auto w-full px-4 sm:px-6 md:px-8 pb-24">
        <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-4 mb-6 sm:mb-8 md:mb-12 border-b border-white/10 pb-3 sm:pb-4">
          <span className="font-mono text-primary text-base sm:text-xl">04.</span>
          <h1 className="font-heading text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-bold text-white">
            CURRICULUM VITAE
          </h1>
        </div>

        {/* Professional Summary */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8 sm:mb-12 md:mb-16"
        >
          <h2 className="text-[10px] sm:text-xs font-mono text-primary mb-3 sm:mb-4 uppercase tracking-widest">Profile</h2>
          <p className="text-sm sm:text-lg md:text-xl text-muted-foreground leading-relaxed max-w-3xl">
            Bridging the gap between <span className="text-white">users and technology</span> through the power of 
            <span className="text-white"> AI</span> and <span className="text-white">Data</span>. With <span className="text-white">15+ years</span> of 
            experience, I transform complex data into strategic insights that drive executive decision-making and business growth. 
            Passionate about leveraging cutting-edge analytics and artificial intelligence to unlock value, 
            optimize customer experiences, and empower organizations to make smarter, faster decisions.
          </p>
        </motion.div>

        <div className="flex flex-col md:grid md:grid-cols-3 gap-8 sm:gap-12 md:gap-16">
          {/* Experience Column */}
          <div className="md:col-span-2 order-2 md:order-1">
            <h2 className="text-[10px] sm:text-xs font-mono text-primary mb-6 sm:mb-8 uppercase tracking-widest">Experience</h2>
            
            {isLoading ? (
              <div className="flex items-center justify-center h-[20vh]">
                <span className="font-mono text-primary animate-pulse">LOADING...</span>
              </div>
            ) : (
              <div className="relative">
                {/* Timeline Line - hidden on very small screens */}
                <div className="hidden sm:block absolute left-2 top-0 bottom-0 w-[1px] bg-white/10"></div>

                <div className="space-y-8 sm:space-y-12 sm:pl-12">
                  {cvEntries?.map((entry, i) => (
                    <motion.div 
                      key={entry.id}
                      data-testid={`card-cv-entry-${entry.id}`}
                      initial={{ opacity: 0, x: -50, filter: "blur(5px)" }}
                      whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                      viewport={{ once: true, margin: "-50px" }}
                      transition={{ duration: 0.6, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
                      className="relative group pl-0 sm:pl-0"
                    >
                      {/* Timeline Dot - hidden on very small screens */}
                      <div className="hidden sm:block absolute -left-[45px] top-2 w-3 h-3 rounded-full bg-background border border-primary group-hover:bg-primary transition-colors shadow-[0_0_10px_rgba(6,182,212,0.3)]"></div>
                      
                      <span className="text-[10px] sm:text-xs font-mono text-primary mb-1.5 sm:mb-2 block tracking-widest">
                        {entry.period}
                      </span>
                      <h3 
                        className="text-lg sm:text-xl md:text-2xl font-heading text-white mb-1 group-hover:text-primary transition-colors"
                        data-testid={`text-cv-role-${entry.id}`}
                      >
                        {entry.role}
                      </h3>
                      <p className="text-sm sm:text-base md:text-lg text-white/60 mb-2 sm:mb-3">{entry.company}</p>
                      <p className="text-muted-foreground leading-relaxed text-xs sm:text-sm md:text-base">
                        {entry.description}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Skills Column */}
          <div className="order-1 md:order-2">
            <h2 className="text-[10px] sm:text-xs font-mono text-primary mb-6 sm:mb-8 uppercase tracking-widest">Skills</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 gap-4 sm:gap-5 md:gap-6">
              {skills.map((skill, i) => (
                <motion.div 
                  key={skill.name}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                >
                  <div className="flex justify-between items-center mb-1.5 sm:mb-2">
                    <span className="text-xs sm:text-sm text-white/80">{skill.name}</span>
                  </div>
                  <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-gradient-to-r from-blue-500 to-blue-400 rounded-full"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: i * 0.1 + 0.3, ease: "easeOut" }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-12 sm:mt-16 md:mt-20"
        >
          <h2 className="text-[10px] sm:text-xs font-mono text-primary mb-6 sm:mb-8 uppercase tracking-widest border-t border-white/10 pt-8">Certifications</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {certifications.map((cert, i) => (
              <motion.a
                key={cert.id}
                href={cert.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="group block border border-white/10 hover:border-primary/50 p-4 sm:p-5 transition-all duration-300 hover:bg-primary/5"
              >
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 text-primary opacity-60 group-hover:opacity-100 transition-opacity">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="8" r="6"/><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/>
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-sm sm:text-base font-heading text-white group-hover:text-primary transition-colors leading-tight mb-1">
                      {cert.name}
                    </h3>
                    <p className="text-xs text-white/50 mb-2">{cert.issuer}</p>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono text-primary/70">{cert.date}</span>
                      <span className="text-white/20">·</span>
                      <span className="text-[10px] font-mono text-white/30">ID: {cert.credentialId}</span>
                    </div>
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
        </motion.div>

      </div>
    </div>
  );
}
