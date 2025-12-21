import { useLocation, Route, Switch } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { motion } from "framer-motion";
import Layout from "@/components/Layout";
import ScrollNavigation from "@/components/ScrollNavigation";
import { ActiveSectionProvider } from "@/context/ActiveSectionContext";

import Home from "@/pages/Home";
import Work from "@/pages/Work";
import Art from "@/pages/Art";
import CV from "@/pages/CV";
import Journey from "@/pages/Journey";
import Services from "@/pages/Services";
import ServicesDetail from "@/pages/ServicesDetail";
import Contact from "@/pages/Contact";
import Admin from "@/pages/Admin";

function Section({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <section 
      id={id} 
      className="min-h-[100dvh] h-[100dvh] w-full snap-start snap-always relative flex flex-col"
    >
      {children}
    </section>
  );
}

function MainApp() {
  return (
    <Layout>
      <ScrollNavigation>
        <Section id="home">
          <Home />
        </Section>
        <Section id="services">
          <Services />
        </Section>
        <Section id="work">
          <Work />
        </Section>
        <Section id="art">
          <Art />
        </Section>
        <Section id="cv">
          <CV />
        </Section>
        <Section id="journey">
          <Journey />
        </Section>
        <Section id="contact">
          <Contact />
        </Section>
      </ScrollNavigation>
    </Layout>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/services-detail" component={ServicesDetail} />
      <Route path="/admin" component={Admin} />
      <Route component={MainApp} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <ActiveSectionProvider>
          <Toaster />
          <Router />
        </ActiveSectionProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
