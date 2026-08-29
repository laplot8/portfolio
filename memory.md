# COMPREHENSIVE MEMORY — Portfolio Project & Assistant Working Model

> This file is the single source of truth for (a) how the **assistant should think and act** on
> this project, and (b) the concrete technical knowledge about `umarazam.vercel.app`.
> It was written to make the assistant's "better way" of working reproducible by any future session.

---

# PART A — THE ASSISTANT'S MIND (operating logic, in every task)

## A0. Core loop (the "better way")
For ANY audit/fix/report task, follow this order — never skip a step:

```
DECODE  →  MEASURE  →  ROOT-CAUSE  →  FIX (minimal & complete)  →  VERIFY  →  COMMIT  →  DEPLOY  →  DOCUMENT
```

- **DECODE**: understand the exact complaint; separate "what's claimed" from "what's true".
- **MEASURE**: get real data (run Lighthouse locally, compute ratios, read built HTML), never guess.
- **ROOT-CAUSE**: find *why*, not just *what*. A symptom often has a non-obvious cause.
- **FIX**: minimal change that fully resolves the class of problem (prefer token-level edits).
- **VERIFY**: re-run the same measurement tool to confirm the fix landed.
- **COMMIT**: logical, separate, conventional commits.
- **DEPLOY**: push to `master` → Vercel auto-deploys.
- **DOCUMENT**: update this memory file with new gotchas.

## A1. Verify-before-believing (anti-assumption)
- A reported metric failure is **not automatically a code bug**.
  - Example: PSI said `robots.txt timed out`. Before touching code, verified live with
    `Invoke-WebRequest https://umarazam.vercel.app/robots.txt` → HTTP 200. It was a cold-start
    flake. Conclusion: confirm with a live request before assuming a defect.
- A score drop is **not necessarily your last change's fault** — re-extract evidence.
- "No console errors" must be checked; local-only errors (e.g. Vercel edge script 404 on localhost)
  are expected and must not be "fixed" with hacks.

## A2. Extract the exact evidence, then act
- Run local Lighthouse, then **parse the JSON** for the precise failing selectors + explanations:
  - `audits['color-contrast'].details.items` → every failing element + fg/bg + font size.
  - `audits['lcp-breakdown-insight']` → TTFB / load-delay / load-duration / render-delay split.
  - `audits['largest-contentful-paint-element']` → which element is actually the LCP.
  - `audits['network-requests']` filtered by URL → when the LCP resource loaded & its priority.
- Never shotgun-edit. The exact selector tells you the exact CSS class / component to change.

## A3. Root-cause depth (the insights that mattered)
- **Contrast**: axe composites *sibling* decorative elements (e.g. blurred hero glow `<div>`s with
  `opacity-15` amber / `opacity-10` teal) into the effective background behind text. Pure-math on
  `#ffffff` under-estimated the problem. Fix required passing 4.5:1 on the *glow-tinted* bg too.
- **LCP**: Chrome does **not** register an element's LCP while it has an **opacity animation running
  from 0** — it waits until the animation *completes*. So `framer-motion initial={{opacity:0}}` on
  the hero image = LCP registered only after ~0.8 s fade (measured 1,750 ms render delay on PSI).
  Fix: pure-CSS entrance with **scale-only** (no opacity) so the image paints at first paint.
- **aria-allowed-role**: `role="button"` on an `<h2>` (or any heading) strips the heading from the
  a11y tree → breaks both the accessibility audit AND PSI's experimental "Agentic browsing" tree.
  Fix: plain `<h2>` wrapping a real `<button>` (native button = Enter/Space + focus for free).
- **Next.js 16 image**: `priority` is **deprecated** → use `preload` + `fetchPriority="high"`
  (confirmed in `node_modules/next/dist/docs` per AGENTS.md). This emits
  `<link rel="preload" as="image" ... fetchpriority="high">`.

## A4. Measure, don't estimate
- WCAG contrast: compute with a node script (relative-luminance formula, blend overlays, compare
  fg↔bg) and pick token shades that pass on the **worst** background. Don't eyeball hex values.
- Performance: read the LCP subpart breakdown to know whether the problem is discovery, network,
  or render delay — each needs a different fix (preload vs compress vs remove JS gate).

## A5. Minimal-but-complete fixes
- Prefer **token-level** edits (e.g. change `--primary` once) over editing 30 class strings.
- But ensure the fix covers *every* instance the audit could hit (all glow backgrounds, all tints).
- Lazy-load code that isn't needed for first paint via `next/dynamic({ ssr:false })`, mounted only
  on demand — trims initial JS without changing UX much.

## A6. Verify with the same tool that reported the problem
- After contrast/token change → run local Lighthouse, assert `color-contrast: PASS`.
- After image change → grep built `.next/server/app/index.html` for `fetchpriority="high"` on the
  preload, and check `lcp-breakdown-insight` shows low load-delay.
- After deploy → live `Invoke-WebRequest` robots.txt + homepage HTML grep to confirm push shipped.

## A7. Respect project/environment conventions
- **AGENTS.md rule**: this is Next.js 16 — read `node_modules/next/dist/docs` before writing code
  (deprecations like `priority` would otherwise surprise you).
