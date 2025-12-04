import { motion, AnimatePresence } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import type { Artwork } from "@shared/schema";

type ArtTab = "ai" | "original";

export default function Art() {
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState<ArtTab>("ai");
  
  const { data: artworks, isLoading } = useQuery({
    queryKey: ["artworks"],
    queryFn: async () => {
      const response = await fetch("/api/artworks");
      if (!response.ok) throw new Error("Failed to fetch artworks");
      return response.json() as Promise<Artwork[]>;
    },
  });

  const filteredArtworks = artworks?.filter(artwork => {
    if (activeTab === "ai") {
      return artwork.medium?.toLowerCase().includes("ai") || artwork.medium?.toLowerCase().includes("digital");
    }
    return !artwork.medium?.toLowerCase().includes("ai") && !artwork.medium?.toLowerCase().includes("digital");
  });

  return (
    <div className="flex flex-col pt-16 sm:pt-20 md:pt-24 flex-1 overflow-y-auto pb-24 md:pb-8" data-scrollable="true">
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 md:px-8 pb-24">
        <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-4 mb-4 sm:mb-6 md:mb-8 border-b border-white/10 pb-3 sm:pb-4">
          <span className="font-mono text-primary text-base sm:text-xl">02.</span>
          <h1 className="font-heading text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-bold text-white">
            ART & CREATIVITY
          </h1>
        </div>

        {/* Tabs */}
        <div className="flex gap-0 mb-6 sm:mb-8 border-b border-white/10 overflow-x-auto">
          <button
            onClick={() => setActiveTab("ai")}
            data-testid="tab-ai-art"
            className={`px-3 sm:px-6 py-2.5 sm:py-3 font-mono text-[10px] sm:text-sm tracking-widest transition-all relative whitespace-nowrap min-h-[44px] touch-manipulation ${
              activeTab === "ai" 
                ? "text-primary" 
                : "text-muted-foreground hover:text-white active:text-white"
            }`}
          >
            AI GENERATED
            {activeTab === "ai" && (
              <motion.div 
                layoutId="activeTab"
                className="absolute bottom-0 left-0 right-0 h-[2px] bg-primary"
              />
            )}
          </button>
          <button
            onClick={() => setActiveTab("original")}
            data-testid="tab-original-art"
            className={`px-3 sm:px-6 py-2.5 sm:py-3 font-mono text-[10px] sm:text-sm tracking-widest transition-all relative whitespace-nowrap min-h-[44px] touch-manipulation ${
              activeTab === "original" 
                ? "text-primary" 
                : "text-muted-foreground hover:text-white active:text-white"
            }`}
          >
            ORIGINAL ART
            {activeTab === "original" && (
              <motion.div 
                layoutId="activeTab"
                className="absolute bottom-0 left-0 right-0 h-[2px] bg-primary"
              />
            )}
          </button>
        </div>
        
        {isLoading ? (
          <div className="flex items-center justify-center h-[40vh]">
            <span className="font-mono text-primary animate-pulse">LOADING...</span>
          </div>
        ) : filteredArtworks && filteredArtworks.length > 0 ? (
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 sm:gap-6 space-y-4 sm:space-y-6 pb-12">
            {filteredArtworks?.map((artwork, index) => (
              <motion.div 
                key={artwork.id}
                data-testid={`card-artwork-${artwork.id}`}
                initial={{ opacity: 0, y: 40, scale: 0.9, rotateX: 10 }}
                whileInView={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
                onClick={() => setExpandedId(artwork.id)}
                className="bg-card/20 backdrop-blur-md border border-white/5 rounded-sm overflow-hidden hover:border-primary/50 active:border-primary/50 transition-all break-inside-avoid group relative cursor-pointer touch-manipulation"
              >
                {artwork.imageUrl ? (
                  <img 
                    src={artwork.imageUrl} 
                    alt={artwork.title}
                    className="w-full h-auto object-cover group-hover:scale-105 group-active:scale-105 transition-transform duration-700"
                  />
                ) : (
                  <div className={`w-full bg-gradient-to-b from-white/5 to-transparent ${index % 2 === 0 ? 'aspect-[3/4]' : 'aspect-square'} flex items-center justify-center group-hover:scale-105 group-active:scale-105 transition-transform duration-700`}>
                    <span className="text-white/20 font-heading text-3xl sm:text-4xl font-bold group-hover:text-primary/50 group-active:text-primary/50 transition-colors">
                      {index + 1}
                    </span>
                  </div>
                )}
                
                {/* Always visible info on mobile, hover reveal on desktop */}
                <div className="sm:absolute sm:inset-0 bg-gradient-to-t from-background via-background/50 to-transparent sm:opacity-0 sm:group-hover:opacity-100 sm:group-active:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4 sm:p-6">
                  <h4 
                    className="font-heading text-base sm:text-lg text-white"
                    data-testid={`text-artwork-title-${artwork.id}`}
                  >
                    {artwork.title}
                  </h4>
                  <p className="font-mono text-[10px] sm:text-xs text-primary">{artwork.medium}</p>
                  {artwork.description && (
                    <p className="text-[10px] sm:text-xs text-muted-foreground mt-1 sm:mt-2 line-clamp-2">
                      {artwork.description}
                    </p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-[40vh] text-center">
            <div className="w-20 h-20 border border-primary/30 rounded-sm flex items-center justify-center mb-6">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" className="text-primary/50">
                <rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="1.5"/>
                <circle cx="8.5" cy="8.5" r="1.5" fill="currentColor"/>
                <path d="M21 15L16 10L11 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                <path d="M14 18L10 14L3 21" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </div>
            <p className="font-mono text-sm text-primary/70 tracking-widest mb-2">COMING SOON</p>
            <p className="text-muted-foreground text-sm max-w-md">
              Original artwork will be added here shortly.
            </p>
          </div>
        )}
      </div>

      {/* Expanded Artwork Modal */}
      <AnimatePresence>
        {expandedId && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setExpandedId(null)}
              className="fixed inset-0 bg-background/90 backdrop-blur-md z-[100]"
            />
            
            <div className="fixed inset-0 z-[101] flex items-end sm:items-center justify-center sm:p-4 md:p-8 pointer-events-none">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="bg-card/50 backdrop-blur-xl border-t sm:border border-primary/30 sm:rounded-sm w-full sm:max-w-5xl h-[95vh] sm:h-auto sm:max-h-[90vh] pointer-events-auto relative flex flex-col"
              >
                {/* Sticky Header with Close Button */}
                <div className="sticky top-0 z-20 bg-card/95 backdrop-blur-xl border-b border-white/10 sm:border-none px-4 sm:px-4 md:px-6 py-3 sm:py-0 sm:absolute sm:top-4 sm:right-4 sm:p-0 sm:bg-transparent sm:backdrop-blur-none flex items-center justify-between sm:block">
                  <span className="font-mono text-[10px] text-primary/70 tracking-widest sm:hidden">
                    {artworks?.find(a => a.id === expandedId)?.medium?.toUpperCase()}
                  </span>
                  <button
                    onClick={() => setExpandedId(null)}
                    className="w-10 h-10 flex items-center justify-center border border-white/20 hover:border-primary active:border-primary hover:bg-primary/10 active:bg-primary/10 transition-all rounded-sm group touch-manipulation bg-card/80 sm:bg-background/50"
                    data-testid="button-close-artwork"
                  >
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="text-white group-hover:text-primary group-active:text-primary transition-colors">
                      <path d="M1 1L13 13M1 13L13 1" stroke="currentColor" strokeWidth="2"/>
                    </svg>
                  </button>
                </div>

                {/* Scrollable Content */}
                <div className="flex-1 overflow-y-auto p-4 sm:p-4 md:p-6 pt-2 sm:pt-4">
                  {(() => {
                    const artwork = artworks?.find(a => a.id === expandedId);
                    if (!artwork) return null;
                    return (
                      <>
                        {artwork.imageUrl && (
                          <img 
                            src={artwork.imageUrl} 
                            alt={artwork.title}
                            className="w-full h-auto max-h-[50vh] sm:max-h-[60vh] object-contain rounded-sm mb-4 sm:mb-6"
                          />
                        )}
                        
                        <div className="space-y-2 sm:space-y-3">
                          <h3 className="font-heading text-xl sm:text-2xl md:text-3xl text-white">
                            {artwork.title}
                          </h3>
                          <p className="font-mono text-xs sm:text-sm text-primary tracking-widest">
                            {artwork.medium}
                          </p>
                          {artwork.description && (
                            <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                              {artwork.description}
                            </p>
                          )}
                        </div>
                      </>
                    );
                  })()}
                </div>

                {/* Decorative Elements - hidden on mobile */}
                <div className="hidden sm:block absolute top-0 left-0 w-6 h-6 sm:w-8 sm:h-8 border-t border-l border-primary/50"></div>
                <div className="hidden sm:block absolute bottom-0 right-0 w-6 h-6 sm:w-8 sm:h-8 border-b border-r border-primary/50"></div>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
