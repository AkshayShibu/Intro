# Akshay Shibu — Developer Portfolio

Personal developer portfolio built with React, TypeScript, Vite, Tailwind CSS, Framer Motion, and Lucide Icons.

## Features

- **Dark-first design** with optional light mode toggle persisted in `localStorage`.
- **Modular data architecture** (`src/data/`) separating profile, education, projects, experience, skills, achievements, and certifications from UI components.
- **Interactive project gallery** with category filters, detailed project modal, screenshot switcher, and interactive benchmark / regression charts.
- **Professional experience section** highlighting part-time backend development at RLabZ and the Rajagiri Recruits module independently from personal projects.
- **Responsive layout & accessibility** with semantic landmarks, keyboard modal navigation (`Escape` to close), active section tracking, and downloadable resume PDF (`/Akshay_Shibu_Resume.pdf`).

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run lint
npm run build
npm run preview
```

## Updating Content Without Editing Components

- **Personal info, contact & resume path:** `src/data/profile.ts`
- **Projects & benchmark visualizations:** `src/data/projects.ts`
- **Education timeline:** `src/data/education.ts`
- **Experience & associated projects:** `src/data/experience.ts`
- **Technical skills:** `src/data/skills.ts`
- **Achievements & activities:** `src/data/achievements.ts`
- **Certifications (attach image/PDF paths):** `src/data/certifications.ts`

## Deployment

Deploy the `dist/` output from `npm run build` to Vercel, Netlify, Cloudflare Pages, or GitHub Pages.
