import { db } from "./db";
import { projects, artworks, cvEntries } from "@shared/schema";

async function seed() {
  console.log("Seeding database...");

  // Seed Projects
  await db.insert(projects).values([
    {
      title: "AI-Powered Analytics Platform",
      description: "Built a real-time analytics dashboard using machine learning to predict customer behavior patterns. Integrated with multiple data sources and achieved 95% prediction accuracy.",
      category: "AI & Analytics",
      imageUrl: null,
      tags: ["Python", "TensorFlow", "React", "PostgreSQL"],
      url: null,
      order: 1,
    },
    {
      title: "Cybernetic Design System",
      description: "Created a comprehensive design system for futuristic UI/UX with custom components, animations, and accessibility features. Used across multiple enterprise applications.",
      category: "Design & Frontend",
      imageUrl: null,
      tags: ["React", "TypeScript", "Tailwind", "Figma"],
      url: null,
      order: 2,
    },
    {
      title: "Neural Network Visualization Tool",
      description: "Developed an interactive tool for visualizing deep learning model architectures and training processes in real-time. Used by researchers and students.",
      category: "AI & Visualization",
      imageUrl: null,
      tags: ["JavaScript", "D3.js", "Python", "PyTorch"],
      url: null,
      order: 3,
    },
  ]);

  // Seed Artworks
  await db.insert(artworks).values([
    {
      title: "Digital Consciousness",
      medium: "Generative AI Art",
      description: "Exploring the intersection of human creativity and artificial intelligence through algorithmic composition.",
      imageUrl: null,
      order: 1,
    },
    {
      title: "Neon Dreams",
      medium: "Digital Illustration",
      description: "A cyberpunk-inspired series capturing the essence of future urban landscapes.",
      imageUrl: null,
      order: 2,
    },
    {
      title: "Data Patterns",
      medium: "Algorithmic Art",
      description: "Visualizing complex data structures as abstract art pieces using custom algorithms.",
      imageUrl: null,
      order: 3,
    },
  ]);

  // Seed CV Entries
  await db.insert(cvEntries).values([
    {
      role: "Senior AI Engineer",
      company: "TechCorp AI Labs",
      period: "2022 - Present",
      description: "Leading AI/ML initiatives, developing cutting-edge models for predictive analytics and natural language processing. Managing a team of 5 engineers.",
      order: 1,
    },
    {
      role: "Full Stack Developer",
      company: "Digital Innovations Inc.",
      period: "2020 - 2022",
      description: "Built scalable web applications using React, Node.js, and cloud infrastructure. Implemented CI/CD pipelines and DevOps best practices.",
      order: 2,
    },
    {
      role: "Data Analyst",
      company: "Analytics Solutions",
      period: "2018 - 2020",
      description: "Performed data analysis and visualization for Fortune 500 clients. Created automated reporting systems and dashboards.",
      order: 3,
    },
  ]);

  console.log("Database seeded successfully!");
}

seed()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("Error seeding database:", error);
    process.exit(1);
  });
