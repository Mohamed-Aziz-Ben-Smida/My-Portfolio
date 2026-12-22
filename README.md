# Mohamed Aziz Ben Smida — Engineering Portfolio

Interactive bilingual (`EN` / `FR`) software engineering portfolio showcasing Full-Stack, DevOps/GitOps, and Applied AI case studies.

## Stack
- React 19 + TypeScript + Vite
- Tailwind CSS v4 + Framer Motion + Lenis
- Three.js interactive portrait stage
- Self-hosted FontAwesome Free & Devicon SVG logos

## Local Development
```bash
npm install
npm run dev
```

## Production Build & GitHub Pages
Automated deployment is configured via `.github/workflows/deploy.yml`:
1. Open repository **Settings → Pages**.
2. Under **Build and deployment → Source**, select **GitHub Actions**.
3. Push to `main` to build with `GITHUB_PAGES=true` and publish to `https://mouhamedazizbensmida.github.io/My-Portfolio/`.
