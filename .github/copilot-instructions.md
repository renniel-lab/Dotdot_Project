## Purpose

This file gives concise, actionable context for AI coding agents working in this repository. It highlights where to look first, the expected architecture, developer workflows, and project-specific conventions. If you find an existing `.github/copilot-instructions.md`, merge conservatively and preserve any site-specific notes.

## Quick discovery (first 60s)
- Look for top-level files: `index.html`, `styles.css`, `script.js`, `package.json`, `README.md`, and any `assets/` or `img/` folders.
- If none exist, this repository is a small static site candidate. Create the standard static layout: `index.html`, `styles.css`, `script.js`, and an `assets/` directory.

## Big-picture architecture
- Expected: single-page static portfolio (HTML + CSS + minimal JS). Key responsibilities:
  - `index.html` — page structure and content (nav, hero, sections).
  - `styles.css` (or `scss/`) — all visual rules; look for CSS variables in `:root`.
  - `script.js` — small interactive behaviors (mobile nav toggle, lightbox, simple animations).
  - `assets/` or root images — hero portrait (e.g. `portrait.jpg`), SVG icons, fonts.
- If `package.json` exists, there may be build tooling (Parcel, Vite, Webpack). Prefer using the repository's scripts (e.g. `npm run dev`, `npm run build`).

## Developer workflows & commands (Windows PowerShell)
- Quick local preview (no Node):
  - `cd "C:\Users\maruh\OneDrive\Desktop\Final"; python -m http.server 5500` — open http://localhost:5500
- With Node (if `package.json` present):
  - `npm install` then `npm run dev` or `npm run start`
  - `npm run build` for production output (check `package.json` for actual script names)
- Useful repo inspection commands (PowerShell):
  - `Get-ChildItem -Recurse -Force -Include index.html,package.json,README.md | Select-Object FullName`

## Conventions & patterns to follow
- Small, focused CSS: expect CSS variables in `:root` (colors/spacing). Edit variables to adjust theme.
- Minimal JS: avoid heavy frameworks — changes should be obvious in `script.js` or inline `<script>` blocks.
- Assets: prefer optimized images in `assets/img/` or `img/` and SVGs for icons. If adding icons, use inline SVG files or a single `icons.svg` sprite.
- Mobile-first responsive rules: look for `@media` queries that change layout at ~900px.

## Integration points & external deps
- Fonts: likely loaded from Google Fonts in the HTML head. If adding fonts, prefer `link` in `index.html` rather than bundling.
- Hosting: repository is suitable for GitHub Pages or Netlify (no server code expected). For GH Pages, output `index.html` at repo root or `gh-pages` branch.
- Forms: contact forms are typically third-party (Formspree, Netlify Forms) — look for `action=` attributes on `<form>` elements.

## Examples of exact tasks you may be asked to perform
- "Reduce `.name` font-size on small screens" — edit `styles.css` media query near `.name`.
- "Replace social letter placeholders with inline SVGs" — update `index.html` social markup and add files in `assets/icons/`.
- "Add aria-label to mobile toggle" — modify `index.html`, element `.nav-toggle` to include `aria-expanded` and keyboard handlers in `script.js`.

## Merge guidance
- If an existing `.github/copilot-instructions.md` exists, preserve any site-specific bullet points. Append new sections under a `## AI additions` heading and keep the short discovery checklist at the top.

## When repository files are missing
- Create a minimal, runnable static-site scaffold: `index.html`, `styles.css`, `script.js`, `assets/portrait.jpg`, and `README.md`. Keep changes small and explain assumptions in the PR description.

## Ask for clarification
- If any behavior or integration is unclear (build script names, expected deploy target, or presence of a CMS), create an explicit `QUESTION:` comment in a PR and list what you assumed.

---
If you'd like, I can now generate a minimal scaffold (index.html, styles.css, script.js, README.md) in this repo so Copilot agents have concrete files to work from — should I create the scaffold now?
