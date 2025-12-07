import { db } from "./db";
import { projects, artworks, cvEntries } from "@shared/schema";

const seedProjects = [
  {
    title: "Kindora Family OS Apps",
    description: "Pioneering an integrated, AI-powered ecosystem that seamlessly supports the complete family journey—from nurturing toddlers to caring for elders. A comprehensive platform unifying childcare management, family coordination, and elder support into one intelligent, intuitive experience.",
    category: "Application Development",
    imageUrl: "/attached_assets/screenshot-1765060846911.png",
    tags: ["React", "TypeScript", "AI", "Mobile"],
    url: "https://kindora.ai/",
    order: 1,
  },
  {
    title: "Kindora Calendar",
    description: "A unified family calendar that keeps everyone connected and coordinated. Share schedules with caregivers, track medical appointments, coordinate family events, and support aging parents with trusted access for health aides and family coordinators.",
    category: "Web Application",
    imageUrl: "/attached_assets/screenshot-1765060853130.png",
    tags: ["React", "TypeScript", "Calendar", "Family"],
    url: "https://calendora.replit.app/",
    order: 2,
  },
  {
    title: "Enterprise Analytics Platform",
    description: "Architected and led an enterprise-wide analytics platform for a major media organization, providing unified access to strategic dashboards, curated data catalogs, and interactive training tools. Empowered cross-functional teams to make data-driven decisions while elevating organizational data literacy.",
    category: "Analytics & Strategy",
    imageUrl: "/attached_assets/image_1764943355234.png",
    tags: ["React", "AWS", "Tableau", "Qlik", "Talend"],
    order: 3,
  },
  {
    title: "PersonaIQ: Your Personal Communication Coach",
    description: "Engineered a mobile application that empowers users to master interpersonal communication across any personality type. Leveraging the proven DiSC personality framework, PersonaIQ delivers AI-powered insights and tactical strategies for navigating relationships with bosses, colleagues, friends, and family—transforming how people connect and communicate.",
    category: "Mobile App",
    imageUrl: "/attached_assets/screenshot-1765060857951.png",
    tags: ["React", "AI", "DiSC Framework"],
    url: "https://personaiq.org/",
    order: 4,
  },
  {
    title: "Mobile Games",
    description: "Designed and developed a collection of engaging mobile games and apps tailored for young audiences. The portfolio includes BubblePop, Chicken Invaders, Kiddo Chore, a Tetris Clone, BocceBlitz, Chess3D, and more—each crafted to deliver intuitive gameplay, vibrant visuals, and hours of entertainment.",
    category: "Mobile Games",
    imageUrl: "/attached_assets/image_1764943146882.png",
    tags: ["Unity", "Game Design", "Mobile Development"],
    order: 5,
  },
  {
    title: "PromptPal: AI Prompt Library",
    description: "Built the ultimate library for managing, organizing, and running AI prompts. PromptPal helps power users, developers, and creatives supercharge their AI workflow with smart organization, one-click execution across ChatGPT, Claude, Gemini, and Perplexity, plus community sharing features.",
    category: "Web Application",
    imageUrl: "/attached_assets/screenshot-1765029597686.png",
    tags: ["React", "TypeScript", "AI", "SaaS"],
    url: "https://mvicenzino-prompt-catalog-mv.vercel.app/",
    order: 6,
  },
  {
    title: "Chess 3D",
    description: "Built an immersive 3D chess experience with stunning visuals, multiple camera angles, and intelligent gameplay. Features include vs Human and vs Computer modes, chess clock with timer controls, move hints, and smooth 3D board rotation. Play from isometric, top, side, or dramatic Hunter/Runner views.",
    category: "Web Application",
    imageUrl: "/attached_assets/screenshot-1765109851304.png",
    tags: ["Three.js", "React", "WebGL", "Game Development"],
    url: "https://chess-3D.replit.app",
    order: 7,
  },
];

