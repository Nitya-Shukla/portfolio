import { FileText, Mail } from "lucide-react";
import { Github, Linkedin } from "@/components/brand-icons";
import { site } from "@/lib/content";
import { Cut } from "@/components/film/act";

export function EndCard() {
  return (
    <footer id="contact" className="scroll-mt-16 border-t border-border/50 py-24 sm:py-32">
      <Cut>
        <p className="label">contact</p>
        <h2 className="mt-4 max-w-3xl font-display text-[clamp(2.2rem,6vw,4.5rem)] leading-[1.02] tracking-tight">
          Got something that needs building?
        </h2>
        <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-muted-foreground">
          Hiring, collaborating, or an argument about architecture. All welcome.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
          <a
            href={site.links.email}
            className="inline-flex items-center gap-2 border-b border-primary/60 pb-0.5 font-mono text-sm text-primary transition-colors hover:border-primary"
          >
            <Mail className="size-4" />
            {site.email}
          </a>
          <a
            href={site.resume}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground"
          >
            <FileText className="size-3.5" />
            résumé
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
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-3">
          <p className="label">{site.location}</p>
          <p className="font-mono text-[10.5px] text-muted-foreground">
            drawn in code, no stock art
          </p>
        </div>
      </Cut>
    </footer>
  );
}
