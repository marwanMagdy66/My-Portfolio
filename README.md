# Marwan Magdy, portfolio

React 19, TypeScript, Vite and Three.js (intro only). Styling is plain CSS Modules.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check, then build to dist/
```

## Structure

```
src/
  data/        All the content. Edit these files to change text, projects or jobs.
  sections/    One folder per page section (Intro, Hero, About, Skills, Work, Experience, Contact)
  components/
    layout/    Navbar, logo, mascot, theme switch
    ui/        Shared pieces: Button, FitName, Topo background
  hooks/       Theme, scroll progress, active section, media queries
  lib/         Small helpers: contact email, job timeline
  styles/      Design tokens and global styles
  assets/      Portrait and background images
scripts/       Generator for the contour-map background
public/        Favicon. Put your CV here as Marwan-Magdy-CV.pdf (not stored in git)
```
