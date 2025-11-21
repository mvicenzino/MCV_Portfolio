import Hero from "@/components/Hero";
import Nav from "@/components/Nav";

export default function Home() {
  return (
    <main className="bg-background min-h-screen w-full text-foreground selection:bg-primary selection:text-background">
      <Nav />
      <Hero />
    </main>
  );
}
