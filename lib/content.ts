export const site = {
  url:
    process.env.NEXT_PUBLIC_SITE_URL ||
    "https://harshith-varma-portfolio.vercel.app",
  handle: "harshithvarma.dev",
};

export const person = {
  name: "Harshith Varma",
  firstName: "Harshith",
  lastName: "Varma",
  role: "Game Developer & Level Designer",
  headline: "Crafting worlds you won't want to leave.",
  heroDescription:
    "I design immersive gameplay experiences that blend creativity with technical precision. From gameplay mechanics and level design to polished prototypes, I build games that are engaging, optimized, and memorable.",
  intro:
    "I create immersive gameplay experiences using Unity, Unreal Engine, and Roblox Studio. Passionate about gameplay programming, level design, AI systems, and interactive environments.",
  availability: "Open to game studio roles",
  location: "Hyderabad, India",
  email: "varmazenitsu04@gmail.com",
  phone: "+91 9908896811",
  phoneHref: "+919908896811",
  github: "https://github.com/varmazenitsu04-creator",
  linkedin: "https://linkedin.com/in/harshith-varma-ba657729a",
  resume: "/resume.pdf",
  careerGoal:
    "Join a professional game studio and create immersive, polished gameplay experiences.",
  focus: [
    "Gameplay Programming",
    "Level Design",
    "AI Systems",
    "Interactive Environments",
  ],
} as const;

export const about = {
  paragraphs: [
    "My name is Harshith Varma, a passionate Game Developer and Level Designer dedicated to building immersive player experiences. I specialize in designing gameplay systems, crafting engaging levels, and developing interactive mechanics using Unity, Unreal Engine, and Roblox Studio.",
    "My focus is creating games that combine creativity with strong technical execution. From prototype to polished gameplay, I enjoy solving design challenges, optimizing player experiences, and bringing ideas to life through code and level design.",
    "I have worked on projects ranging from 2D platformers, mobile games, 3D action experiences, multiplayer concepts, and showcase-ready prototypes. I continuously explore new technologies and workflows to improve both game design and development.",
    "My goal is to join a professional game studio where I can contribute innovative gameplay ideas while continuing to grow as a game developer.",
  ],
} as const;

export type Stat = {
  value: number;
  suffix?: string;
  label: string;
};

export const stats: Stat[] = [
  { value: 10, suffix: "+", label: "Projects completed" },
  { value: 3, label: "Game engines" },
  { value: 4, label: "Languages" },
  { value: 5, label: "Shipped prototypes" },
];

export const statusLines = [
  { key: "Current focus", value: "Gameplay Systems & Level Design" },
  { key: "Experience", value: "Aspiring Professional Game Developer" },
  { key: "Based in", value: "Hyderabad, India" },
] as const;

export type Project = {
  slug: string;
  index: string;
  title: string;
  kind: string;
  year: string;
  description: string;
  tech: string[];
  highlights: string[];
  accent: string;
};

export const projects: Project[] = [
  {
    slug: "earths-last-hope",
    index: "01",
    title: "Earth's Last Hope",
    kind: "Sci-fi survival",
    year: "Unity",
    description:
      "A cinematic sci-fi survival game featuring immersive storytelling, exploration, environmental puzzles, and action gameplay inspired by retro-futuristic science fiction.",
    tech: ["Unity", "C#", "Level Design"],
    highlights: [
      "Cinematic storytelling beats",
      "Environmental puzzle design",
      "Exploration & action loop",
    ],
    accent: "#E9C46A",
  },
  {
    slug: "laboratory-escape",
    index: "02",
    title: "Laboratory Escape",
    kind: "First-person puzzle",
    year: "Unity",
    description:
      "A first-person puzzle game where players solve environmental challenges using physics interactions, object manipulation, pressure plates, and exploration mechanics.",
    tech: ["Unity", "C#", "Game Design"],
    highlights: [
      "Physics-driven interactions",
      "Pressure plate logic systems",
      "Readable spatial puzzles",
    ],
    accent: "#7BE0AD",
  },
  {
    slug: "flappy-adventure",
    index: "03",
    title: "Flappy Adventure",
    kind: "Mobile arcade",
    year: "Unity",
    description:
      "A modern reimagining of Flappy Bird featuring progression-based worlds, power-ups, boss battles, collectible coins, and multiple environments.",
    tech: ["Unity", "Mobile", "C#"],
    highlights: [
      "Progression-based worlds",
      "Power-ups & boss battles",
      "Tuned for mobile performance",
    ],
    accent: "#8FB8F0",
  },
  {
    slug: "tower-defense",
    index: "04",
    title: "Tower Defense",
    kind: "Strategy systems",
    year: "Unity",
    description:
      "A strategic tower defense experience with multiple enemy waves, upgrade systems, balanced economy, and progressive level difficulty.",
    tech: ["Unity", "AI", "Gameplay Systems"],
    highlights: [
      "Wave & pathfinding AI",
      "Upgrade and economy balance",
      "Difficulty curve tuning",
    ],
    accent: "#E58C6A",
  },
  {
    slug: "roblox-adventure",
    index: "05",
    title: "Roblox Adventure",
    kind: "Multiplayer experience",
    year: "Roblox",
    description:
      "An interactive Roblox experience focusing on multiplayer gameplay mechanics, engaging environments, and polished player interactions.",
    tech: ["Roblox Studio", "Lua", "Level Design"],
    highlights: [
      "Multiplayer gameplay mechanics",
      "Environment blockout to polish",
      "Player interaction feel",
    ],
    accent: "#C29BF0",
  },
];

export type SkillGroup = {
  title: string;
  caption: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Game Engines",
    caption: "Where the worlds get built",
    items: ["Unity", "Unreal Engine", "Roblox Studio"],
  },
  {
    title: "Programming",
    caption: "How the systems think",
    items: ["C#", "C++", "Lua", "Unreal Blueprints", "Visual Scripting"],
  },
  {
    title: "Game Development",
    caption: "What ships to players",
    items: [
      "Gameplay Programming",
      "Level Design",
      "AI Systems",
      "UI Systems",
      "Physics",
      "Optimization",
      "Game Design",
      "Prototyping",
    ],
  },
  {
    title: "Tools",
    caption: "The daily pipeline",
    items: [
      "Git",
      "GitHub",
      "Visual Studio Code",
      "Blender",
      "Figma",
      "Photoshop",
    ],
  },
];

export type ProcessStep = {
  no: string;
  title: string;
  body: string;
};

export const processSteps: ProcessStep[] = [
  {
    no: "01",
    title: "Prototype",
    body: "Block out the mechanic fast and play it. If the core loop does not feel good grey-boxed, no amount of art will save it.",
  },
  {
    no: "02",
    title: "Systemize",
    body: "Turn the prototype into reusable gameplay systems — data-driven, designer-friendly, and easy to extend across levels.",
  },
  {
    no: "03",
    title: "Design the space",
    body: "Shape levels around the mechanic. Pacing, sightlines, and player guidance decide whether a world is worth exploring.",
  },
  {
    no: "04",
    title: "Polish & optimize",
    body: "Feel, feedback, and frame budget. Tune juice, cut the cost, test on target hardware, then get it in front of players.",
  },
];

export const marqueeItems = [
  "Unity",
  "Unreal Engine",
  "Roblox Studio",
  "C#",
  "C++",
  "Lua",
  "Blueprints",
  "Level Design",
  "AI Systems",
  "Physics",
  "Optimization",
  "Prototyping",
];

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Process", href: "#process" },
  { label: "Work", href: "#work" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
] as const;
