# Project Rules: Personal Portfolio & Technical Blog

## Stack & Architecture
- Framework: **Astro** (latest), static output only (`output: 'static'`).
- Styling: Plain CSS (or Tailwind CSS v4 if minimal). Zero heavy UI component libraries, zero React/Vue/Svelte unless strictly needed.
- Blog & Case Studies: Use Astro Content Collections (`src/content/blog/`) with Markdown (`.md`) files and built-in Shiki syntax highlighting.
- Keep client-side JavaScript near zero (only small vanilla JS for a code-block copy button or mobile menu toggle if needed).
- Host-ready for static deployment (GitHub Pages or Cloudflare Pages).

## Visual Direction: "Technical Datasheet / Industrial Minimalism"
- Aesthetic: Inspired by hardware reference manuals, oscilloscope interfaces, and clean Linux terminals. Rugged, utilitarian, and scannable—never glossy or generic SaaS.
- **No** clichés: No Matrix rain, no glowing neon green text, no glassmorphism, no gradient blobs, no drop shadows, no bouncy animations.
- **Palette:**
  - Background: `#0E1012` (matte charcoal)
  - Surface / Cards: `#14171A`
  - Borders / Grid lines: `1px solid #262B31`
  - Primary text: `#E6E8EB`
  - Muted text: `#9BA3AD`
  - Single accent color: `#B794FF` (purple) for active states, links, and status indicators.
- **Geometry:** Sharp corners (`0px` to `2px` border-radius max). Use visible `1px` borders, subtle grid/table dividers, and monospace metadata tags.
- **Typography:**
  - Headings, nav, dates, tags, and code: `JetBrains Mono` or `IBM Plex Mono`
  - Long-form blog body text: `IBM Plex Sans` or `Inter` (high readability, 65–72ch max line width).

## Site Structure
- `/` — Compact hero (name, positioning, quick links), Selected Projects (styled like hardware spec cards), Cybersecurity & Lab Activity, and Latest Write-ups.
- `/projects` — Detailed project list with stack tags, architecture/hardware notes, and repo/demo links.
- `/blog` — Filterable list of write-ups (categories: `embedded`, `forensics`, `systems`, `ctf`) and `/blog/[slug]` article pages with clean code blocks and table of contents.
- `/about` — Background, education, skills matrix (grouped by Programming, Hardware, Systems), and contact info.

## Guardrails
- Do not invent projects, fake dates, placeholder testimonials, or lore. Use only the facts in `content.md`.
- Keep HTML semantic, accessible, and fast (target 100 Lighthouse performance).
- Before making major architectural changes, state the plan briefly and keep file structure flat and easy to maintain.
- Avoid unnecessary secondary labels and descriptions. Let the layout do the explaining.
- Never invent testimonials, logos, user counts, or stats.
- After making changes (and verifying the build passes), commit the changes to git locally.
- Before every GitHub push, always start or refresh a local preview of the latest changes and share the URL so the user can audit it. Wait for the user to request the push after receiving the preview.
