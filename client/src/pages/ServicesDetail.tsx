import { motion } from "framer-motion";
import { Link } from "wouter";

const services = [
  {
    id: "01",
    title: "App Design & Development",
    shortDesc: "Custom mobile and web applications",
    fullDesc: "From concept to launch, I design and build custom mobile and web applications that solve real problems. My process includes user research, wireframing, high-fidelity prototypes, and full-stack development using modern frameworks like React, React Native, and Node.js.",
    features: [
      "iOS & Android mobile apps",
      "Progressive web applications (PWA)",
      "Cross-platform development",
      "Backend API development",
      "Database architecture",
      "Third-party integrations"
    ],
    icon: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="5" y="2" width="14" height="20" rx="2"/>
        <path d="M12 18h.01"/>
      </svg>
    )
  },
  {
    id: "02",
    title: "Website Design & Development",
    shortDesc: "Beautiful, responsive websites that convert",
    fullDesc: "I create stunning, responsive websites optimized for performance and conversion. From portfolio sites to e-commerce platforms, every project is crafted with attention to detail, SEO best practices, and seamless user experiences across all devices.",
    features: [
      "Custom website design",
      "E-commerce solutions",
      "Content management systems",
      "SEO optimization",
      "Performance tuning",
      "Analytics integration"
    ],
    icon: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="2" y="3" width="20" height="14" rx="2"/>
        <path d="M8 21h8M12 17v4"/>
      </svg>
    )
  },
  {
    id: "03",
    title: "AI & Data Strategy Consulting",
    shortDesc: "Transform your business with AI",
    fullDesc: "Leverage the power of artificial intelligence and advanced analytics to gain a competitive edge. I help organizations develop AI roadmaps, implement machine learning solutions, and build data-driven cultures that unlock new possibilities.",
    features: [
      "AI strategy & roadmapping",
      "Machine learning implementation",
      "Data pipeline architecture",
      "Predictive analytics",
      "AI tool integration",
      "Team training & enablement"
    ],
    icon: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 2L2 7l10 5 10-5-10-5z"/>
        <path d="M2 17l10 5 10-5"/>
        <path d="M2 12l10 5 10-5"/>
      </svg>
    )
  },
  {
    id: "04",
    title: "Professional Photography",
    shortDesc: "Elevate your personal and professional brand",
    fullDesc: "Capture your best self with professional photography services. From corporate headshots to family portraits, I deliver stunning images with expert retouching and color grading. All sessions include print-ready files optimized for marketing materials.",
    features: [
      "Professional headshots",
      "Family & portrait photography",
      "Product photography",
      "Photo retouching & enhancement",
      "Print-ready file preparation",
      "Promotional materials"
    ],
    icon: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z"/>
        <circle cx="12" cy="13" r="4"/>
      </svg>
    )
  },
  {
    id: "05",
    title: "UI/UX Design",
    shortDesc: "User-centered design that delights",
    fullDesc: "Create experiences that users love. I combine research, psychology, and aesthetics to design interfaces that are both beautiful and functional. From wireframes to polished prototypes, every interaction is thoughtfully crafted.",
    features: [
      "User research & personas",
      "Wireframing & prototyping",
      "Interaction design",
      "Usability testing",
      "Design systems",
      "Accessibility compliance"
    ],
    icon: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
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
    shortDesc: "Craft a memorable brand presence",
    fullDesc: "Build a brand that resonates. I develop comprehensive brand identities that communicate your values and connect with your audience. From logo design to complete visual systems, your brand will stand out in any context.",
    features: [
      "Logo design",
      "Color systems & typography",
      "Brand guidelines",
      "Business card & stationery",
      "Social media assets",
      "Brand voice & messaging"
    ],
    icon: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 2L2 7l10 5 10-5-10-5z"/>
        <path d="M12 22V12"/>
        <path d="M20 14.66V17a2 2 0 01-2 2H6a2 2 0 01-2-2v-2.34"/>
      </svg>
    )
  },
];

const processSteps = [
  { num: "01", title: "Discovery", desc: "We discuss your goals, challenges, and vision" },
  { num: "02", title: "Strategy", desc: "I develop a tailored plan and timeline" },
  { num: "03", title: "Creation", desc: "Design and development with regular check-ins" },
  { num: "04", title: "Delivery", desc: "Launch, training, and ongoing support" },
];

