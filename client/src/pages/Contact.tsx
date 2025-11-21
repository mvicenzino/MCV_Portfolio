import Nav from "@/components/Nav";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function Contact() {
  return (
    <main className="bg-background min-h-screen w-full text-foreground pt-24 px-6 flex flex-col">
      <Nav />
      <div className="max-w-4xl mx-auto w-full flex-1 flex flex-col justify-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid md:grid-cols-2 gap-12 items-center"
        >
          <div>
            <h1 className="font-heading text-4xl md:text-6xl font-bold mb-6 text-primary">
              GET IN TOUCH
            </h1>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              Interested in discussing AI, Analytics, or Art? 
              <br/>I'm always open to new connections and opportunities.
            </p>
            <div className="space-y-4">
              <a href="mailto:hello@michaelvicenzino.com" className="block text-lg hover:text-primary transition-colors">
                hello@michaelvicenzino.com
              </a>
              <div className="flex gap-4">
                {['LinkedIn', 'Twitter', 'Instagram'].map(social => (
                  <a key={social} href="#" className="text-sm uppercase tracking-widest hover:text-primary transition-colors border border-border px-4 py-2 rounded-full hover:border-primary">
                    {social}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-card border border-border p-8 rounded-lg shadow-2xl shadow-primary/5">
            <form className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-mono uppercase">Name</label>
                <Input className="bg-background border-border focus:border-primary" placeholder="John Doe" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-mono uppercase">Email</label>
                <Input className="bg-background border-border focus:border-primary" placeholder="john@example.com" type="email" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-mono uppercase">Message</label>
                <Textarea className="bg-background border-border focus:border-primary min-h-[150px]" placeholder="Hello..." />
              </div>
              <Button className="w-full bg-primary text-background hover:bg-primary/90 font-bold tracking-widest">
                SEND MESSAGE
              </Button>
            </form>
          </div>
        </motion.div>
      </div>
    </main>
  );
}
