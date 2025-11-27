import PageTransition from "@/components/PageTransition";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function Contact() {
  return (
    <PageTransition className="flex flex-col justify-center h-full">
      <div className="max-w-5xl mx-auto w-full px-4 pb-24 md:pb-0">
        <div className="flex items-baseline gap-4 mb-8 md:mb-12 border-b border-white/10 pb-4">
          <span className="font-mono text-primary text-xl">04.</span>
          <h1 className="font-heading text-3xl md:text-6xl font-bold text-white">
            CONTACT
          </h1>
        </div>

        <div className="grid md:grid-cols-2 gap-8 md:gap-16 items-start md:h-[65vh] md:overflow-y-auto md:pr-4 custom-scrollbar pb-12">
          <div>
            <p className="text-lg md:text-2xl text-muted-foreground mb-8 leading-relaxed font-light">
              Interested in discussing <span className="text-white">AI</span>, <span className="text-white">Analytics</span>, or <span className="text-white">Art</span>? 
              <br/><br/>
              I'm always open to new connections and opportunities to collaborate on futuristic projects.
            </p>
            
            <div className="space-y-8">
              <div>
                <h3 className="text-xs font-mono text-primary mb-2 uppercase tracking-widest">Direct Line</h3>
                <a href="mailto:hello@michaelvicenzino.com" className="text-lg md:text-2xl hover:text-primary transition-colors font-heading break-all">
                  hello@michaelvicenzino.com
                </a>
              </div>
              
              <div>
                <h3 className="text-xs font-mono text-primary mb-4 uppercase tracking-widest">Social Grid</h3>
                <div className="flex flex-wrap gap-4">
                  {['LinkedIn', 'Twitter', 'Instagram', 'GitHub'].map(social => (
                    <a key={social} href="#" className="text-xs md:text-sm uppercase tracking-widest hover:text-background hover:bg-primary transition-all border border-white/20 px-4 md:px-6 py-2 md:py-3 rounded-sm">
                      {social}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="bg-card/30 backdrop-blur-md border border-white/10 p-6 md:p-8 rounded-sm relative mt-8 md:mt-0">
            <div className="absolute -top-1 -right-1 w-4 h-4 border-t border-r border-primary"></div>
            <div className="absolute -bottom-1 -left-1 w-4 h-4 border-b border-l border-primary"></div>
            
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-mono uppercase text-primary/80">Name</label>
                  <Input className="bg-background/50 border-white/10 focus:border-primary rounded-none h-12" placeholder="ID" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-mono uppercase text-primary/80">Email</label>
                  <Input className="bg-background/50 border-white/10 focus:border-primary rounded-none h-12" placeholder="@" type="email" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-mono uppercase text-primary/80">Message</label>
                <Textarea className="bg-background/50 border-white/10 focus:border-primary min-h-[150px] rounded-none resize-none p-4" placeholder="Transmitting data..." />
              </div>
              <Button className="w-full bg-primary text-background hover:bg-white hover:text-black font-bold tracking-widest h-12 rounded-none text-lg transition-all">
                INITIATE TRANSMISSION
              </Button>
            </form>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
