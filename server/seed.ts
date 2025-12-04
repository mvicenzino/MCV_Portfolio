import { db } from "./db";
import { projects, artworks, cvEntries } from "@shared/schema";

const seedProjects = [
  {
    title: "Kindora Family OS Apps",
    description: "Pioneering an integrated, AI-powered ecosystem that seamlessly supports the complete family journey—from nurturing toddlers to caring for elders. A comprehensive platform unifying childcare management, family coordination, and elder support into one intelligent, intuitive experience.",
    category: "Application Development",
    imageUrl: "/attached_assets/image_1764809902700.png",
    tags: ["React", "TypeScript", "AI", "Mobile"],
    order: 1,
  },
  {
    title: "Enterprise Analytics Platform",
    description: "Architected and led an enterprise-wide analytics platform for a major media organization, providing unified access to strategic dashboards, curated data catalogs, and interactive training tools. Empowered cross-functional teams to make data-driven decisions while elevating organizational data literacy.",
    category: "Analytics & Strategy",
    tags: ["React", "AWS", "Tableau", "Qlik", "Talend"],
    order: 2,
  },
  {
    title: "PersonaIQ: Your Personal Communication Coach",
    description: "Engineered a mobile application that empowers users to master interpersonal communication across any personality type. Leveraging the proven DiSC personality framework, PersonaIQ delivers AI-powered insights and tactical strategies for navigating relationships with bosses, colleagues, friends, and family—transforming how people connect and communicate.",
    category: "Mobile App",
    imageUrl: "/attached_assets/image_1764810216858.png",
    tags: ["React", "AI", "DiSC Framework"],
    order: 3,
  },
  {
    title: "Mobile Games",
    description: "Designed and developed a collection of engaging mobile games tailored for young audiences. The portfolio includes BubblePop, Chicken Invaders, a Tetris Clone, BocceBlitz, Chess3D, and more—each crafted to deliver intuitive gameplay, vibrant visuals, and hours of entertainment.",
    category: "Mobile Games",
    tags: ["Unity", "Game Design", "Mobile Development"],
    order: 4,
  },
];

const seedArtworks = [
  {
    title: "Central Park Companions",
    description: "A serene scene of two dogs enjoying a peaceful afternoon in Central Park.",
    medium: "AI Generated Digital Art",
    imageUrl: "/attached_assets/IMG_1698_1764812186481.jpeg",
    order: 1,
  },
  {
    title: "Urban Reflections",
    description: "A contemplative study of city life through abstract forms and light.",
    medium: "AI Generated Digital Art",
    order: 2,
  },
  {
    title: "Nature's Algorithm",
    description: "Exploring the mathematical patterns found in natural formations.",
    medium: "AI Generated Digital Art",
    order: 3,
  },
];

const seedCvEntries = [
  {
    role: "Sr. Manager, Customer Experience Data & Analytics",
    company: "Paramount",
    period: "2021 - Present",
    description: "Leading data strategy and analytics for customer experience initiatives across streaming platforms.",
    order: 1,
  },
  {
    role: "Manager, Business Intelligence",
    company: "NBCUniversal",
    period: "2018 - 2021",
    description: "Managed BI team delivering enterprise analytics solutions and executive dashboards.",
    order: 2,
  },
  {
    role: "Senior Data Analyst",
    company: "Discovery Communications",
    period: "2015 - 2018",
    description: "Developed advanced analytics models and reporting frameworks for content performance.",
    order: 3,
  },
  {
    role: "MBA, Business Analytics",
    company: "University of Maryland",
    period: "2014 - 2016",
    description: "Specialized in data science and business intelligence.",
    order: 4,
  },
  {
    role: "BS, Information Systems",
    company: "University of Maryland",
    period: "2006 - 2010",
    description: "Foundation in computer science and information technology.",
    order: 5,
  },
];

export async function seedDatabase() {
  try {
    const existingProjects = await db.select().from(projects);
    
    if (existingProjects.length === 0) {
      console.log("Seeding database with initial data...");
      
      await db.insert(projects).values(seedProjects);
      console.log(`Seeded ${seedProjects.length} projects`);
      
      await db.insert(artworks).values(seedArtworks);
      console.log(`Seeded ${seedArtworks.length} artworks`);
      
      await db.insert(cvEntries).values(seedCvEntries);
      console.log(`Seeded ${seedCvEntries.length} CV entries`);
      
      console.log("Database seeding complete!");
    } else {
      console.log("Database already has data, skipping seed.");
    }
  } catch (error) {
    console.error("Error seeding database:", error);
  }
}
