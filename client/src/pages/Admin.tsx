import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface ContactMessage {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  message: string;
  createdAt: string;
}

export default function Admin() {
  const [adminKey, setAdminKey] = useState("");
  const [inputKey, setInputKey] = useState("");
  const [loginError, setLoginError] = useState("");

  useEffect(() => {
    const stored = sessionStorage.getItem("admin_key");
    if (stored) {
      setAdminKey(stored);
    }
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputKey.trim()) {
      sessionStorage.setItem("admin_key", inputKey);
      setAdminKey(inputKey);
      setLoginError("");
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem("admin_key");
    setAdminKey("");
    setInputKey("");
  };

  const { data: messages, isLoading, error: fetchError } = useQuery<ContactMessage[]>({
    queryKey: ["contact-messages", adminKey],
    queryFn: async () => {
      const response = await fetch("/api/contact-messages", {
        headers: {
          "x-admin-key": adminKey,
        },
      });
      if (response.status === 401) {
        sessionStorage.removeItem("admin_key");
        throw new Error("Invalid access code");
      }
      if (!response.ok) throw new Error("Failed to fetch messages");
      return response.json();
    },
    enabled: !!adminKey,
    retry: false,
  });

  useEffect(() => {
    if (fetchError?.message === "Invalid access code") {
      setAdminKey("");
      setLoginError("Invalid access code. Please try again.");
    }
  }, [fetchError]);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  if (!adminKey) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md"
        >
          <div className="bg-card/40 border border-white/10 p-6 sm:p-8 relative">
            <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-primary"></div>
            <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-primary"></div>
            <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-primary"></div>
            <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-primary"></div>
            
            <div className="text-center mb-6">
              <span className="font-mono text-primary text-xs tracking-widest">ADMIN ACCESS</span>
              <h1 className="font-heading text-2xl text-white mt-2">Authentication Required</h1>
            </div>
            
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-mono uppercase text-primary/80">Access Code</label>
                <Input
                  type="password"
                  value={inputKey}
                  onChange={(e) => setInputKey(e.target.value)}
                  placeholder="Enter admin access code"
                  className="bg-background/50 border-white/10 focus:border-primary rounded-none h-12"
                  data-testid="input-admin-key"
                  required
                />
              </div>
              
              {loginError && (
                <div className="text-red-400 text-sm font-mono">{loginError}</div>
              )}
              
              <Button
                type="submit"
                className="w-full bg-primary text-background hover:bg-primary/90 font-mono tracking-widest h-12 rounded-none"
                data-testid="button-admin-login"
              >
                ACCESS SYSTEM
              </Button>
            </form>
            
            <div className="mt-6 text-center">
              <Link href="/" className="font-mono text-xs text-muted-foreground hover:text-primary transition-colors">
                Return to Home
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b border-white/10 bg-background/95 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group" data-testid="link-back-home">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-primary group-hover:-translate-x-1 transition-transform">
              <path d="M19 12H5M12 19l-7-7 7-7"/>
            </svg>
            <span className="font-mono text-sm text-muted-foreground group-hover:text-white transition-colors">Back to Home</span>
          </Link>
          <div className="flex items-center gap-4">
            <span className="font-mono text-xs text-primary/60 tracking-widest">ADMIN</span>
            <button
              onClick={handleLogout}
              className="font-mono text-xs text-muted-foreground hover:text-red-400 transition-colors"
              data-testid="button-logout"
            >
              Logout
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8 py-8 sm:py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-baseline gap-4 mb-8 border-b border-white/10 pb-4">
            <span className="font-mono text-primary text-xl">_</span>
            <h1 className="font-heading text-2xl sm:text-3xl md:text-4xl font-bold text-white">
              Contact Submissions
            </h1>
          </div>

          {isLoading && (
            <div className="text-center py-12">
              <div className="font-mono text-primary animate-pulse">Loading messages...</div>
            </div>
          )}

          {fetchError && fetchError.message !== "Invalid access code" && (
            <div className="text-center py-12">
              <div className="font-mono text-red-400">Failed to load messages</div>
            </div>
          )}

          {messages && messages.length === 0 && (
            <div className="text-center py-12 bg-card/30 border border-white/10">
              <div className="font-mono text-muted-foreground">No messages yet</div>
            </div>
          )}

          {messages && messages.length > 0 && (
            <div className="space-y-4">
              <div className="font-mono text-xs text-primary/60 mb-4">
                {messages.length} message{messages.length !== 1 ? "s" : ""} received
              </div>
              
              {messages.slice().reverse().map((msg, index) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  className="bg-card/40 border border-white/10 p-5 sm:p-6 relative"
                  data-testid={`message-${msg.id}`}
                >
                  <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-primary/50"></div>
                  <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-primary/50"></div>
                  
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
                    <div>
                      <h3 className="font-heading text-lg text-white" data-testid={`name-${msg.id}`}>
                        {msg.name}
                      </h3>
                      <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
                        <a 
                          href={`mailto:${msg.email}`} 
                          className="font-mono text-sm text-primary hover:text-primary/80 transition-colors"
                          data-testid={`email-${msg.id}`}
                        >
                          {msg.email}
                        </a>
                        {msg.phone && (
                          <>
                            <span className="hidden sm:inline text-white/20">|</span>
                            <a 
                              href={`tel:${msg.phone}`} 
                              className="font-mono text-sm text-white/70 hover:text-primary transition-colors"
                              data-testid={`phone-${msg.id}`}
                            >
                              {msg.phone}
                            </a>
                          </>
                        )}
                      </div>
                    </div>
                    <div className="font-mono text-xs text-muted-foreground" data-testid={`date-${msg.id}`}>
                      {formatDate(msg.createdAt)}
                    </div>
                  </div>
                  
                  <p className="text-muted-foreground text-sm sm:text-base leading-relaxed whitespace-pre-wrap" data-testid={`message-text-${msg.id}`}>
                    {msg.message}
                  </p>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
