# Personal Portfolio & Technical Blog

Static personal portfolio and technical write-up site for **Mohamed Aziz El Hamdani** (`rogueninjaa`), built with **Astro** (`output: 'static'`) and plain CSS.

## Stack

- **Framework:** Astro 6 (static output, zero UI frameworks)
- **Styling:** Plain CSS (`src/styles/global.css`) following the Technical Datasheet / Industrial Minimalism palette (`#0E1012` / `#14171A` / `#262B31` / `#FFB000`)
- **Typography:** `JetBrains Mono` (headings, metadata, code) and `IBM Plex Sans` (long-form prose)
- **Content:** Astro Content Collections (`src/content/blog/`) with Markdown and built-in Shiki syntax highlighting
- **Client-side JS:** Minimal inline vanilla JS for mobile navigation, blog category filtering, and code-block copy buttons

## Structure

```text
.
├── astro.config.mjs
├── public/
│   └── favicon.svg
└── src/
    ├── components/
    │   ├── ProjectCard.astro
    │   └── TableOfContents.astro
    ├── content/
    │   └── blog/
    │       └── phishing-email-forensic-investigation.md
    ├── content.config.ts
    ├── data/
    │   └── site.ts
    ├── layouts/
    │   └── BaseLayout.astro
    ├── pages/
    │   ├── index.astro
    │   ├── projects.astro
    │   ├── about.astro
    │   └── blog/
    │       ├── index.astro
    │       └── [slug].astro
    └── styles/
        └── global.css
```

## Routes

- `/` — Compact hero, Selected Projects, Cybersecurity & Lab Activity, and Latest Write-ups
- `/projects` — Detailed project specifications, technical notes, stack tags, and GitHub links
- `/blog` — Filterable index of write-ups (`embedded`, `forensics`, `systems`, `ctf`)
- `/blog/[slug]` — Long-form article pages with Shiki code blocks, copy buttons, and table of contents
- `/about` — Bio, education & credentials, skills matrix, activity, and contact information

## Local Development

Requires Node.js `>=22.12.0`.

```bash
npm install
npm run dev       # Start local dev server
npm run build     # Build static output to dist/
npm run preview   # Preview the production build locally
```

## Adding Content

- **New blog post:** Add a `.md` file to `src/content/blog/` with frontmatter matching `src/content.config.ts`:

  ```yaml
  ---
  title: "Post Title"
  description: "Short summary."
  category: forensics # embedded | forensics | systems | ctf
  tags:
    - example-tag
  repo: https://github.com/rogueninjaa/repo-name # optional
  status: CASE STUDY # optional
  docId: WR-02 # optional
  pubDate: 2026-12-20 # optional
  ---
  ```

- **Profile, projects, skills, and education:** Update `src/data/site.ts`.
- **CV download:** Drop a PDF at `public/cv.pdf` and rebuild. Download links on `/` and `/about` appear automatically when the file exists.

## Deployment

The site builds purely static files to `dist/` and can be deployed directly to **Cloudflare Pages** or **GitHub Pages** (`npm run build`, publish directory `dist`).
