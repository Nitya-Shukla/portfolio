/**
 * All site content. Projects are described from what the code actually does,
 * which is the point of showing them.
 */

export const her = {
  name: "Nitya Shukla",
  handle: "Nitya-Shukla",
  role: "Backend Engineer",
  logline: "I build the machinery behind the product.",
  sub: "Python and APIs, agents that use tools, and the layers underneath that nobody sees until they break.",
  location: "Jabalpur, India",
  email: "nityashukla444@gmail.com",
  resume: "/Nitya_Shukla_Resume.pdf",
  links: {
    github: "https://github.com/Nitya-Shukla",
    linkedin: "https://www.linkedin.com/in/nityashukla444/",
    email: "mailto:nityashukla444@gmail.com",
  },
} as const;

export type Plate = "voxel" | "layers" | "branch" | "fleet";

export type Build = {
  slug: string;
  index: string;
  name: string;
  kicker: string;
  /** One short line for the tile face. */
  teaser: string;
  plate: Plate;
  premise: string;
  points: string[];
  close: string;
  stack: string[];
  href?: string;
  hrefNote?: string;
};

export const builds: Build[] = [
  {
    slug: "voice-agent",
    index: "01",
    name: "Voice Agent with Browser Automation",
    kicker: "Ask out loud, and a browser does the digging",
    teaser: "A Pipecat voice agent that finds the recruiters for you.",
    plate: "branch",
    premise:
      "Finding the right person to write to at a company is slow, repetitive browsing. So I handed the browsing to an agent and put a voice in front of it.",
    points: [
      "A Pipecat voice agent that hands research jobs to a browser automation agent.",
      "It reads a file of company names, finds each company's recruiters online and writes their details back.",
      "When no recruiter turns up, it falls back to finding the company's engineers instead.",
    ],
    close: "The code goes public soon.",
    stack: ["Python", "Pipecat"],
  },
  {
    slug: "browser-task-agent",
    index: "02",
    name: "Browser Task Agent",
    kicker: "Plain English in, a working browser script out",
    teaser: "An agent that writes its own Playwright script and fixes it.",
    plate: "layers",
    premise:
      "Clicking through a web app to do the same task again and again is a script waiting to be written. So I made an agent write it, and let it see the page when it gets it wrong.",
    points: [
      "Describe a task in plain English, like adding a user to a Notion workspace, and the agent writes the Playwright script for it.",
      "When a run fails it reads the screenshot, works out the right selectors and tries again.",
      "It lands a working script, about 114 lines, in 8 to 10 attempts.",
    ],
    close: "The model does the writing. The screenshots keep it honest.",
    stack: ["Python", "DeepAgents", "LangChain", "Gemini", "Playwright"],
    href: "https://github.com/Nitya-Shukla/nl-to-playwright-agent",
  },
  {
    slug: "minecraft-bot",
    index: "03",
    name: "minecraft-bot",
    kicker: "An agent that plays Minecraft",
    teaser: "Ten tools, a reflex layer, and a voice in game chat.",
    plate: "voxel",
    premise:
      "Give a language model a world it can act in and the interesting problem is not the model. It is the hands: what the agent is allowed to do, how it sees, and what happens in the second and a half before it can think.",
    points: [
      "Ten tools exposed over MCP: move, mine, place, craft, eat, drop, world state, block search, status, abort. Each has a typed schema the model is held to.",
      "A reflex layer that runs in-process, with no model in the loop, reacting to the game's own events. A creeper fuse lasts 1.5 seconds; a chat round trip does not fit inside it.",
      "A voice in game chat, so the agent is spoken to where it lives rather than through a terminal on the side.",
      "Around twenty test files across the bot, chat, tool and reflex layers, including live tests against a running server.",
    ],
    close: "The model gets to be the brain because everything else is already reliable.",
    stack: ["TypeScript", "MCP", "mineflayer", "Node", "zod"],
    href: "https://github.com/Nitya-Shukla/minecraft_agent",
  },
  {
    slug: "web-server",
    index: "04",
    name: "A web server",
    kicker: "Built from the request up",
    teaser: "A static file server with no framework underneath it.",
    plate: "layers",
    premise:
      "Frameworks are easy to use and easy to not understand. So I wrote the thing they are hiding: a server that takes a raw request and decides, itself, what a path means.",
    points: [
      "A static file server written directly against Python's low-level request handler, with no framework between the request and the decision.",
      "Routing as an ordered set of cases, each one asked in turn whether it applies: missing path, plain file, directory with an index, directory without one, and a catch-all that refuses politely.",
      "Files and generated directory listings served with the right status codes, and HTML error pages for anything that cannot be resolved.",
    ],
    close: "Small on purpose. The point was to know what happens, not to ship a framework.",
    stack: ["Python", "http.server", "OOP dispatch"],
    href: "https://github.com/Nitya-Shukla/web_server",
  },
  {
    slug: "akinator",
    index: "05",
    name: "Akinator, agent edition",
    kicker: "Twenty questions, played by a model",
    teaser: "An agent that researches its own guesses mid-game.",
    plate: "branch",
    premise:
      "The game is a search problem wearing a costume. Every question should cut the space of answers roughly in half, and the agent has to decide what to ask next while it is still uncertain.",
    points: [
      "A single agent with tools rather than a decision tree, free to research candidate answers with live web search between turns.",
      "A React frontend over a FastAPI backend, with per-session state so several games can run at once.",
      "Turns held to one to three seconds, because a guessing game that stalls stops being a game.",
    ],
    close: "Built with my partner.",
    stack: ["LangGraph", "FastAPI", "React", "Gemini", "Tavily"],
    href: "https://github.com/Nitya-Shukla/akinator-game",
  },
  {
    slug: "alien-invasion",
    index: "06",
    name: "Alien Invasion",
    kicker: "Where the loop started",
    teaser: "A 2D shooter, and the honest game loop underneath.",
    plate: "fleet",
    premise:
      "A 2D shooter is a game loop, and a game loop is the most honest program there is: read input, move everything, resolve what collided, draw, repeat, sixty times a second.",
    points: [
      "Object-oriented from the start: separate ship, bullet, alien, settings and statistics objects, with sprite groups holding the fleet and the shots.",
      "Fleet spawning and edge detection, collision resolution between bullets and aliens, lives, and a restart flow behind a play button.",
      "Keyboard input handled per frame, so movement feels continuous instead of stepped.",
    ],
    close: "Not the most complicated thing here. It is where the instinct for a tight loop came from.",
    stack: ["Python", "pygame", "OOP"],
    href: "https://github.com/Nitya-Shukla/alien_invasion",
  },
];

