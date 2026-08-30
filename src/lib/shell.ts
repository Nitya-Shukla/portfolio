import { also, builds, education, experience, her, toolbox } from "@/lib/content";

/** One rendered line of terminal output. */
export type Line =
  | { kind: "text"; text: string; tone?: "dim" | "accent" | "warn" }
  | { kind: "kv"; key: string; value: string }
  | { kind: "gap" }
  | { kind: "logo" }
  | { kind: "link"; text: string; href: string; external?: boolean };

export type Command = {
  name: string;
  help: string;
  args?: () => string[];
  run: (args: string[]) => Line[];
  effect?: (args: string[]) => void;
  hidden?: boolean;
};

const t = (text: string, tone?: "dim" | "accent" | "warn"): Line => ({ kind: "text", text, tone });
const gap = (): Line => ({ kind: "gap" });
const kv = (key: string, value: string): Line => ({ kind: "kv", key, value });

const projectSlugs = () => builds.map((b) => b.slug);

function projectLines(query: string): Line[] {
  const found = builds.find((b) => b.slug === query.toLowerCase());
  if (!found) {
    return [t(`no such project: ${query}`, "warn"), t("try 'ls' to see what is here", "dim")];
  }
  const lines: Line[] = [
    t(found.name, "accent"),
    t(found.kicker, "dim"),
    gap(),
    t(found.premise),
    gap(),
    ...found.points.map((p) => t(`- ${p}`)),
    gap(),
    t(found.close),
    gap(),
    kv("stack", found.stack.join(", ")),
  ];
  if (found.href) {
    lines.push({ kind: "link", text: found.href.replace("https://", ""), href: found.href, external: true });
  } else if (found.hrefNote) {
    lines.push(t(found.hrefNote, "dim"));
  }
  return lines;
}

export const commands: Command[] = [
  {
    name: "help",
    help: "what you can type",
    run: () => [
      t("commands", "dim"),
      ...commands.filter((c) => !c.hidden).map((c) => kv(c.name, c.help)),
      gap(),
      t("tab completes, up and down walk history, ctrl+l clears", "dim"),
    ],
  },
  {
    name: "neofetch",
    help: "who is this",
    run: () => [
      { kind: "logo" },
      kv("name", her.name),
      kv("role", her.role),
      kv("education", `${education.degree}, ${education.period}`),
      kv("location", her.location),
      kv("stack", "Python, FastAPI, TypeScript, Postgres"),
      kv("interests", "agents with tools, HTTP internals, game loops"),
      kv("status", "open to work"),
      kv("email", her.email),
      gap(),
      t(her.logline, "accent"),
    ],
  },
  {
    name: "whoami",
    help: "the short version",
    run: () => [t(her.logline, "accent"), t(her.sub)],
  },
  {
    name: "ls",
    help: "list projects",
    args: () => ["projects"],
    run: () => [
      t("projects/", "dim"),
      ...builds.map((b) => kv(b.slug, b.kicker)),
      gap(),
      t("open <name> for one of them", "dim"),
    ],
  },
  {
    name: "open",
    help: "open a project",
    args: projectSlugs,
    run: (args) => (args[0] ? projectLines(args[0]) : [t("open what? try 'ls' first", "warn")]),
  },
  {
    name: "cat",
    help: "read a file",
    args: () => ["about.txt", "work.txt", "edu.txt"],
    run: (args) => {
      const file = (args[0] ?? "").replace(/^\.\//, "");
      if (file.startsWith("about")) return [t(her.logline, "accent"), t(her.sub)];
      if (file.startsWith("work")) return runWork();
      if (file.startsWith("edu")) return runEdu();
      if (!file) return [t("cat what? tab completes", "warn")];
      return [t(`cat: ${file}: no such file`, "warn")];
    },
  },
  {
    name: "stack",
    help: "what I reach for",
    run: () => toolbox.map((g) => kv(g.group.toLowerCase(), g.items.join(", "))),
  },
  { name: "work", help: "where I have worked", run: () => runWork() },
  {
    name: "also",
    help: "other things I built",
    run: () => [t("also built", "dim"), ...also.map((a) => t(`- ${a}`))],
  },
  { name: "edu", help: "education", run: () => runEdu() },
  {
    name: "contact",
    help: "how to reach me",
    run: () => [
      { kind: "link", text: her.email, href: her.links.email },
      { kind: "link", text: "github.com/Nitya-Shukla", href: her.links.github, external: true },
      { kind: "link", text: "linkedin.com/in/nityashukla444", href: her.links.linkedin, external: true },
      gap(),
      t("open to backend and AI engineering roles", "dim"),
    ],
  },
  {
    name: "resume",
    help: "open the pdf",
    run: () => [
      t("opening the résumé", "dim"),
      { kind: "link", text: "Nitya_Shukla_Resume.pdf", href: her.resume, external: true },
    ],
    effect: () => {
      if (typeof window !== "undefined") window.open(her.resume, "_blank", "noopener");
    },
  },
  {
    name: "gui",
    help: "read this as a normal page",
    run: () => [t("switching to the readable version", "dim")],
    effect: () => {
      if (typeof window !== "undefined") window.location.assign("/page");
    },
  },
  { name: "clear", help: "clear the screen", run: () => [] },
  {
    name: "sudo",
    help: "escalate",
    hidden: true,
    run: () => [
      t("nitya is not in the sudoers file. this incident has been reported.", "warn"),
      t("(it has not been reported)", "dim"),
    ],
  },
  {
    name: "exit",
    help: "leave",
    hidden: true,
    run: () => [t("there is no exit. try 'gui' for the calm version.", "dim")],
  },
];

function runWork(): Line[] {
  return [
    t(experience.org, "accent"),
    t(`${experience.role} · ${experience.period}`, "dim"),
    t(experience.line),
    gap(),
    ...experience.points.map((p) => t(`- ${p}`)),
  ];
}

function runEdu(): Line[] {
  return [
    t(education.school, "accent"),
    t(`${education.degree} · ${education.period}`, "dim"),
    t(education.place),
  ];
}

export const commandNames = commands.filter((c) => !c.hidden).map((c) => c.name);

export function findCommand(input: string) {
  const [name, ...args] = input.trim().split(/\s+/);
  return { command: commands.find((c) => c.name === name), name, args };
}

/** Longest common prefix, for tab completion. */
export function complete(input: string): { value: string; options: string[] } {
  const parts = input.split(/\s+/);
  const isFirst = parts.length === 1;
  const stem = parts[parts.length - 1] ?? "";
  const pool = isFirst ? commandNames : (commands.find((c) => c.name === parts[0])?.args?.() ?? []);
  const hits = pool.filter((p) => p.startsWith(stem));
  if (hits.length === 0) return { value: input, options: [] };
  if (hits.length === 1) {
    parts[parts.length - 1] = hits[0];
    return { value: parts.join(" ") + " ", options: [] };
  }
  let prefix = hits[0];
  for (const h of hits) {
    while (!h.startsWith(prefix)) prefix = prefix.slice(0, -1);
  }
  parts[parts.length - 1] = prefix;
  return { value: parts.join(" "), options: hits };
}
