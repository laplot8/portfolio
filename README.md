# Umar Azam · Product portfolio

The Next.js App Router site at [umarazam.vercel.app](https://umarazam.vercel.app) presents Umar’s work as Co-Founder and Product Lead at [Hantalyze](https://hantalyze.com).

## Local development

Use Node.js 22 and install dependencies with `npm ci`. Run `npm run dev` and open [localhost:3000](http://localhost:3000). The build needs access to Google Fonts.

## Content

- Edit the identity, work, services and navigation in `src/lib/data.ts`. The page metadata, project list and contact address use these values.
- Update `public/resume.pdf` when the profile changes. The original URL is retained for existing links.
- The cat loads its play mode on demand. Sound starts muted. Escape or Rest returns it to the corner.

## Contact

Set `RESEND_API_KEY` in the deployment environment and locally in `.env.local`. Use a verified sender in `CONTACT_FROM_EMAIL`. It defaults to the portfolio email. All enquiries go to `personal.email`. The previous `CONTACT_TO_EMAIL` setting is ignored. The form offers a direct email link if delivery fails.

## Checks and hosting

Run `npm run lint`, `npx next typegen`, `npx tsc --noEmit` and `npm run build`. GitHub Actions runs these checks for master. Use the Vercel project for deployment, including its server runtime for the contact endpoint. The workflow does not publish a separate Netlify build.
