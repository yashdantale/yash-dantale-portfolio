# Yash Dantale — Portfolio V9

Cinematic black-gradient portfolio for Yash Dantale, Data Engineer 2.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## V9 highlights

- Cinematic black + lime/yellow/orange/red visual system
- Distinct atmosphere per section
- Responsive desktop/tablet/mobile layouts
- Colored technology identity with resilient logo fallbacks
- Richer About section and engineering focus cards
- AWS logo visibility fix
- Deloitte role corrected to Data Engineer 2
- Animated hero, parallax, glass interactions and project modals

## V10 update

This version adds resume-backed engineering impact, credentials, expanded experience highlights, four public GitHub projects with live links where available, and a cooler midnight-blue / white / electric-lime visual direction.


## V12 update
See `V12_UPGRADE_NOTES.md` for the latest end-to-end case-study, certification, Databricks and responsive polish updates.


## V13 final hardening
- Mobile-first interaction: Lenis is disabled on coarse-pointer devices and reduced-motion users keep native scrolling.
- Added a short first-session data-system boot animation.
- Added inline GitHub and LinkedIn brand SVG marks.
- Project sheets and mobile navigation lock background scrolling and close with Escape.
- Added mobile overflow, safe-area, text-wrapping and touch-target safeguards.
- Footer signature: “Engineering the flow · © 2026 Yash Dantale”.
- Local anchor/ID checks, CSS brace checks and ZIP integrity were verified.
- Full Next.js runtime build could not be completed in this environment because dependency installation timed out.


## V15 — Liquid Glass UI

- Installed the official Liquid Glass source components from the project's shadcn registry.
- Integrated the WebGL2 glass renderer and its built-in CSS fallback rather than relying on a CSS-only glass imitation.
- Used GlassLayer across the navigation, architecture, analytics, experience and project surfaces.
- Used GlassCard for the hero artwork and contact panel.
- Used GlassButton for primary actions and resume links, plus GlassButtonGroup for social links.
- Added GlassBadge for availability, GlassTabs (with its travelling GlassLens) for toolkit categories, and GlassSearch to jump to personal projects.
- Preserved the existing portfolio content, dark/lime visual direction, responsive layout and reduced-motion support.
- Developed on `feature/liquid-glass-v15`; `main` remains unchanged.
