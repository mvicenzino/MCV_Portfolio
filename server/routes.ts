import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { 
  insertProjectSchema, 
  insertArtworkSchema, 
  insertCvEntrySchema, 
  insertContactMessageSchema 
} from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Projects
  app.get("/api/projects", async (req, res) => {
    try {
      const projects = await storage.getAllProjects();
      res.json(projects);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch projects" });
    }
  });

  app.post("/api/projects", async (req, res) => {
    try {
      const validatedData = insertProjectSchema.parse(req.body);
      const project = await storage.createProject(validatedData);
      res.status(201).json(project);
    } catch (error) {
      res.status(400).json({ error: "Invalid project data" });
    }
  });

  // Artworks
  app.get("/api/artworks", async (req, res) => {
    try {
      const artworks = await storage.getAllArtworks();
      res.json(artworks);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch artworks" });
    }
  });

  app.post("/api/artworks", async (req, res) => {
    try {
      const validatedData = insertArtworkSchema.parse(req.body);
      const artwork = await storage.createArtwork(validatedData);
      res.status(201).json(artwork);
    } catch (error) {
      res.status(400).json({ error: "Invalid artwork data" });
    }
  });

  // CV Entries
  app.get("/api/cv-entries", async (req, res) => {
    try {
      const entries = await storage.getAllCvEntries();
      res.json(entries);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch CV entries" });
    }
  });

  app.post("/api/cv-entries", async (req, res) => {
    try {
      const validatedData = insertCvEntrySchema.parse(req.body);
      const entry = await storage.createCvEntry(validatedData);
      res.status(201).json(entry);
    } catch (error) {
      res.status(400).json({ error: "Invalid CV entry data" });
    }
  });

  // Contact Messages
  app.post("/api/contact", async (req, res) => {
    try {
      const validatedData = insertContactMessageSchema.parse(req.body);
      const message = await storage.createContactMessage(validatedData);
      res.status(201).json(message);
    } catch (error) {
      res.status(400).json({ error: "Invalid contact message" });
    }
  });

  app.get("/api/contact-messages", async (req, res) => {
    try {
      const adminKey = process.env.ADMIN_KEY;
      
      if (!adminKey) {
        res.status(500).json({ error: "Admin access not configured" });
        return;
      }
      
      const authHeader = req.headers["x-admin-key"];
      
      if (authHeader !== adminKey) {
        res.status(401).json({ error: "Unauthorized" });
        return;
      }
      
      const messages = await storage.getAllContactMessages();
      res.json(messages);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch contact messages" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