const seedArtworks = [
  {
    title: "Central Park Companions",
    medium: "AI-Generated Art",
    description: "A heartwarming scene capturing the unspoken bond between childhood innocence and loyal companionship. Set against the iconic Bethesda Fountain in Central Park, this piece explores the timeless connection between humans and their four-legged friends through a blend of photorealism and digital artistry.",
    imageUrl: "/attached_assets/ADE0C4A7-7B9E-45A6-A687-FD7C50886300_1_201_a_1764811009201.jpeg",
    order: 1,
  },
  {
    title: "Ancient Whispers",
    medium: "AI-Generated Art",
    description: "Nature's patient artistry frozen in time. This sculptural study celebrates the raw beauty of organic forms—twisted grain, weathered bark, and the elegant chaos of roots reaching toward light. A meditation on resilience and the art that emerges from centuries of wind, water, and time.",
    imageUrl: "/attached_assets/7846A70D-A930-4722-9AB4-1C80645A8A4F_1_102_o_1764811025834.jpeg",
    order: 2,
  },
  {
    title: "Urban Edge",
    medium: "Digital Illustration",
    description: "Rebellion meets refined technique in this striking cyberpunk portrait. Bold ink splatters and dynamic brushwork frame a character who embodies urban grit and defiant energy. The juxtaposition of warm golden tones against dark shadows creates a visual tension that pulls you into the narrative.",
    imageUrl: "/attached_assets/912236E8-E4C1-4DD6-ACD9-173EEE6F4B1F_1_105_c_1764811034439.jpeg",
    order: 3,
  },
  {
    title: "Flatiron in the Rain",
    medium: "Digital Watercolor",
    description: "New York's architectural icon reimagined through the dreamy lens of watercolor. Rain-slicked streets mirror the city lights as a solitary figure navigates the urban symphony. This piece captures the poetic melancholy of Manhattan—where millions of stories unfold beneath a single umbrella.",
    imageUrl: "/attached_assets/0910B0FE-EAAD-4F9D-B8AE-492D9EA8C417_1_102_o_1764811042664.jpeg",
    order: 4,
  },
  {
    title: "Dragon Eclipse",
    medium: "AI-Generated Art",
    description: "An ouroboros reimagined as a celestial guardian, this mythical dragon frames a breathtaking sunset over jagged peaks. The piece explores themes of eternity, protection, and the cyclical nature of existence—where endings become beginnings against an infinite horizon.",
    imageUrl: "/attached_assets/EBA23DE3-66D2-4A52-BF50-F865B271ABF6_1_102_o_1764811055962.jpeg",
    order: 5,
  },
  {
    title: "Prismatic Flight",
    medium: "AI-Generated Art",
    description: "Light becomes liquid color as a hummingbird hovers in suspended animation. This piece captures the impossible—a single frozen wingbeat refracting sunlight into a cascade of rainbow hues. A celebration of nature's smallest acrobat and the magic hidden in everyday moments.",
    imageUrl: "/attached_assets/862AF0F5-E5B4-44F0-8D2D-40AC0083CB19_1_102_o_1764811167635.jpeg",
    order: 6,
  },
  {
    title: "Morning Dew",
    medium: "AI-Generated Art",
    description: "Delicate tulips emerge from darkness, adorned with crystalline droplets that catch the first light of dawn. Each petal tells a story of patience and renewal—a quiet reminder that beauty often reveals itself to those who pause to look closely.",
    imageUrl: "/attached_assets/F6F2C760-DEF3-4B3C-8658-944295DBCD10_1_102_o_1764811190605.jpeg",
    order: 7,
  },
  {
    title: "Driftwood Heart",
    medium: "AI-Generated Art",
    description: "Love sculpted by the sea. This organic heart formation, shaped by countless tides and salt-kissed winds, rests on a twilight shore. The intertwined branches speak to the beautiful complexity of connection—how separate paths can weave together into something whole.",
    imageUrl: "/attached_assets/9F9A6931-99D4-4DFE-AD56-F056D1FBD092_1_102_o_1764811204574.jpeg",
    order: 8,
  },
  {
    title: "Urban Shadows",
    medium: "Charcoal Drawing",
    description: "A powerful charcoal study capturing the weight of urban struggle. Figures crowd together in a raw, emotional composition that speaks to shared human experience and the complexities of city life.",
    imageUrl: "/attached_assets/image_1764940745879.jpeg",
    order: 9,
  },
  {
    title: "The Visionary",
    medium: "Pencil Portrait",
    description: "A detailed pencil portrait study capturing the contemplative essence of innovation and creative vision. Delicate cross-hatching brings depth and dimension to this tribute to forward-thinking leadership.",
    imageUrl: "/attached_assets/FDC80AA9-5A2A-4572-82C1-6E00FBBE8D0F_1_105_c_1764941204152.jpeg",
    order: 10,
  },
  {
    title: "Whispered Features",
    medium: "Charcoal Study",
    description: "An intimate exploration of human features rendered in soft charcoal. The subtle gradients capture the quiet poetry found in the curves of a profile—nose and lips emerging from shadow.",
    imageUrl: "/attached_assets/61086E10-8B0C-4366-8FAA-D79ADB3BDE91_1_105_c_1764941212391.jpeg",
    order: 11,
  },
  {
    title: "Why So Serious",
    medium: "Ink Sketch",
    description: "Chaotic energy captured in frenzied ink strokes. This expressive portrait channels the unsettling madness of an iconic villain, with wild hair and a menacing grin that asks the eternal question.",
    imageUrl: "/attached_assets/image_1764942239629.jpeg",
    order: 12,
  },
  {
    title: "King of the Pride",
    medium: "Pencil Sketch",
    description: "Regal and commanding, this lion portrait captures the quiet dignity of nature's most iconic predator. Soft graphite strokes create a flowing mane that frames piercing, soulful eyes.",
    imageUrl: "/attached_assets/00084647-4807-4354-8926-E0A9168E5AEF_1_105_c_1764941250852.jpeg",
    order: 13,
  },
  {
    title: "Behind the Mask",
    medium: "Charcoal Drawing",
    description: "A haunting figure emerges from shadow, face hidden behind a protective mask. This atmospheric study explores themes of vulnerability, isolation, and the barriers we construct between ourselves and the world.",
    imageUrl: "/attached_assets/9638AEA8-8F82-4131-A395-1AEBFDECEAD5_1_105_c_1764941256047.jpeg",
    order: 14,
  },
  {
    title: "Braided",
    medium: "Pencil Portrait",
    description: "Delicate features and expressive eyes draw you into this charming character study. The carefully rendered braid adds a touch of whimsy to this portrait of youthful innocence.",
    imageUrl: "/attached_assets/593E2F08-984A-4D51-A349-B57CC4B34B4D_1_105_c_1764941261783.jpeg",
    order: 15,
  },
  {
    title: "Little Roar",
    medium: "Pencil Sketch",
    description: "Boundless energy and joy captured in a playful young lion cub. This lighthearted sketch celebrates the spirit of adventure and the pure happiness of youth.",
    imageUrl: "/attached_assets/5C217E66-129E-4081-A9FD-10D314F121C2_1_105_c_1764941270151.jpeg",
    order: 16,
  },
  {
    title: "The Comedian",
    medium: "Graphite Portrait",
    description: "A candid portrait study capturing personality and presence through careful observation. The subject's gaze and posture tell a story of contemplation and quiet intensity.",
    imageUrl: "/attached_assets/1F3BD427-177A-4C4D-9EC6-FE842195B398_1_105_c_1764941286136.jpeg",
    order: 17,
  },
  {
    title: "Eddie Lives",
    medium: "Colored Pencil",
    description: "A tribute to heavy metal's most iconic mascot. This detailed colored pencil rendering captures the menacing energy of rock's undead legend, complete with flowing hair and signature yellow jacket.",
    imageUrl: "/attached_assets/567F9194-1269-4148-B452-AB419E006C36_1_105_c_1764941313206.jpeg",
    order: 18,
  },
  {
    title: "Profile in Purple",
    medium: "Ballpoint Pen",
    description: "A contemplative profile study rendered entirely in ballpoint pen. The meditative expression and closed eyes suggest a moment of quiet introspection, with textured crosshatching creating depth and shadow.",
    imageUrl: "/attached_assets/E9267CF8-3E21-4F56-9A11-A88A058C5F51_1_105_c_1764941345803.jpeg",
    order: 19,
  },
  {
    title: "Pop Roses",
    medium: "AI-Generated Art",
    description: "Bold and vibrant, this pop art-inspired piece transforms classic roses into a striking visual statement. Hot pink blooms burst against deep blue, framed by golden foliage in a celebration of color and contrast.",
    imageUrl: "/attached_assets/600FE0C2-8270-4B50-90C1-05E2C3E4D936_1_105_c_1764941390398.jpeg",
    order: 20,
  },
  {
    title: "Mystery Inc.",
    medium: "Pencil Sketch",
    description: "A nostalgic tribute to Saturday morning cartoons. The beloved mystery-solving gang finds themselves in another spooky situation, with expressive faces capturing that classic mix of fear and friendship.",
    imageUrl: "/attached_assets/6C20E49F-CC53-4460-BC5F-F1D3B27872AA_1_105_c_1764941425228.jpeg",
    order: 21,
  },
  {
    title: "Ahoy, Donald!",
    medium: "Colored Pencil",
    description: "A charming childhood creation from 4th grade at Mt. View School. This cheerful Donald Duck captures the joy of early artistic expression and a lifelong love of drawing.",
    imageUrl: "/attached_assets/3D25968F-B990-41EB-A597-63D039BA9AD9_1_105_c_1764941509315.jpeg",
    order: 22,
  },
  {
    title: "Bench Friends",
    medium: "Pencil Composition",
    description: "A tender 4th grade composition from Mt. View School showing two young friends sharing a quiet moment on a bench. This early work demonstrates an eye for storytelling and emotional connection through art.",
    imageUrl: "/attached_assets/69182EF8-475E-411A-90FA-042171B5964C_1_105_c_1764941546498.jpeg",
    order: 23,
  },
  {
    title: "Polar Paws",
    medium: "Ink Sketch",
    description: "An adorable polar bear rendered in loose, expressive ink strokes. The playful pose and soulful eyes capture the gentle nature of these magnificent arctic creatures.",
    imageUrl: "/attached_assets/673A8A5E-FE02-4CB1-B631-0E49B68BF73E_1_105_c_1764941574360.jpeg",
    order: 24,
  },
  {
    title: "Stardust",
    medium: "Charcoal Portrait",
    description: "A tribute to the Starman himself. This evocative portrait captures the iconic lightning bolt and otherworldly presence of rock's most legendary shapeshifter.",
    imageUrl: "/attached_assets/7A6A9F21-4BF5-402C-B174-5015CB440DFA_1_105_c_1764941582410.jpeg",
    order: 25,
  },
  {
    title: "Brooklyn Pup",
    medium: "Graphite Drawing",
    description: "A curious pup poses before the iconic Brooklyn Bridge and Manhattan skyline. This charming piece blends portrait work with architectural rendering in a love letter to New York City.",
    imageUrl: "/attached_assets/639E3EF3-EDAD-4D0C-A505-47B62E755F91_1_105_c_1764941604197.jpeg",
    order: 26,
  },
  {
    title: "Soulful Eyes",
    medium: "Charcoal Portrait",
    description: "Deep, expressive eyes peer out from a cloud of soft fur in this detailed pet portrait. Every strand is carefully rendered to capture the gentle personality within.",
    imageUrl: "/attached_assets/3713B57D-4544-443C-BBA4-597A1DF1FBDF_1_105_c_1764941625934.jpeg",
    order: 27,
  },
  {
    title: "Sands of Time",
    medium: "Pencil Drawing",
    description: "A surrealist composition featuring a classical face emerging from desert sands beneath a distant sun. This dreamlike scene explores themes of eternity, memory, and the passage of time.",
    imageUrl: "/attached_assets/B846EB7B-68E3-436A-BC7D-6048EC975AED_1_105_c_1764941634251.jpeg",
    order: 28,
  },
  {
    title: "Quiet Moments",
    medium: "Graphite Study",
    description: "A contemplative figure rests by a window, captured in rich graphite tones. The play of light and shadow creates an atmosphere of peaceful introspection.",
    imageUrl: "/attached_assets/9A998332-DDDB-436E-9AA6-A6763164DCB1_1_201_a_1764941648636.jpeg",
    order: 29,
  },
  {
    title: "Vanitas",
    medium: "Ink and Graphite",
    description: "A memento mori study pairing an animal skull with the folds of a denim jacket. This still life explores the juxtaposition of mortality and everyday objects with meticulous detail.",
    imageUrl: "/attached_assets/D4919F83-D2EF-4533-8585-A9CA9A48EE7F_1_105_c_1764941661858.jpeg",
    order: 30,
  },
];

