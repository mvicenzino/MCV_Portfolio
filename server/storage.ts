import { 
  type User, 
  type InsertUser,
  type Project,
  type InsertProject,
  type Artwork,
  type InsertArtwork,
  type CvEntry,
  type InsertCvEntry,
  type ContactMessage,
  type InsertContactMessage,
  users,
  projects,
  artworks,
  cvEntries,
  contactMessages
} from "@shared/schema";
import { db } from "./db";
import { eq, asc } from "drizzle-orm";

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Project methods
  getAllProjects(): Promise<Project[]>;
  getProject(id: number): Promise<Project | undefined>;
  createProject(project: InsertProject): Promise<Project>;
  
  // Artwork methods
  getAllArtworks(): Promise<Artwork[]>;
  getArtwork(id: number): Promise<Artwork | undefined>;
  createArtwork(artwork: InsertArtwork): Promise<Artwork>;
  
  // CV methods
  getAllCvEntries(): Promise<CvEntry[]>;
  getCvEntry(id: number): Promise<CvEntry | undefined>;
  createCvEntry(entry: InsertCvEntry): Promise<CvEntry>;
  
  // Contact methods
  createContactMessage(message: InsertContactMessage): Promise<ContactMessage>;
  getAllContactMessages(): Promise<ContactMessage[]>;
}

export class DatabaseStorage implements IStorage {
  // User methods
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  // Project methods
  async getAllProjects(): Promise<Project[]> {
    return db.select().from(projects).orderBy(asc(projects.order));
  }

  async getProject(id: number): Promise<Project | undefined> {
    const [project] = await db.select().from(projects).where(eq(projects.id, id));
    return project || undefined;
  }

  async createProject(project: InsertProject): Promise<Project> {
    const [newProject] = await db.insert(projects).values(project).returning();
    return newProject;
  }

  // Artwork methods
  async getAllArtworks(): Promise<Artwork[]> {
    return db.select().from(artworks).orderBy(asc(artworks.order));
  }

  async getArtwork(id: number): Promise<Artwork | undefined> {
    const [artwork] = await db.select().from(artworks).where(eq(artworks.id, id));
    return artwork || undefined;
  }

  async createArtwork(artwork: InsertArtwork): Promise<Artwork> {
    const [newArtwork] = await db.insert(artworks).values(artwork).returning();
    return newArtwork;
  }

  // CV methods
  async getAllCvEntries(): Promise<CvEntry[]> {
    return db.select().from(cvEntries).orderBy(asc(cvEntries.order));
  }

  async getCvEntry(id: number): Promise<CvEntry | undefined> {
    const [entry] = await db.select().from(cvEntries).where(eq(cvEntries.id, id));
    return entry || undefined;
  }

  async createCvEntry(entry: InsertCvEntry): Promise<CvEntry> {
    const [newEntry] = await db.insert(cvEntries).values(entry).returning();
    return newEntry;
  }

  // Contact methods
  async createContactMessage(message: InsertContactMessage): Promise<ContactMessage> {
    const [newMessage] = await db.insert(contactMessages).values(message).returning();
    return newMessage;
  }

  async getAllContactMessages(): Promise<ContactMessage[]> {
    return db.select().from(contactMessages).orderBy(asc(contactMessages.createdAt));
  }
}

export const storage = new DatabaseStorage();
