# Umar Azam — Portfolio

Personal developer portfolio built with Next.js (App Router), TypeScript, Tailwind CSS v4, and Framer Motion.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Contact form

The contact form posts to `/api/contact`, which sends email via [Resend](https://resend.com). To activate it:

1. Create a free Resend account and API key.
2. Copy `.env.example` to `.env.local` and set `RESEND_API_KEY` (and optionally `CONTACT_TO_EMAIL`).

Without a key configured, the form still validates input but returns a clear error asking visitors to email directly instead.

## Content

All copy — skills, projects, experience, services — lives in [`src/lib/data.ts`](src/lib/data.ts). Update it there rather than in individual section components.

## Stack

Next.js · TypeScript · Tailwind CSS v4 · shadcn/ui primitives · Framer Motion · Resend
