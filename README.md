# Ahmad Bouzid · Portfolio

Personal portfolio: Next.js 16 (App Router, static export), TypeScript, Tailwind CSS v4, Framer Motion, Lucide icons and next-themes.

## Develop

```bash
npm install
npm run dev        # http://localhost:3000
npm run lint
npm run build      # static site written to out/
```

## Edit content

All text, skills, projects and timeline entries live in `src/content/profile.ts`.
Components only render that data.

- Photo: `public/ahmad-bouzid.webp`
- CV download: `public/ahmad-bouzid-cv.pdf`
- Social preview image: `public/og-image.png`

## Environment variables

Copy `.env.example` to `.env.local`:

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public URL, used for the canonical link, sitemap and social previews. Picked up automatically on Vercel. |
| `NEXT_PUBLIC_WEB3FORMS_KEY` | Free access key from [web3forms.com](https://web3forms.com). Messages from the contact form go to the inbox the key was created for. Without it, the form opens the visitor's mail app with the message pre-filled. |

## Deploy

Live at **https://ahmadbouzid.github.io**. Every push to `main` runs `.github/workflows/deploy.yml`,
which lints, builds the static site and publishes `out/` to GitHub Pages.

To enable in-page sending for the contact form, add a repository secret named `WEB3FORMS_KEY`
(Settings → Secrets and variables → Actions) and re-run the workflow.

## Structure

```
src/
  app/            layout (fonts, metadata), page, robots, sitemap, icon
  components/     navbar, loader, theme toggle, reveal, spotlight card, contact form…
    sections/     hero, about, skills, projects, experience, contact, footer
  content/        profile.ts (all personal content)
  lib/            active-section and intro hooks
```
