import PageTransition from "@/components/PageTransition";
import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import type { Artwork } from "@shared/schema";

export default function Art() {
  const { data: artworks, isLoading } = useQuery({
    queryKey: ["artworks"],
    queryFn: async () => {
      const response = await fetch("/api/artworks");
      if (!response.ok) throw new Error("Failed to fetch artworks");
      return response.json() as Promise<Artwork[]>;
    },
  });

  return (
    <PageTransition className="flex flex-col pt-4 md:pt-8">
      <div className="max-w-7xl mx-auto w-full px-4 pb-24">
        <div className="flex items-baseline gap-4 mb-8 md:mb-12 border-b border-white/10 pb-4">
          <span className="font-mono text-primary text-xl">02.</span>
          <h1 className="font-heading text-3xl md:text-6xl font-bold text-white">
            ART & CREATIVITY
          </h1>
        </div>
        
        {isLoading ? (
          <div className="flex items-center justify-center h-[40vh]">
            <span className="font-mono text-primary animate-pulse">LOADING...</span>
          </div>
        ) : (
          <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6 pb-12">
            {artworks?.map((artwork, index) => (
              <motion.div 
                key={artwork.id}
                data-testid={`card-artwork-${artwork.id}`}
                initial={{ opacity: 0, y: 40, scale: 0.9, rotateX: 10 }}
                whileInView={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="bg-card/20 backdrop-blur-md border border-white/5 rounded-sm overflow-hidden hover:border-primary/50 transition-all break-inside-avoid group relative"
              >
                {artwork.imageUrl ? (
                  <img 
                    src={artwork.imageUrl} 
                    alt={artwork.title}
                    className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                ) : (
                  <div className={`w-full bg-gradient-to-b from-white/5 to-transparent ${index % 2 === 0 ? 'aspect-[3/4]' : 'aspect-square'} flex items-center justify-center group-hover:scale-105 transition-transform duration-700`}>
                    <span className="text-white/20 font-heading text-4xl font-bold group-hover:text-primary/50 transition-colors">
                      {index + 1}
                    </span>
                  </div>
                )}
                
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <h4 
                    className="font-heading text-lg text-white"
                    data-testid={`text-artwork-title-${artwork.id}`}
                  >
                    {artwork.title}
                  </h4>
                  <p className="font-mono text-xs text-primary">{artwork.medium}</p>
                  {artwork.description && (
                    <p className="text-xs text-muted-foreground mt-2 line-clamp-2">
                      {artwork.description}
                    </p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </PageTransition>
  );
}