const seedCvEntries = [
  {
    role: "Product Owner, GTM CX Analytics and AI",
    company: "Snowflake",
    period: "2023 - Present",
    description: "Leading a high-impact team of AI specialists, Data Scientists, and Data Analysts to transform customer support data into strategic insights. Driving enterprise-wide analytics initiatives that directly influence product development and elevate customer experience. Pioneering data-driven methodologies to identify patterns, predict trends, and deliver actionable recommendations that shape business outcomes.",
    order: 0,
  },
  {
    role: "Director, Product Management",
    company: "SiriusXM",
    period: "2014 - 2023",
    description: "Led enterprise analytics platform serving 1,500+ users, driving data-driven decision making across business lines. Defined product vision and roadmaps aligned with corporate objectives. Managed high-performing team of data analysts and product owners delivering cross-divisional analytics dashboards. Built catalog of 250+ analytics dashboards, Data Dictionary with Talend APIs, Executive Insights platform with Google APIs, and Smart Search using Neo4j graph technology.",
    order: 2,
  },
  {
    role: "Vice President, Client Technology",
    company: "Credit Suisse",
    period: "2007 - 2013",
    description: "Delivered innovative document management solution used by 1,500+ investment bankers to improve productivity. Led migration strategy reducing total cost of ownership by 40% ($1.2M annual savings) through legacy system retirement. Managed global team of business analysts, designers and developers through major architectural transformations.",
    order: 3,
  },
];

