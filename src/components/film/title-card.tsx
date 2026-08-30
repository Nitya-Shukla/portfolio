import { ArrowDown, Mail, MapPin } from "lucide-react";
import { Github, Linkedin } from "@/components/brand-icons";
import { site } from "@/lib/content";

/** The title card. Name, one line, and a way to reach me. Nothing else. */
export function TitleCard() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col justify-center py-24"
    >
      <p className="label">a programmer, shipping</p>

      <h1 className="mt-6 font-display text-[clamp(3rem,11vw,8.5rem)] leading-[0.92] tracking-tight">
        {site.name.split(" ")[0]}
        <br />
        {site.name.split(" ").slice(1).join(" ")}
      </h1>

      <p className="mt-8 max-w-2xl text-balance text-2xl leading-tight text-foreground/90 sm:text-4xl">
        {site.logline}
      </p>
      <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted-foreground">{site.sub}</p>

      <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-3">
        <a
          href={site.links.email}
          className="inline-flex items-center gap-2 border-b border-primary/50 pb-0.5 font-mono text-xs text-primary transition-colors hover:border-primary"
        >
          <Mail className="size-3.5" />
          {site.email}
        </a>
        <a
          href={site.links.github}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground"
        >
          <Github className="size-3.5" />
          github
        </a>
        <a
          href={site.links.linkedin}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground"
        >
          <Linkedin className="size-3.5" />
          linkedin
        </a>
        <span className="inline-flex items-center gap-2 font-mono text-xs text-muted-foreground">
          <MapPin className="size-3.5" />
          {site.location}
        </span>
      </div>

      <a
        href="#craft"
        className="mt-20 inline-flex items-center gap-2 label transition-colors hover:text-foreground"
      >
        <ArrowDown className="size-3.5 animate-bounce" />
        roll it
      </a>
    </section>
  );
}
