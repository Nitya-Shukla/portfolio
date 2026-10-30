"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { also, builds, craft, education, experience, her, site } from "@/lib/content";
import { RUNE_COLORS, type World } from "@/components/camp/world";

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

export function Camp() {
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const tuner = useRef<HTMLElement>(null);
  const world = useRef<World | null>(null);
  const [step, setStep] = useState(0);
  const [ready, setReady] = useState(false);

  // The signature draws large once per visit, then settles into the header.
  const [intro, setIntro] = useState(true);
  const seenAtMount = useRef<boolean | null>(null);
  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (seenAtMount.current === null) {
      try {
        seenAtMount.current = sessionStorage.getItem("signed") === "1";
        sessionStorage.setItem("signed", "1");
      } catch {
        seenAtMount.current = false;
      }
    }
    const t = setTimeout(() => setIntro(false), reduced || seenAtMount.current ? 0 : 2300);
    return () => clearTimeout(t);
  }, []);

  // The world loads after first paint; without WebGL the night-green ground from CSS stays.
  useEffect(() => {
    let alive = true;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = matchMedia("(pointer: fine)").matches;
    import("@/components/camp/world").then(({ createWorld }) => {
      if (!alive || !canvas.current) return;
      try {
        world.current = createWorld(canvas.current, { reduced, fine });
        setReady(true);
      } catch {
        // No WebGL: the page still reads on the plain ground.
      }
    });
    return () => {
      alive = false;
      world.current?.dispose();
      world.current = null;
    };
  }, []);

  // Scroll walks the camera: the fire in the hero, one runestone per craft
  // through the tuner, up to the aurora for the builds, the forest edge behind
  // the long text, and back to the fire at the end.
  useEffect(() => {
    const el = root.current!;
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = innerHeight;
      const t = tuner.current!.getBoundingClientRect();
      const p = clamp01(-t.top / (t.height - vh));
      const s = Math.min(3, Math.floor(p * 4));
      setStep(s);
      const mid = vh / 2;
      const zone = [...el.querySelectorAll<HTMLElement>("[data-zone]")].find((z) => {
        const r = z.getBoundingClientRect();
        return r.top <= mid && r.bottom > mid;
      })?.dataset.zone;
      const w = world.current;
      if (!w) return;
      const station =
        zone === "craft" ? 1 + Math.min(3, Math.max(0, p * 4 - 0.5)) : zone === "builds" ? 5 : zone === "work" ? 6 : zone === "foot" ? 7 : 0;
      w.setStation(station);
      w.setActive(zone === "craft" ? s : -1);
    };
    const onScroll = () => (raf ||= requestAnimationFrame(update));
    update();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [ready]);

  // A click anywhere stokes the fire, unless it was on a link or button.
  useEffect(() => {
    const down = (e: PointerEvent) => {
      if (!(e.target as Element).closest?.("a, button")) world.current?.burst();
    };
    addEventListener("pointerdown", down);
    return () => removeEventListener("pointerdown", down);
  }, []);

  const goToStep = (i: number) => {
    const t = tuner.current!;
    const span = t.offsetHeight - innerHeight;
    scrollTo({ top: t.offsetTop + span * ((i + 0.5) / 4), behavior: "smooth" });
  };

  return (
    <div ref={root} className="camp" data-intro={intro ? "" : undefined} data-ready={ready ? "" : undefined}>
      <canvas ref={canvas} className="camp-world" aria-hidden />

      <header className="camp-head">
        <a href={her.links.github} className="camp-head-side hidden sm:inline">
          @{her.handle}
        </a>
        <a href="#top" className="camp-sign" aria-label="Nitya, back to top" onClick={() => setIntro(false)}>
          <svg viewBox="0 0 220 90" className="signature" role="img" aria-label="Nitya">
            <text x="40" y="58" className="signature-word">
              Nitya
            </text>
            <path className="signature-swash" d="M14 70 C 70 61, 140 58, 206 66" pathLength={1} />
          </svg>
        </a>
        <a href={her.resume} className="camp-head-side text-right">
          Résumé
        </a>
      </header>

      <main id="top" className="camp-main">
        <section data-zone="hero" className="c-hero">
          <p className="c-kicker">
            {her.name}, {her.role.toLowerCase()}.
          </p>
          <h1 className="c-title">
            I build things
            <em> and I ship them.</em>
          </h1>
          <p className="c-sub">{her.sub}</p>
          <p className="c-hint">
            <span aria-hidden className="c-spark" />
            <span className="c-hover-only">Click anywhere to stoke the fire.</span>
            <span className="c-touch-only">Tap anywhere to stoke the fire.</span>
          </p>
        </section>

        <section ref={tuner} data-zone="craft" id="craft" className="c-tuner" aria-label="What I work in">
          {craft.map((c, i) => (
            <span key={c.label} id={`craft-${i}`} className="c-anchor" style={{ top: `${i * 25}%` }} />
          ))}
          <div className="c-stage">
            <nav className="c-rail" aria-label="Crafts">
              {craft.map((c, i) => (
                <button
                  key={c.label}
                  type="button"
                  aria-current={step === i ? "true" : undefined}
                  onClick={() => goToStep(i)}
                  style={{ "--c": RUNE_COLORS[i] } as CSSProperties}
                >
                  {c.label}
                </button>
              ))}
            </nav>
            <div className="c-panels">
              {craft.map((c, i) => (
                <div
                  key={c.label}
                  className="c-panel"
                  data-active={step === i ? "" : undefined}
                  aria-hidden={step !== i}
                  style={{ "--c": RUNE_COLORS[i] } as CSSProperties}
                >
                  <h2 className="c-word">{c.label}</h2>
                  <p className="c-line">{c.line}</p>
                  <ul className="c-kit">
                    {c.kit.map((k) => (
                      <li key={k}>{k}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section data-zone="builds" id="builds" className="c-block">
          <h2 className="c-head">Things I built</h2>
          <ul className="c-builds">
            {builds.map((b) => (
              <li key={b.slug} onPointerEnter={() => world.current?.flare()} onFocus={() => world.current?.flare()}>
                <h3>{b.name}</h3>
                <p className="c-kick">{b.kicker}</p>
                <p className="c-line">{b.teaser}</p>
                <p className="c-stack">{b.stack.join(", ")}</p>
                {b.href ? (
                  <a className="c-link" href={b.href} target="_blank" rel="noreferrer">
                    View the source
                  </a>
                ) : null}
              </li>
            ))}
          </ul>
        </section>

        <section data-zone="work" id="work" className="c-block c-work">
          <div>
            <h2 className="c-head">Work</h2>
            <div className="c-role">
              <div className="c-role-top">
                <h3>{experience.org}</h3>
                <span>{experience.period}</span>
              </div>
              <p className="c-role-title">{experience.role}</p>
              <p className="c-line">{experience.line}</p>
              <ul className="c-points">
                {experience.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          </div>
          <div className="c-side">
            <h2 className="c-mini">Also built</h2>
            <ul className="c-points">
              {also.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
            <h2 className="c-mini">Studied</h2>
            <p className="c-line">
              {education.degree}, {education.school}. {education.period}.
            </p>
          </div>
        </section>

        <footer data-zone="foot" className="c-block c-foot">
          <nav className="c-foot-words" aria-label="Crafts">
            {craft.map((c, i) => (
              <a
                key={c.label}
                href={`#craft-${i}`}
                style={{ "--c": RUNE_COLORS[i] } as CSSProperties}
                onClick={(e) => {
                  e.preventDefault();
                  goToStep(i);
                }}
              >
                {c.label.toLowerCase()}
              </a>
            ))}
          </nav>
          <p className="c-about">{site.about}</p>
          <div className="c-foot-links">
            <a href={her.links.email}>{her.email}</a>
            <a href={her.links.github}>GitHub</a>
            <a href={her.links.linkedin}>LinkedIn</a>
            <a href={her.resume}>Résumé</a>
          </div>
        </footer>
      </main>
    </div>
  );
}