export async function seedDatabase() {
  try {
    console.log("Checking database for missing data...");
    
    const existingProjects = await db.select().from(projects);
    const expectedProjectCount = seedProjects.length;
    const hasAllProjects = existingProjects.length >= expectedProjectCount;
    
    if (existingProjects.length === 0 || !hasAllProjects) {
      if (existingProjects.length > 0) {
        await db.delete(projects);
        console.log("Cleared old projects data to reseed with updated content");
      }
      await db.insert(projects).values(seedProjects);
      console.log(`Seeded ${seedProjects.length} projects`);
    } else {
      console.log(`Projects already seeded (${existingProjects.length} found)`);
    }
    
    const existingArtworks = await db.select().from(artworks);
    const expectedArtworkCount = seedArtworks.length;
    const hasAllArtworks = existingArtworks.length >= expectedArtworkCount;
    const hasCorrectArtworks = existingArtworks.some(a => 
      a.medium?.includes("AI-Generated") || a.medium?.includes("Digital") || 
      a.medium?.includes("Pencil") || a.medium?.includes("Charcoal")
    );
    
    if (existingArtworks.length === 0 || !hasCorrectArtworks || !hasAllArtworks) {
      if (existingArtworks.length > 0) {
        await db.delete(artworks);
        console.log("Cleared old artworks data");
      }
      await db.insert(artworks).values(seedArtworks);
      console.log(`Seeded ${seedArtworks.length} artworks`);
    } else {
      console.log(`Artworks already seeded (${existingArtworks.length} found)`);
    }
    
    const existingCvEntries = await db.select().from(cvEntries);
    if (existingCvEntries.length === 0) {
      await db.insert(cvEntries).values(seedCvEntries);
      console.log(`Seeded ${seedCvEntries.length} CV entries`);
    } else {
      console.log(`CV entries already seeded (${existingCvEntries.length} found)`);
    }
    
    console.log("Database check complete!");
  } catch (error) {
    console.error("Error seeding database:", error);
  }
}