export const experience = {
  org: "Fika AI Research",
  role: "SDE Intern",
  period: "Nov 2024 to Dec 2025",
  line: "Backend work on an agentic automation product: the services under it, the integrations around it, and the LLM pieces on top.",
  points: [
    "An agentic chatbot on FastAPI for Instagram and WhatsApp, which handled thousands of customer queries.",
    "GitHub Actions CI/CD that deploys it to Google Cloud Run.",
    "A full-stack flashcards web app on FastAPI and MongoDB, with study modes and class leaderboards.",
    "An adaptive mode where the LLM explains a topic, quizzes it, and re-teaches with a new question after a miss.",
    "A full-stack real-time whiteboard web app on FastAPI and WebSockets.",
  ],
} as const;

export const toolbox = [
  { group: "Languages", items: ["Python", "TypeScript", "JavaScript", "SQL", "HTML/CSS"] },
  { group: "Backend", items: ["FastAPI", "Flask", "Node.js", "WebSockets", "Pydantic", "SQLAlchemy"] },
  { group: "AI", items: ["LangGraph", "LangChain", "MCP", "Pipecat", "Gemini", "Tavily", "Pinecone", "ChromaDB"] },
  {
    group: "Data and cloud",
    items: ["PostgreSQL", "MongoDB", "Neo4j", "Supabase", "AWS", "GCP (Cloud Run)"],
  },
  { group: "Frontend", items: ["React", "Vite", "Streamlit"] },
  {
    group: "Tools",
    items: ["Git", "GitHub Actions", "Docker", "Playwright", "Linux", "Postman", "n8n", "WhatsApp Business API"],
  },
] as const;

export const education = {
  school: "Gyan Ganga Institute of Technology and Sciences",
  degree: "B.Tech Computer Science and Engineering",
  period: "2022 to 2026",
  place: "Jabalpur, India",
} as const;

/* ---------------------------------------------------------------------------
 * Adapters. The readable page is shared with the other site, so it expects
 * these names. Same shapes, her content.
 * ------------------------------------------------------------------------- */

export const site = {
  ...her,
  about:
    "I like the parts of a system nobody demos: the request handler underneath a framework, the loop that has to hold sixty times a second, the tool an agent is allowed to call. Most of what I build is plumbing, and plumbing is what decides whether the nice part works.",
} as const;

/** What I work in. One line each, no more. */
export const craft = [
  {
    label: "Backend",
    line: "Python services that hold up: APIs, long-lived connections, and data models I can still read next year.",
    kit: ["Python", "FastAPI", "PostgreSQL", "MongoDB", "WebSockets", "Node"],
  },
  {
    label: "Agents and LLMs",
    line: "Agents that do work rather than demos: typed tools, retrieval, and a reflex layer for when a model is too slow.",
    kit: ["MCP", "LangGraph", "LangChain", "Pipecat", "Gemini"],
  },
  {
    label: "Fundamentals",
    line: "Writing the thing a framework hides, to know what it was hiding: HTTP handling, dispatch, game loops.",
    kit: ["http.server", "OOP design", "pygame", "Linux"],
  },
  {
    label: "Data and cloud",
    line: "Somewhere for it all to live, and somewhere for it to run.",
    kit: ["Neo4j", "Pinecone", "Docker", "AWS", "GCP Cloud Run", "GitHub Actions"],
  },
] as const;

/** Things I built end to end. */
export const shipped = builds.map((b) => ({
  name: b.name,
  line: b.teaser,
  kit: b.stack,
}));

export const roles = [
  {
    org: experience.org,
    /** The shared component prints this next to the org when set. */
    note: "",
    title: experience.role,
    period: experience.period,
    line: experience.line,
  },
] as const;

export const side = [
  {
    org: education.school,
    period: education.period,
    line: `${education.degree}. ${education.place}.`,
  },
] as const;