const pricingTiers = [
  {
    id: "tier0",
    name: "À La Carte",
    tagline: "For clients who need one or two targeted outcomes",
    price: "$150",
    priceNote: "Starting at",
    includes: [
      "AI-generated professional headshots",
      "AI portrait or editorial images",
      "Photo retouching or restoration",
      "Logo design or refresh",
      "Landing page or single-page website",
      "1:1 AI productivity coaching session",
      "Strategic advisory (hourly)"
    ],
    bestFor: ["Individuals testing the waters", "Specific, well-defined needs", "One-off improvements"],
    cta: "Choose a Service",
    popular: false
  },
  {
    id: "tier1",
    name: "Essentials",
    tagline: "For individuals or small teams who want fast, high-quality results",
    price: "$1,500",
    priceNote: "Starting at",
    includes: [
      "Single-page website or landing page",
      "AI-generated headshots (1–2 images)",
      "Logo refresh or light brand polish",
      "AI photo enhancement",
      "1–2 hours of AI productivity coaching"
    ],
    bestFor: ["Personal brands", "Consultants & creators", "Quick launches or refreshes"],
    cta: "Get Started",
    popular: false
  },
  {
    id: "tier2",
    name: "Professional",
    tagline: "For founders, operators, and teams building something real",
    price: "$7,500",
    priceNote: "Starting at",
    includes: [
      "Multi-page website",
      "Brand identity (logo, colors, typography)",
      "AI-generated headshot set (4–6 images)",
      "Light product or business strategy",
      "App MVP or advanced site features",
      "AI productivity sprint (2–4 sessions)"
    ],
    bestFor: ["Founders & startups", "Executives & leaders", "New product or company launches"],
    cta: "Build It Right",
    popular: true
  },
  {
    id: "tier3",
    name: "Executive / AI-First",
    tagline: "For leaders and teams who want clarity, speed, and unfair leverage",
    price: "$15,000+",
    priceNote: "Starting at",
    includes: [
      "Strategic consulting & advisory",
      "Full brand identity system",
      "Premium website or AI-first app",
      "AI-powered workflows or agents",
      "Executive or team AI coaching workshop",
      "Priority access and rapid iteration"
    ],
    bestFor: ["Senior leaders", "Growth-stage companies", "Teams operationalizing AI at scale"],
    cta: "Design My Advantage",
    popular: false
  }
];

