# nitya shukla · portfolio

Personal site and résumé source. Next.js (App Router) + Tailwind v4, deployed on Vercel.

The site is shot like a short film: a title card, four chapters (one per project), then work, kit
and an end card. Everything visual is drawn in code (a parallax starfield over a noise nebula, a
plate per chapter, film grain, a lens vignette). There are no image assets.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build
```

## Where things live

| Path | What |
| --- | --- |
| `src/lib/content.ts` | **All site content.** Edit this, not the components. |
| `src/components/scene/starfield.tsx` | Background canvas: parallax stars, nebula, occasional meteor. |
| `src/components/scene/plate.tsx` | One abstract plate per chapter: assembling voxels, nested request layers, a search tree, a descending fleet. Driven by scroll position. |
| `src/components/scene/chapter.tsx` | A project, pinned on screen while you read it. |
| `src/components/scene/rest.tsx` | Work, kit, education, end card. |
| `src/lib/gen.ts` | Seeded noise and the timecode formatter. Deterministic, so server and client agree. |
| `src/hooks/use-raf.ts` | The single animation loop. Pauses off-screen, on hidden tabs, and under `prefers-reduced-motion`. |
| `resume/resume.html` | Résumé source, print-styled for A4, one page. |
| `resume/build.sh` | Renders the résumé to PDF and copies it into `public/`. |

## Updating the résumé

```bash
./resume/build.sh          # needs google-chrome-stable, or set CHROME=...
```

Fonts are vendored in `resume/fonts/` so the build never needs the network, and they are static
faces on purpose: Chrome's PDF backend turns variable fonts into Type 3 glyph programs, which many
viewers render blurry.

## Content rules

- Every project claim should be checkable against the code in the repo it links to.
- Employer work stays at the level of what was built and with what. No internal detail.
- No em dashes.

## Still to do

- Push the Akinator repository and swap `hrefNote` for a real `href` in `src/lib/content.ts`.
- Fix `lis_dir` in `Nitya-Shukla/web_server` (callers use `list_dir`, so listings raise
  `AttributeError`).
- Add a `.gitignore` to `Nitya-Shukla/alien_invasion`; the virtualenv and `__pycache__` are committed.
- Add the deployed URL to the résumé header once the site is live.
