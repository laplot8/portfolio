# Umar Azam — Portfolio

Personal developer portfolio for [Umar Azam](https://github.com/umarazamdev) — Full-Stack & Mobile Developer. A single-page site covering background, skills, projects, experience, services, education, and a working contact form.

Built with Next.js 16 (App Router, Turbopack), TypeScript, Tailwind CSS v4, and Framer Motion.

## Features

- **Responsive, animated UI** — scroll-spy navigation with an animated active indicator, glassmorphism accents, tilt/glare hover cards, and reveal-on-scroll animations, all respecting `prefers-reduced-motion`.
- **Contact form** — posts to a `/api/contact` route backed by [Resend](https://resend.com), with server-side validation, a honeypot field, and per-IP rate limiting.
- **SEO & social** — dynamic Open Graph image, branded favicon/apple touch icon, `sitemap.xml`, `robots.txt`, a web app manifest, and Person JSON-LD structured data.
- **Accessibility** — skip-to-content link, keyboard-dismissible mobile nav, `aria-current` on the active nav link, and WCAG AA–compliant contrast throughout.
- **Security headers** — a strict Content-Security-Policy plus `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, and HSTS, configured in [`next.config.ts`](next.config.ts).
- **Custom error states** — branded `not-found` and `error` pages.

## Getting started

Requires Node.js 18.18+.

```bash
npm install
cp .env.example .env.local   # then fill in the values (see below)
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment variables

| Variable            | Required | Description                                                              |
| -------------------- | -------- | -------------------------------------------------------------------------- |
| `RESEND_API_KEY`     | No\*     | API key from [resend.com](https://resend.com) used to send contact form emails. |
| `CONTACT_TO_EMAIL`   | No       | Inbox that receives contact form submissions. Defaults to Umar's email.  |

\*Without a key, the site still builds and runs — the contact form validates input normally but returns a clear error asking visitors to reach out directly instead of failing silently.

## Scripts

```bash
npm run dev     # start the dev server (Turbopack)
npm run build   # production build
npm run start   # serve the production build
npm run lint    # run ESLint
```

## Project structure

```
src/
├─ app/                 # routes, layout, and metadata (sitemap, robots, icons, OG image, manifest)
│  └─ api/contact/       # contact form API route (Resend)
├─ components/
│  ├─ layout/            # navbar, footer
│  ├─ sections/           # hero, about, skills, projects, experience, services, education, contact
│  ├─ icons/              # brand icon components
│  └─ ui/                 # button, badge, and other primitives
└─ lib/                  # shared data and utilities
```

All copy — skills, projects, experience, services, and profile info — lives in [`src/lib/data.ts`](src/lib/data.ts). Update it there rather than in individual section components.

## Deployment

Configured for [Netlify](https://netlify.com) via [`netlify.toml`](netlify.toml) using `@netlify/plugin-nextjs`. To deploy:

1. Import this repository into Netlify (Add new site → Import an existing project).
2. Netlify auto-detects the build settings from `netlify.toml`.
3. Add `RESEND_API_KEY` and `CONTACT_TO_EMAIL` under Site settings → Environment variables.

Every push to `master` triggers a new deployment automatically once the site is linked.

## Stack

Next.js · TypeScript · Tailwind CSS v4 · Framer Motion · Resend · lucide-react