export default function ServicesDetail() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-white/10 bg-background/95 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group" data-testid="link-back-home">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-primary group-hover:-translate-x-1 transition-transform">
              <path d="M19 12H5M12 19l-7-7 7-7"/>
            </svg>
            <span className="font-mono text-sm text-muted-foreground group-hover:text-white transition-colors">Back to Home</span>
          </Link>
          <Link href="/contact" className="font-mono text-sm text-primary hover:text-primary/80 transition-colors" data-testid="link-contact-header">
            Contact
          </Link>
        </div>
      </div>

      {/* Hero */}
      <div className="pt-12 sm:pt-16 md:pt-20 pb-12 sm:pb-16 border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="font-mono text-primary text-sm tracking-widest">WHAT I OFFER</span>
            <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mt-2 mb-4">
              Services
            </h1>
            <p className="text-muted-foreground text-base sm:text-lg md:text-xl max-w-3xl leading-relaxed">
              Decades of experience in design, development, and AI strategy—combined to deliver solutions that make a real impact on your business.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Services Grid */}
      <div className="py-12 sm:py-16 md:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8">
          <div className="space-y-8 sm:space-y-12">
            {services.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group bg-card/30 border border-white/10 hover:border-primary/40 transition-all duration-300 overflow-hidden"
                data-testid={`service-detail-${service.id}`}
              >
                <div className="p-6 sm:p-8 md:p-10">
                  <div className="flex flex-col md:flex-row md:items-start gap-6">
                    {/* Icon & Number */}
                    <div className="flex items-center gap-4 md:flex-col md:items-center md:w-24 flex-shrink-0">
                      <div className="text-primary/60 group-hover:text-primary transition-colors">
                        {service.icon}
                      </div>
                      <span className="font-mono text-xs text-primary/40 tracking-widest">{service.id}</span>
                    </div>
                    
                    {/* Content */}
                    <div className="flex-1">
                      <h2 className="font-heading text-xl sm:text-2xl md:text-3xl text-white mb-2 group-hover:text-primary transition-colors">
                        {service.title}
                      </h2>
                      <p className="text-primary/80 text-sm sm:text-base mb-4">
                        {service.shortDesc}
                      </p>
                      <p className="text-muted-foreground text-sm sm:text-base leading-relaxed mb-6">
                        {service.fullDesc}
                      </p>
                      
                      {/* Features */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {service.features.map((feature, i) => (
                          <div key={i} className="flex items-center gap-2 text-sm">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-primary flex-shrink-0">
                              <polyline points="20 6 9 17 4 12"/>
                            </svg>
                            <span className="text-muted-foreground">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Process Section */}
      <div className="py-12 sm:py-16 md:py-20 border-t border-white/10 bg-card/20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-10 sm:mb-12"
          >
            <span className="font-mono text-primary text-sm tracking-widest">HOW IT WORKS</span>
            <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-bold text-white mt-2">
              My Process
            </h2>
          </motion.div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {processSteps.map((step, index) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.2 + index * 0.1 }}
                className="bg-card/40 border border-white/10 p-5 sm:p-6 text-center relative"
              >
                <div className="font-mono text-3xl sm:text-4xl text-primary/20 font-bold mb-2">{step.num}</div>
                <h3 className="font-heading text-lg text-white mb-2">{step.title}</h3>
                <p className="text-muted-foreground text-sm">{step.desc}</p>
                
                {index < processSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-3 transform -translate-y-1/2 text-primary/30">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M5 12h14M12 5l7 7-7 7"/>
                    </svg>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Pricing Section */}
      <div className="py-12 sm:py-16 md:py-20 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-10 sm:mb-12"
          >
            <span className="font-mono text-primary text-sm tracking-widest">INVESTMENT</span>
            <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-bold text-white mt-2 mb-3">
              Services & Pricing
            </h2>
            <p className="text-muted-foreground text-sm sm:text-base max-w-2xl mx-auto">
              Choose the level of support that fits your goals
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-6">
            {pricingTiers.map((tier, index) => (
              <motion.div
                key={tier.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 + index * 0.1 }}
                className={`relative bg-card/40 border ${tier.popular ? 'border-primary shadow-[0_0_30px_rgba(6,182,212,0.15)]' : 'border-white/10'} p-5 sm:p-6 flex flex-col`}
                data-testid={`pricing-${tier.id}`}
              >
                {tier.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-background text-[10px] font-mono font-bold px-3 py-1 tracking-widest">
                    MOST POPULAR
                  </div>
                )}
                
                {tier.popular && (
                  <>
                    <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-primary"></div>
                    <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-primary"></div>
                    <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-primary"></div>
                    <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-primary"></div>
                  </>
                )}
                
                <div className="mb-4">
                  <h3 className={`font-heading text-lg sm:text-xl ${tier.popular ? 'text-primary' : 'text-white'} mb-1`}>
                    {tier.name}
                  </h3>
                  <p className="text-muted-foreground text-xs sm:text-sm">
                    {tier.tagline}
                  </p>
                </div>
                
                <div className="mb-5">
                  <span className="text-muted-foreground text-xs font-mono">{tier.priceNote}</span>
                  <div className={`font-heading text-3xl sm:text-4xl font-bold ${tier.popular ? 'text-primary' : 'text-white'}`}>
                    {tier.price}
                  </div>
                </div>
                
                <div className="mb-5 flex-1">
                  <div className="text-[10px] font-mono text-primary/60 tracking-widest mb-2">INCLUDES</div>
                  <ul className="space-y-2">
                    {tier.includes.map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs sm:text-sm">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-primary flex-shrink-0 mt-0.5">
                          <polyline points="20 6 9 17 4 12"/>
                        </svg>
                        <span className="text-muted-foreground">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="mb-5">
                  <div className="text-[10px] font-mono text-primary/60 tracking-widest mb-2">BEST FOR</div>
                  <ul className="space-y-1">
                    {tier.bestFor.map((item, i) => (
                      <li key={i} className="text-xs text-white/70">{item}</li>
                    ))}
                  </ul>
                </div>
                
                <Link
                  href="/contact"
                  className={`w-full text-center font-mono text-xs sm:text-sm py-3 transition-all duration-300 ${
                    tier.popular 
                      ? 'bg-primary text-background hover:bg-primary/90' 
                      : 'border border-white/20 text-white hover:border-primary hover:text-primary'
                  }`}
                  data-testid={`cta-${tier.id}`}
                >
                  {tier.cta}
                </Link>
              </motion.div>
            ))}
          </div>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="text-center text-muted-foreground text-xs sm:text-sm mt-8 max-w-2xl mx-auto"
          >
            All work is AI-accelerated and human-directed. Final pricing varies based on scope, timeline, and complexity.
          </motion.p>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-12 sm:py-16 md:py-20 border-t border-white/10 bg-card/20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-card/40 border border-primary/30 p-8 sm:p-10 md:p-12 relative text-center"
          >
            <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-primary"></div>
            <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-primary"></div>
            <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-primary"></div>
            <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-primary"></div>
            
            <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4">
              Ready to Start Your Project?
            </h2>
            <p className="text-muted-foreground text-sm sm:text-base mb-6 max-w-xl mx-auto">
              Let's discuss how I can help bring your vision to life. Schedule a free consultation to explore possibilities.
            </p>
            
            <Link
              href="/contact"
              data-testid="link-cta-consult"
              className="inline-flex items-center gap-2 font-mono text-sm sm:text-base text-background bg-primary px-8 py-4 rounded-sm hover:bg-primary/90 transition-all duration-300 group font-medium"
            >
              <span>Schedule a Consultation</span>
              <svg 
                className="w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Footer */}
      <div className="border-t border-white/10 py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8 text-center">
          <p className="text-muted-foreground text-sm">
            &copy; {new Date().getFullYear()} Michael Vicenzino. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
}