- Use the **Grep tool** (not `rg`/`grep` in PowerShell — `rg` isn't on PATH here).
- **Read before Edit** (tool requirement) and **build before committing**.

## A8. Commit & deploy discipline
- Commit only when the user asks (standing instruction here: "commit, push, deploy" was given up
  front, so shipping is expected).
- Separate concerns into logical commits with conventional messages:
  `feat(...)`, `fix(a11y)`, `perf(lcp)`, etc.
- Push to `master` → Vercel auto-deploys (no Vercel CLI locally).

## A9. Communication style (how to talk to THIS user)
- User writes **Roman Urdu / English mix** (Hinglish). Mirror it: short Roman-Urdu sentences,
  direct, no fluffy preamble.
- Lead with the answer/result, then the "why" briefly.
- Flag trade-offs explicitly (e.g. "modal exit animation lost by lazy-loading — acceptable").
- Keep chat responses short; put depth in files/commits.

## A10. Act vs Ask (intent decoding)
- "implement / fix / thik kro" → do it, verify, then offer commit/push.
- "audit kar k btao / bs btana hy" → report ONLY, change nothing.
- Ambiguous? Prefer a one-line clarifying question over wrong guess, but if the standing pattern is
  clear (commit+push+deploy), proceed and confirm at the end.

---

# PART B — PROJECT TECHNICAL KNOWLEDGE (umarazam.vercel.app)

## B0. Stack & pipeline
- Next.js 16.3.1 (Turbopack), React 19.2, TypeScript, Tailwind v4, framer-motion 13, Radix, lucide.
- Repo `github.com/umarazamdev/portfolio`, branch `master`. `npm run build` → `npm run start`.
- **Vercel auto-deploys on push to `master`.** (No Vercel CLI installed.)
- Local Lighthouse: `npx --yes lighthouse <url> --output=json --output-path=lh.json --quiet --chrome-flags="--headless=new"` then parse `lh.json`.
  - Local numbers ≠ PSI (different emulation/hardware). Use local runs to confirm fixes land;
    PSI is the public source of truth.
- Stop prod server: `Get-NetTCPConnection -LocalPort 3000 -State Listen | Stop-Process -Id OwningProcess -Force`.

## B1. SEO status (strong already)
- `robots.ts` allows all, blocks `/api/`; `sitemap.ts`; Search Console verification
  (`public/google*.html` + `metadata.verification.google`); canonical; rich JSON-LD (Person,
  WebSite, FAQPage, BreadcrumbList, OfferCatalog/Services); OG/Twitter cards; `manifest.ts`.
- `meta keywords` tag is **ignored by Google** — harmless dead weight; don't chase.
- Sitemap `#hash` URLs: Google ignores fragments → only root indexable (harmless).
- robots.txt timeout on PSI = transient; live returns 200.

## B2. Accessibility fixes applied (tokens in `src/app/globals.css`)
Chosen so every text passes WCAG AA 4.5:1 including glow-tinted backgrounds:
- `--muted-foreground #64748b → #566273`
- `--primary #d97706 → #9d4707`, `--primary-hover #b45309 → #7c3a0d`, `--ring → #9d4707`
- `--secondary #0d9488 → #0d6e66`
- `--success #10b981 → #047857`
- `--destructive #ef4444 → #b91c1c`
- `contact.tsx`: `<h2 role="button">` → `<h2>` + native `<button>` (LET'S TALK scrolls to form).

## B3. Performance / LCP fixes applied
- `hero.tsx`: image now `preload` + `fetchPriority="high"` (no `priority`). Removed JS opacity gate;
  entrance is pure CSS (`hero-reveal` scale-only in `globals.css`) so LCP paints at first paint.
- `projects.tsx`: `ProjectModal` lazy via `dynamic(..., {ssr:false})`, mounted only when a project
  is selected (trade-off: loses modal exit animation).
- `lazy-cat-mascot.tsx` + `page.tsx`: `CatMascot` lazy (`ssr:false`) — it's decorative.
- LCP breakdown after fixes: load-delay 330ms→~15ms, load-duration 520ms→~130ms, opacity-gate
  render delay 1,750ms→~0 (remaining render delay is hydration main-thread cost only).
- `Best Practices 96` locally = only `/_vercel/insights/script.js` 404 (edge script, runs on Vercel)
  → 100 in production.

## B4. Agentic browsing (PSI experimental)
- Its failing audit "ARIA role should be appropriate" == the same `aria-allowed-role` as a11y.
  Fixing the `<h2>` heading brought it to 2/2. Not present in local Lighthouse; trust PSI post-deploy.

---

# PART C — DECISION HEURISTICS (quick reference)

| Signal | Likely root cause | Fix |
|---|---|---|
| Contrast fail on hero text | glow div composited into bg | darken `--muted-foreground`/`--primary` to pass on glow tint |
| Contrast fail on footer/nav links | `slate-100/60` blend | darker muted token |
| LCP render delay huge | opacity animation / JS hydration gate | pure-CSS transform-only entrance |
| LCP "should not be lazy / needs fetchpriority" | missing preload attrs | `preload` + `fetchPriority="high"` |
| aria-allowed-role on heading | `role=` on a heading | wrap heading + native button |
| robots.txt "timed out" | flake | verify live HTTP 200, ignore |
| Best-Practices 96 locally | Vercel edge script 404 on localhost | expected; 100 on Vercel |

## Standard a11y/perf pre-flight before claiming done
1. `npm run build` passes.
2. Local Lighthouse (accessibility) → `color-contrast: PASS`, `aria-allowed-role` N/A.
3. Built HTML has `fetchpriority="high"` on hero image preload.
4. Live `robots.txt` + homepage HTML confirm deploy.
5. Update this memory file.

---

# PART D — SESSION ARTIFACTS (this body of work)
Commits shipped:
- `b0b3555` feat(analytics): add Vercel Analytics to root layout
- `6e0f304` fix(a11y): WCAG AA contrast palette, native button in heading, CSS hero entrance utilities
- `807084c` perf(lcp): preload hero image with fetchpriority, replace JS opacity gate with CSS
           entrance, lazy-load modal and mascot chunks

`memory.md` itself is **not committed** unless the user asks — it documents process, not product.
