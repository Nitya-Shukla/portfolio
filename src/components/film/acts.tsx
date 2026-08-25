import { craft, now, roles, shipped, side } from "@/lib/content";
import { Act, Cut } from "@/components/film/act";

export function ActOne() {
  return (
    <Act id="craft" numeral="capabilities" title="What I build">
      <ul className="grid gap-px overflow-hidden rounded-lg border border-border/60 bg-border/50 sm:grid-cols-2">
        {craft.map((c, i) => (
          <li key={c.label} className="bg-panel/70 p-6">
            <Cut delay={i * 0.05}>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-primary/90">
                {c.label}
              </p>
              <p className="mt-3 text-[15px] leading-relaxed text-foreground/85">{c.line}</p>
              <p className="mt-4 font-mono text-[10.5px] leading-relaxed text-muted-foreground">
                {c.kit.join("  ·  ")}
              </p>
            </Cut>
          </li>
        ))}
      </ul>
    </Act>
  );
}

export function ActTwo() {
  return (
    <Act id="shipped" numeral="selected work" title="Things I shipped">
      <ol className="space-y-px overflow-hidden rounded-lg border border-border/60 bg-border/50">
        {shipped.map((s, i) => (
          <li key={s.name} className="bg-panel/70 px-6 py-5">
            <Cut delay={i * 0.04}>
              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <h3 className="text-lg font-medium tracking-tight">{s.name}</h3>
                <p className="font-mono text-[10.5px] text-muted-foreground">
                  {s.kit.join("  ·  ")}
                </p>
              </div>
              <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-muted-foreground">
                {s.line}
              </p>
            </Cut>
          </li>
        ))}
      </ol>
    </Act>
  );
}

export function ActThree() {
  return (
    <Act id="now" numeral="also" title="Other things I built">
      <div className="grid gap-10 sm:grid-cols-2">
        <Cut>
          <p className="label">side projects</p>
          <ul className="mt-4 space-y-2">
            {now.reading.map((r) => (
              <li key={r} className="flex gap-3 text-[15px] leading-relaxed text-foreground/85">
                <span className="mt-2.5 h-px w-4 shrink-0 bg-primary/70" />
                <span>{r}</span>
              </li>
            ))}
          </ul>
        </Cut>
        <Cut delay={0.06}>
          <p className="label">interested in</p>
          <ul className="mt-4 space-y-2">
            {now.chewing.map((c) => (
              <li key={c} className="flex gap-3 text-[15px] leading-relaxed text-muted-foreground">
                <span className="mt-2.5 h-px w-4 shrink-0 bg-primary/40" />
                <span>{c}</span>
              </li>
            ))}
          </ul>
        </Cut>
      </div>
    </Act>
  );
}

export function Credits() {
  return (
    <Act id="credits" numeral="history" title="Work and study">
      <ol className="space-y-8">
        {roles.map((r, i) => (
          <li key={r.org}>
            <Cut delay={i * 0.04}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="text-lg font-medium tracking-tight">
                  {r.org}
                  {"note" in r && r.note ? (
                    <span className="ml-2 font-mono text-[10.5px] font-normal text-primary/90">
                      {r.note}
                    </span>
                  ) : null}
                </h3>
                <span className="font-mono text-[11px] text-muted-foreground">{r.period}</span>
              </div>
              <p className="mt-0.5 text-sm text-primary/85">{r.title}</p>
              <p className="mt-2 max-w-2xl text-[14.5px] leading-relaxed text-muted-foreground">
                {r.line}
              </p>
            </Cut>
          </li>
        ))}
      </ol>

      <div className="mt-14">
        <Cut>
          <p className="label">education</p>
          <ol className="mt-4 space-y-6">
            {side.map((s) => (
              <li key={s.org}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="text-base font-medium tracking-tight">{s.org}</h3>
                  <span className="font-mono text-[11px] text-muted-foreground">{s.period}</span>
                </div>
                <p className="mt-1 max-w-2xl text-[14.5px] leading-relaxed text-muted-foreground">
                  {s.line}
                </p>
              </li>
            ))}
          </ol>
        </Cut>
      </div>
    </Act>
  );
}
