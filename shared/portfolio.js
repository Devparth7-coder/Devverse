export const profile = {
  name: "Dev Parth",
  title: "Full-stack developer focused on AI-powered web experiences",
  location: "India",
  summary:
    "Dev Parth builds practical AI tools, polished web interfaces, and playful software experiments using JavaScript, Python, HTML, CSS, and MySQL.",
  skills: ["JavaScript", "Python", "HTML", "CSS", "MySQL"],
  hirePitch:
    "Hire Dev Parth for the mix of AI curiosity, frontend craft, backend fundamentals, and the habit of turning project ideas into usable products."
};

export const projects = [
  {
    id: "resume",
    name: "AI Resume Analyzer",
    type: "AI career intelligence",
    github: "https://github.com/Devparth7-coder/AI-Resume-Analyzer",
    live: "https://ai-resume-analyzer-umber-mu.vercel.app/",
    image:
      "https://opengraph.githubassets.com/devverse-resume-analyzer/Devparth7-coder/AI-Resume-Analyzer",
    accent: "#00e5ff",
    stack: ["JavaScript", "AI", "Resume parsing", "UX"],
    summary:
      "An AI-assisted resume analyzer that reviews candidate profiles, highlights strengths, and gives improvement guidance for better job readiness.",
    dashboard:
      "Upload simulation, ATS score, keyword matching, role-fit signals, and improvement recommendations."
  },
  {
    id: "stocks",
    name: "Stock Predictor AI",
    type: "Market signal lab",
    github: "https://github.com/Devparth7-coder/stock-predictor-AI",
    image:
      "https://opengraph.githubassets.com/devverse-stock-predictor/Devparth7-coder/stock-predictor-AI",
    accent: "#8cff9b",
    stack: ["Python", "AI", "Data", "Charts"],
    summary:
      "A predictive AI experiment for exploring stock movement patterns, model-driven signals, and market trend visualization.",
    dashboard:
      "Animated price line, confidence bands, signal cards, and model output panels."
  },
  {
    id: "pacman",
    name: "PyPacman",
    type: "Playable Python arcade",
    github: "https://github.com/Devparth7-coder/Pypacman",
    image:
      "https://opengraph.githubassets.com/devverse-pypacman/Devparth7-coder/Pypacman",
    accent: "#ffef5a",
    stack: ["Python", "Game logic", "Canvas", "Arcade"],
    summary:
      "A Pacman-style game project that shows Dev's interest in interactive logic, game loops, collision rules, and playful coding.",
    dashboard:
      "Playable canvas preview with pellets, ghosts, score, and keyboard movement."
  }
];

export const skillTree = [
  {
    category: "Frontend",
    color: "#00e5ff",
    nodes: [
      { label: "React", value: 88 },
      { label: "HTML", value: 92 },
      { label: "CSS", value: 86 },
      { label: "GSAP", value: 78 }
    ]
  },
  {
    category: "Backend",
    color: "#8cff9b",
    nodes: [
      { label: "Node.js", value: 80 },
      { label: "Express", value: 78 },
      { label: "MySQL", value: 75 },
      { label: "REST APIs", value: 82 }
    ]
  },
  {
    category: "AI",
    color: "#ff3df2",
    nodes: [
      { label: "OpenAI API", value: 78 },
      { label: "Prompting", value: 84 },
      { label: "Python ML", value: 76 },
      { label: "Data UX", value: 80 }
    ]
  },
  {
    category: "Tools",
    color: "#a855f7",
    nodes: [
      { label: "GitHub", value: 86 },
      { label: "Vercel", value: 82 },
      { label: "Three.js", value: 72 },
      { label: "Debugging", value: 84 }
    ]
  }
];

export const navLevels = [
  { id: "base", label: "Base", section: "about", description: "About" },
  { id: "lab", label: "Lab", section: "projects", description: "Projects" },
  { id: "arena", label: "Arena", section: "skills", description: "Skills" },
  { id: "space", label: "Space", section: "contact", description: "Contact" }
];
