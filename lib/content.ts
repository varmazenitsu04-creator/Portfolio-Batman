export const site = {
  url:
    process.env.NEXT_PUBLIC_SITE_URL ||
    "https://harshithvarma.vercel.app",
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
  email: "harshithvarma50@gmail.com",
  phone: "+91 9908896811",
  phoneHref: "+919908896811",
  github: "https://github.com/varmazenitsu04-creator",
  linkedin: "https://linkedin.com/in/harshith-varma-ba657729a",
  resume: "/resume.pdf",
  itch: "https://harshith-varma.itch.io/",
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
  { value: 5, label: "Selected projects" },
  { value: 3, label: "Game engines" },
  { value: 2, label: "Programming languages" },
  { value: 2, suffix: "nd", label: "IGDC Web Game" },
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
  image?: string;
  imageAlt?: string;
  demoUrl?: string;
  role?: string;
  status?: string;
};

export const projects: Project[] = [
  {
    "slug": "blastbox",
    "index": "01",
    "title": "BlastBox",
    "kind": "Physics puzzle",
    "year": "Unity",
    "description": "A physics puzzle game where players destroy crates and trigger chain reactions to guide a ball into a basket.",
    "tech": [
      "Unity",
      "Web Game",
      "Physics"
    ],
    "highlights": [
      "Led game design and collaborated on development.",
      "Helped create the playable physics puzzle experience."
    ],
    "accent": "#E9C46A",
    "image": "/projects/blastbox-cover.png",
    "imageAlt": "BlastBox title screen",
    "demoUrl": "https://manishchetla.itch.io/blastbox",
    "role": "Lead Game Designer · Game Developer",
    "status": "IGDC runner-up"
  },
  {
    "slug": "last-grove",
    "index": "02",
    "title": "Last Grove",
    "kind": "Tower defense",
    "year": "Unity",
    "description": "A 2D cartoon-style tower defense prototype set in a desert, with tower placement, upgrades, enemy waves, and a gold economy.",
    "tech": [
      "Unity",
      "Strategy",
      "Gameplay Systems"
    ],
    "highlights": [
      "Collaborated on design and development with Manish Chetla and Mohith Mitta.",
      "The project includes enemy pathfinding, wave management, modular towers, upgrades, economy, and UI systems."
    ],
    "accent": "#7BE0AD",
    "image": "/projects/last-grove-cover.png",
    "imageAlt": "Last Grove title screen in a cartoon desert",
    "demoUrl": "https://manishchetla.itch.io/last-grove",
    "role": "Design & Development",
    "status": "Playable prototype"
  },
  {
    "slug": "crazy-parkour",
    "index": "03",
    "title": "Crazy Parkour",
    "kind": "Game jam project",
    "year": "Unity",
    "description": "A parkour-focused game built around fast-paced movement and traversal challenges.",
    "tech": [
      "Unity",
      "Parkour",
      "Game Jam"
    ],
    "highlights": [
      "Developed the parkour game.",
      "Created promotional concepts and release-phase marketing content."
    ],
    "accent": "#8FB8F0"
  },
  {
    "slug": "fpp-parkour-game",
    "index": "04",
    "title": "FPP Parkour Game",
    "kind": "Gameplay programming",
    "year": "Unity",
    "description": "A first-person parkour project featuring walking, sprinting, jumping, sliding, dashing, and wall running.",
    "tech": [
      "Unity",
      "Movement Systems",
      "CharacterController"
    ],
    "highlights": [
      "Implemented first-person movement and traversal mechanics.",
      "Used CharacterController-based movement and layer-filtered wall detection for traversal."
    ],
    "accent": "#E58C6A"
  },
  {
    "slug": "mask-man",
    "index": "05",
    "title": "Mask Man",
    "kind": "2D platformer",
    "year": "Unity",
    "description": "An unfinished 2D platformer concept focused on player gameplay and level progression.",
    "tech": [
      "Unity",
      "2D Platformer",
      "Game Design"
    ],
    "highlights": [
      "Worked on gameplay implementation.",
      "Contributed to game design documentation."
    ],
    "accent": "#C29BF0",
    "status": "Unfinished prototype"
  }
];

export const achievements = [
  {
    "title": "Web Game Runner-up",
    "organization": "IGDC",
    "date": "2026",
    "description": "Runner-up in the Web Game category."
  },
  {
    "title": "Award Consideration",
    "organization": "IGDC",
    "description": "Selected for consideration in Best Web Game and Student Game of the Year."
  },
  {
    "title": "Indie 60 & Spotlight Selection",
    "organization": "IGDC",
    "description": "Blast Box was selected for Indie 60 and Spotlight."
  },
  {
    "title": "Fourth Place",
    "organization": "Roblox Game Development Competition",
    "description": "Secured fourth place in the competition."
  },
  {
    "title": "Participant",
    "organization": "Global Game Jam",
    "date": "2025",
    "description": "Participated in the international game development event."
  }
] as const;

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
    items: ["C#", "C++ Basics", "Unreal Blueprints"],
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
    items: ["TextMeshPro", "Dreamteck Splines", "Photon PUN", "Unity New Input System"],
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
  { label: "Achievements", href: "#achievements" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
] as const;
