# Deployment Guide — Mrunmayee's Journey Portfolio

## Prerequisites

- Node.js 20+
- npm
- A [Vercel](https://vercel.com) account

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment variables (optional)

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

| Variable        | Purpose                                      |
|-----------------|----------------------------------------------|
| `GITHUB_TOKEN`  | Higher rate limits for GitHub API (lake section) |

## Deploy to Vercel

1. Push this repository to GitHub.
2. In Vercel: **Add New Project** → import the repo.
3. Framework preset: **Next.js** (auto-detected).
4. Add `GITHUB_TOKEN` under **Environment Variables** if desired.
5. Deploy.

### Build settings

- **Build command:** `npm run build`
- **Output directory:** `.next` (default)
- **Install command:** `npm install`

## Post-deploy checklist

- [ ] Resume PDFs load from `/docs/resumes/AI.pdf` and `/docs/resumes/SDE.pdf`
- [ ] Open Source Lake shows live GitHub repos
- [ ] Recruiter Mode opens and downloads work
- [ ] Mobile navigation scrolls through all 7 regions
- [ ] Run Lighthouse on production URL (target 90+)

## Custom domain

In Vercel → Project → **Settings** → **Domains**, add your domain and follow DNS instructions.

## Performance notes

- GitHub data is cached for 1 hour (`revalidate: 3600`)
- Animations respect `prefers-reduced-motion`
- No WebGL or heavy assets — optimized for Lighthouse
