# Tushar Surani — 3D Portfolio

A modern, performant single-page portfolio built with **Next.js 14 (App Router)**, **React Three Fiber**, **Framer Motion**, and **TailwindCSS**. Showcases data-science / ML work with cinematic 3D backgrounds, glassmorphism cards, scroll-triggered animations, and a fully working contact form.

## Features

- 3D particle field hero (mouse-reactive) and 3D skill sphere
- Six fully animated sections: Hero, About, Projects, Experience, Skills, Contact
- Glassmorphism, parallax, scroll-reveals, custom cursor
- Dark / light theme toggle (dark default) via `next-themes`
- Project filter chips (All / ML / DL / Data Analysis / Web Apps)
- Vertical timeline with scroll-reveal
- Working contact form (Web3Forms) with `react-hook-form` + `zod` validation
- SEO-optimised: OG, Twitter cards, JSON-LD `Person` schema
- Performance: lazy-loaded 3D scenes, adaptive DPR, mobile / reduced-motion guards
- TypeScript, ESLint, strict mode

## Tech stack

| Layer        | Library                                  |
| ------------ | ---------------------------------------- |
| Framework    | Next.js 14 (App Router) + React 18 + TS  |
| 3D           | three, @react-three/fiber, @react-three/drei |
| Animation    | framer-motion                            |
| Styling      | TailwindCSS, tailwindcss-animate         |
| Forms        | react-hook-form, zod                     |
| Theme        | next-themes                              |
| Icons        | lucide-react                             |

## Getting started

```bash
# 1. Install dependencies
npm install

# 2. Configure environment
cp .env.example .env.local
# then edit .env.local and paste your Web3Forms access key

# 3. Run dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Production

```bash
npm run build
npm start
```

## Environment variables

| Var                          | Description                                                |
| ---------------------------- | ---------------------------------------------------------- |
| `NEXT_PUBLIC_WEB3FORMS_KEY`  | Access key for the contact form. Get one free at https://web3forms.com |
| `NEXT_PUBLIC_SITE_URL`       | Public URL used in OG tags / canonical (optional)         |

## Customisation

All editable content lives in [`lib/data.ts`](lib/data.ts):

- `personalInfo` — name, title, location, socials, email
- `projects` — replace 6 placeholder projects (set `image`, `github`, `demo`)
- `skills` — categorised skill list with proficiency levels
- `experience` — timeline entries (education, internships, certs, projects)

Replace placeholder assets in `/public`:

- `public/avatar.svg` — your professional photo (any image works; update the `<Image>` `src` in `components/About.tsx` if you change extension)
- `public/resume.pdf` — your resume PDF
- `public/projects/*.svg` — project thumbnails

### Switching the contact form to EmailJS

The form integration is isolated to `components/Contact.tsx` (look for `submitForm`). Swap the `fetch` call to EmailJS' `emailjs.sendForm()` and update `.env.local` accordingly.

## Folder structure

```
app/                 Next.js App Router (layout, page, globals.css)
components/          Section + UI components
  3D/                React Three Fiber scenes (lazy-loaded)
  ui/                Reusable primitives (GlassCard, ProjectCard, etc.)
lib/                 Data and helpers
public/              Static assets (avatar, resume, project thumbnails)
```

## Performance notes

- All 3D scenes are imported via `next/dynamic` with `ssr: false`.
- `<Canvas>` uses `dpr={[1, 1.5]}` and `frameloop="demand"` where suitable.
- Mobile and `prefers-reduced-motion` users get static gradient fallbacks.
- `next/image` is used for all raster images.

## License

MIT — feel free to fork and adapt.
