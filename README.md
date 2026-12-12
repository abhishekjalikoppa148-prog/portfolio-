# Abhishek J. — 3D Developer Portfolio

A production-ready, interactive 3D personal developer portfolio for **Abhishek J.** (3rd-year B.E. Computer Science & Engineering student at Bapuji Institute of Engineering and Technology, Davangere), built with Next.js, React, Tailwind CSS, Three.js / React Three Fiber, GSAP, Framer Motion, and Resend.

## Highlights

- **Luxury Pearl White & Champagne Gold Identity** with warm Light Mode (default) and Obsidian Gold Dark Mode toggle.
- **Cinematic 3D Loading Experience** featuring champagne-gold Three.js particles, orbital rings, and a fast progress transition.
- **Interactive 3D Developer Workspace** built in React Three Fiber (laptop with live waveform/code screen texture, mechanical keyboard, stacked books, ceramic mug, stylus, floating AI neural polyhedron, mouse parallax, OrbitControls, and camera presets).
- **Interactive 3D Portrait & Project Cards** with mouse-driven perspective tilt, technology filtering, and realistic project previews.
- **ATS-Friendly One-Page Resume** rendered directly in the Resume section alongside a crisp downloadable PDF (`public/Abhishek_J_Resume.pdf`).
- **Working Contact Form** backed by Next.js App Router (`/api/contact`) and Resend email delivery.

## Folder Structure

```text
├── public/
│   ├── Abhishek_J_Resume.pdf
│   ├── images/
│   │   ├── hero-profile.svg       # Replace with your real portrait photo
│   │   └── about-profile.svg      # Replace with your real secondary photo
│   └── projects/
│       ├── neuromitra-preview.svg # Replace with real screenshot if desired
│       └── robofiesta-preview.svg # Replace with real screenshot if desired
├── scripts/
│   └── generate-resume.mjs        # Regenerates public/Abhishek_J_Resume.pdf
├── src/
│   ├── app/
│   │   ├── api/contact/route.ts   # Resend contact endpoint
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── robots.ts
│   │   └── sitemap.ts
│   ├── components/
│   │   ├── three/
│   │   │   ├── DeveloperWorkspaceCanvas.tsx
│   │   │   ├── HeroPortrait3D.tsx
│   │   │   └── WebGLGuard.tsx
│   │   ├── sections/
│   │   │   ├── AboutSection.tsx
│   │   │   ├── ContactSection.tsx
│   │   │   ├── EducationSection.tsx
│   │   │   ├── ExperienceSection.tsx
│   │   │   ├── HeroSection.tsx
│   │   │   ├── ProjectsSection.tsx
│   │   │   ├── ResumeSection.tsx
│   │   │   ├── SectionHeader.tsx
│   │   │   ├── SkillsSection.tsx
│   │   │   └── WorkspaceSection.tsx
│   │   ├── CinematicLoader.tsx
│   │   ├── CustomCursor.tsx
│   │   ├── Footer.tsx
│   │   ├── Navbar.tsx
│   │   ├── PortfolioApp.tsx
│   │   ├── ScrollProgress.tsx
│   │   └── ThemeProvider.tsx
│   └── data/
│       └── portfolio.ts           # Central verified portfolio content
├── .env.example
└── package.json
```

## Getting Started

1. **Install dependencies**

```bash
npm install
```

2. **Configure environment variables**

Copy `.env.example` to `.env.local` and set your Resend API key:

```bash
cp .env.example .env.local
```

3. **Run development server**

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

4. **Regenerate the Resume PDF (optional)**

```bash
node scripts/generate-resume.mjs
```

## Replacing Placeholders

- **Profile Photos**: Replace `public/images/hero-profile.svg` and `public/images/about-profile.svg` (or update `heroPortrait` / `aboutPortrait` paths in `src/data/portfolio.ts`).
- **Project Screenshots**: Update `previewImage` paths in `src/data/portfolio.ts` (and add `githubUrl` / `liveDemoUrl` for RoboFiesta when ready).
- **Certifications**: Populate the `CERTIFICATIONS` array in `src/data/portfolio.ts` — the Certifications section will automatically appear once verified items are added.

## Production Build & Vercel Deployment

Verify locally before deploying:

```bash
npm run lint
npm run build
```

Deploy to Vercel (`abhishekportfolio.vercel.app`):

1. Push this repository to GitHub (`abhishekjalikoppa148-prog`).
2. Import the repository in [Vercel](https://vercel.com/new).
3. Add environment variables (`RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `RESEND_FROM_EMAIL`) in **Project Settings → Environment Variables**.
4. Deploy and assign the custom/preferred domain (`abhishekportfolio.vercel.app`).
