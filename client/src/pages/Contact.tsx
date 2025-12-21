import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useMutation } from "@tanstack/react-query";
import { useState } from "react";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

  const contactMutation = useMutation({
    mutationFn: async (data: { name: string; email: string; phone?: string; message: string }) => {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error("Failed to send message");
      return response.json();
    },
    onSuccess: () => {
      setName("");
      setEmail("");
      setPhone("");
      setMessage("");
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    contactMutation.mutate({ name, email, phone: phone || undefined, message });
  };

  return (
    <div className="flex flex-col pt-16 sm:pt-20 md:pt-24 flex-1 overflow-y-auto pb-24 md:pb-8" data-scrollable="true">
      <div className="max-w-5xl mx-auto w-full px-4 sm:px-6 md:px-8 pb-24">
        <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-4 mb-6 sm:mb-8 md:mb-12 border-b border-white/10 pb-3 sm:pb-4">
          <span className="font-mono text-primary text-base sm:text-xl">06.</span>
          <h1 className="font-heading text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-bold text-white">
            CONTACT
          </h1>
        </div>

        {/* Services CTA Banner */}
        <div className="mb-8 sm:mb-10 md:mb-12 bg-card/40 border border-primary/30 p-5 sm:p-6 md:p-8 relative">
          <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-primary"></div>
          <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-primary"></div>
          <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-primary"></div>
          <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-primary"></div>
          
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 md:gap-8">
            <div className="flex-1">
              <h2 className="font-heading text-lg sm:text-xl md:text-2xl text-white mb-2">
                Ready to Transform Your Business?
              </h2>
              <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                From AI strategy and product design to brand identity and web development—I help founders, executives, and teams build with clarity and speed.
              </p>
            </div>
            <a 
              href="/services-detail"
              className="inline-flex items-center justify-center gap-2 font-mono text-xs sm:text-sm text-background bg-primary px-5 sm:px-6 py-3 hover:bg-primary/90 transition-all duration-300 group whitespace-nowrap"
              data-testid="link-view-services"
            >
              <span>View Services & Pricing</span>
              <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>
        </div>

        <div className="flex flex-col md:grid md:grid-cols-2 gap-6 sm:gap-8 md:gap-16 items-start pb-12">
          <div>
            <p className="text-sm sm:text-lg md:text-xl text-muted-foreground mb-6 sm:mb-8 leading-relaxed font-light">
              Whether you need <span className="text-primary">strategic consulting</span>, a <span className="text-primary">new website</span>, <span className="text-primary">AI-powered tools</span>, or simply want to explore what's possible—I'm here to help.
            </p>
            
            <div className="mb-6 sm:mb-8">
              <h3 className="text-[10px] sm:text-xs font-mono text-primary mb-3 uppercase tracking-widest">How I Can Help</h3>
              <ul className="space-y-2 text-sm sm:text-base text-muted-foreground">
                <li className="flex items-start gap-2">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-primary flex-shrink-0 mt-0.5">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                  <span>AI Strategy & Implementation</span>
                </li>
                <li className="flex items-start gap-2">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-primary flex-shrink-0 mt-0.5">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                  <span>Web & App Development</span>
                </li>
                <li className="flex items-start gap-2">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-primary flex-shrink-0 mt-0.5">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                  <span>Brand Identity & Design</span>
                </li>
                <li className="flex items-start gap-2">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-primary flex-shrink-0 mt-0.5">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                  <span>AI-Generated Creative Assets</span>
                </li>
              </ul>
            </div>
            
            <div className="space-y-6 sm:space-y-8">
              <div>
                <h3 className="text-[10px] sm:text-xs font-mono text-primary mb-1.5 sm:mb-2 uppercase tracking-widest">Direct Line</h3>
                <a href="mailto:mvicenzino@gmail.com" className="text-sm sm:text-lg md:text-xl hover:text-primary active:text-primary transition-colors font-heading break-all">
                  mvicenzino@gmail.com
                </a>
              </div>
              
              <div>
                <h3 className="text-[10px] sm:text-xs font-mono text-primary mb-3 sm:mb-4 uppercase tracking-widest">Connect</h3>
                <div className="flex flex-wrap gap-3 sm:gap-4">
                  <a 
                    href="https://www.linkedin.com/in/mvicenzino/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-[10px] sm:text-xs md:text-sm uppercase tracking-widest hover:text-background hover:bg-primary active:text-background active:bg-primary transition-all border border-white/20 px-3 sm:px-4 md:px-6 py-2.5 sm:py-2 md:py-3 rounded-sm flex items-center gap-2 min-h-[44px] touch-manipulation"
                    data-testid="link-linkedin"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className="sm:w-4 sm:h-4">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                    </svg>
                    LinkedIn
                  </a>
                  <a 
                    href="https://github.com/mvicenzino" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-[10px] sm:text-xs md:text-sm uppercase tracking-widest hover:text-background hover:bg-primary active:text-background active:bg-primary transition-all border border-white/20 px-3 sm:px-4 md:px-6 py-2.5 sm:py-2 md:py-3 rounded-sm flex items-center gap-2 min-h-[44px] touch-manipulation"
                    data-testid="link-github"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className="sm:w-4 sm:h-4">
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                    </svg>
                    GitHub
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-card/30 backdrop-blur-md border border-white/10 p-4 sm:p-6 md:p-8 rounded-sm relative mt-6 sm:mt-8 md:mt-0">
            <div className="absolute -top-1 -right-1 w-3 h-3 sm:w-4 sm:h-4 border-t border-r border-primary"></div>
            <div className="absolute -bottom-1 -left-1 w-3 h-3 sm:w-4 sm:h-4 border-b border-l border-primary"></div>
            
            {contactMutation.isSuccess && (
              <div className="mb-4 p-3 sm:p-4 bg-primary/20 border border-primary text-primary text-xs sm:text-sm font-mono">
                TRANSMISSION SUCCESSFUL
              </div>
            )}
            
            <form className="space-y-4 sm:space-y-6" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <div className="space-y-1.5 sm:space-y-2">
                  <label className="text-[10px] sm:text-xs font-mono uppercase text-primary/80">Full Name</label>
                  <Input 
                    data-testid="input-name"
                    className="bg-background/50 border-white/10 focus:border-primary rounded-none h-11 sm:h-12 text-sm sm:text-base" 
                    placeholder="Your full name" 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-1.5 sm:space-y-2">
                  <label className="text-[10px] sm:text-xs font-mono uppercase text-primary/80">Email</label>
                  <Input 
                    data-testid="input-email"
                    className="bg-background/50 border-white/10 focus:border-primary rounded-none h-11 sm:h-12 text-sm sm:text-base" 
                    placeholder="your@email.com" 
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>
              <div className="space-y-1.5 sm:space-y-2">
                <label className="text-[10px] sm:text-xs font-mono uppercase text-primary/80">
                  Phone <span className="text-muted-foreground">(Optional)</span>
                </label>
                <Input 
                  data-testid="input-phone"
                  className="bg-background/50 border-white/10 focus:border-primary rounded-none h-11 sm:h-12 text-sm sm:text-base" 
                  placeholder="+1 (555) 000-0000" 
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>
              <div className="space-y-1.5 sm:space-y-2">
                <label className="text-[10px] sm:text-xs font-mono uppercase text-primary/80">Message</label>
                <Textarea 
                  data-testid="input-message"
                  className="bg-background/50 border-white/10 focus:border-primary min-h-[120px] sm:min-h-[150px] rounded-none resize-none p-3 sm:p-4 text-sm sm:text-base" 
                  placeholder="Add your request description"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                />
              </div>
              <Button 
                data-testid="button-submit"
                type="submit"
                className="w-full bg-primary text-background hover:bg-white hover:text-black active:bg-white active:text-black font-bold tracking-widest h-11 sm:h-12 rounded-none text-sm sm:text-lg transition-all touch-manipulation"
                disabled={contactMutation.isPending}
              >
                {contactMutation.isPending ? "TRANSMITTING..." : "INITIATE TRANSMISSION"}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
