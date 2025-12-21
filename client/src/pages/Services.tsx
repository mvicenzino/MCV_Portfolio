import { motion } from "framer-motion";
import { Link } from "wouter";

const services = [
  {
    id: "01",
    title: "App Design & Development",
    description: "From concept to launch, I build custom mobile and web applications with intuitive interfaces, seamless user experiences, and scalable architecture. Specializing in React, React Native, and modern frameworks.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="5" y="2" width="14" height="20" rx="2"/>
        <path d="M12 18h.01"/>
      </svg>
    )
  },
  {
    id: "02",
    title: "Website Design & Development",
    description: "Beautiful, responsive websites that convert visitors into customers. From portfolio sites to full-scale e-commerce platforms, I deliver pixel-perfect designs with clean, maintainable code.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="2" y="3" width="20" height="14" rx="2"/>
        <path d="M8 21h8M12 17v4"/>
      </svg>
    )
  },
  {
    id: "03",
    title: "AI & Data Strategy Consulting",
    description: "Leverage the power of artificial intelligence and advanced analytics to transform your business. I help organizations develop AI roadmaps, implement machine learning solutions, and build data-driven cultures.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 2L2 7l10 5 10-5-10-5z"/>
        <path d="M2 17l10 5 10-5"/>
        <path d="M2 12l10 5 10-5"/>
      </svg>
    )
  },
  {
    id: "04",
    title: "Professional Photography",
    description: "Elevate your personal brand with professional headshots, family portraits, and promotional imagery. Includes expert retouching, color grading, and print-ready files for marketing materials.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z"/>
        <circle cx="12" cy="13" r="4"/>
      </svg>
    )
  },
  {
    id: "05",
    title: "UI/UX Design",
    description: "User-centered design that balances aesthetics with functionality. I create wireframes, prototypes, and polished interfaces that delight users and drive engagement through thoughtful interaction design.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 19l7-7 3 3-7 7-3-3z"/>
        <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/>
        <path d="M2 2l7.586 7.586"/>
        <circle cx="11" cy="11" r="2"/>
      </svg>
    )
  },
  {
    id: "06",
    title: "Brand Identity Design",
    description: "Craft a memorable brand presence with custom logos, color systems, typography, and visual guidelines. I develop cohesive brand identities that communicate your values and resonate with your audience.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 2L2 7l10 5 10-5-10-5z"/>
        <path d="M12 22V12"/>
        <path d="M20 14.66V17a2 2 0 01-2 2H6a2 2 0 01-2-2v-2.34"/>
      </svg>
    )
  },
];

export default function Services() {
  return (
    <div className="flex flex-col pt-16 sm:pt-20 md:pt-24 flex-1 overflow-y-auto pb-24 md:pb-8 scroll-smooth" data-scrollable="true">
      <div className="max-w-6xl mx-auto w-full px-4 sm:px-6 md:px-8 pb-24">
        <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-4 mb-6 sm:mb-8 md:mb-12 border-b border-white/10 pb-3 sm:pb-4">
          <span className="font-mono text-primary text-base sm:text-xl">01.</span>
          <h1 className="font-heading text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-bold text-white">
            SERVICES
          </h1>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8 sm:mb-12"
        >
          <p className="text-muted-foreground text-sm sm:text-base md:text-lg leading-relaxed max-w-3xl mb-4">
            Combining decades of experience in design, development, and AI strategy to deliver solutions that make an impact.
          </p>
          <Link 
            href="/services-detail" 
            className="inline-flex items-center gap-2 text-primary hover:text-primary/80 font-mono text-sm transition-colors group"
            data-testid="link-view-all-services"
          >
            <span>View Full Services & Details</span>
            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </motion.div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="group bg-card/40 border border-white/10 p-5 sm:p-6 md:p-8 hover:border-primary/50 transition-all duration-300 relative overflow-hidden"
              data-testid={`card-service-${service.id}`}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              <div className="absolute top-0 right-0 w-6 h-6 border-t border-r border-primary/30 opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="absolute bottom-0 left-0 w-6 h-6 border-b border-l border-primary/30 opacity-0 group-hover:opacity-100 transition-opacity" />

              <div className="relative z-10">
                <div className="flex items-start justify-between mb-4">
                  <span className="font-mono text-[10px] sm:text-xs text-primary/60 tracking-widest">{service.id}</span>
                  <div className="text-primary/60 group-hover:text-primary transition-colors">
                    {service.icon}
                  </div>
                </div>
                
                <h3 className="font-heading text-lg sm:text-xl text-white mb-3 group-hover:text-primary transition-colors">
                  {service.title}
                </h3>
                
                <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mt-12 sm:mt-16 bg-card/40 border border-primary/30 p-6 sm:p-8 md:p-10 relative"
        >
          <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-primary"></div>
          <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-primary"></div>
          <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-primary"></div>
          <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-primary"></div>
          
          <div className="text-center max-w-2xl mx-auto">
            <div className="flex items-center justify-center gap-3 mb-4">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-primary">
                <rect x="3" y="4" width="18" height="18" rx="2"/>
                <path d="M16 2v4M8 2v4M3 10h18"/>
                <path d="M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01"/>
              </svg>
              <h3 className="font-heading text-xl sm:text-2xl md:text-3xl text-white">
                Schedule a Consultation
              </h3>
            </div>
            
            <p className="text-muted-foreground text-sm sm:text-base mb-2">
              Ready to bring your project to life? Let's start with a conversation.
            </p>
            <p className="text-muted-foreground text-xs sm:text-sm mb-6">
              <span className="text-primary/80">Pricing determined based on project scope and requirements.</span>
            </p>
            
            <a
              href="/contact"
              data-testid="link-schedule-consult"
              className="inline-flex items-center gap-2 font-mono text-sm sm:text-base text-background bg-primary px-6 py-3 rounded-sm hover:bg-primary/90 transition-all duration-300 group font-medium"
            >
              <span>Request a Consult</span>
              <svg 
                className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
