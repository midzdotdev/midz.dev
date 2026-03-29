# Engineering Bible — Design Document

**Date**: 2026-03-29
**Status**: Approved

## Vision

A personal, opinionated engineering handbook ("bible") and blog at `midz.dev`. The bible contains distilled, current-recommendation content on software engineering topics. The blog is thinking-out-loud — explorations, opinions, discoveries. Bible pages have collapsible "how this evolved" sections that link to blog posts documenting the journey.

**Audience**: The broader developer community. This is a personal engineering voice — "here's how I think about building software" — establishing expertise and sharing opinionated guidance.

## Technology Stack

| Concern | Choice |
|---|---|
| Framework | Astro with MDX |
| Interactive components | React islands (`client:visible`) |
| Code playground | Sandpack |
| Type explorer | Monaco + twoslash |
| Diagrams | Mermaid + Excalidraw (code-driven) |
| Styling | Tailwind CSS + `@tailwindcss/typography` |
| Hosting | Cloudflare Pages |
| Domain | `midz.dev` |
| CI/CD | Cloudflare Pages (build/deploy/PR previews) + GitHub Actions (cross-posting) |
| Cross-posting | dev.to + Hashnode APIs via GitHub Action |
| Content | MDX in Astro content collections (bible + blog) |
| User accounts | Deferred (Phase 5) |

## Content Architecture

### Bible Collection (`src/content/bible/`)

Organized by topic: `testing/`, `backend/`, `frontend/`, `architecture/`, `tooling/`, `ci-cd/`, `documentation/`

Frontmatter schema:
- `title` — page title
- `description` — SEO/preview description
- `topic` — parent topic slug
- `order` — sort order within topic sidebar
- `lastUpdated` — date of last revision to current recommendation
- `evolution` — array of `{ date, summary, blogSlug }` entries powering the "how this evolved" section

### Blog Collection (`src/content/blog/`)

Chronological posts as MDX files.

Frontmatter schema:
- `title` — post title
- `date` — publish date
- `tags` — array of tag strings
- `description` — SEO/preview description
- `relatedBible` — array of bible page slugs
- `crosspost` — boolean, whether to syndicate to dev.to/Hashnode

### Cross-linking

Bible pages reference blog posts via the `evolution` array. Blog posts reference bible pages via `relatedBible`. Both resolved at build time to generate navigation links.

## Site Structure and Navigation

### Page Types

- **Homepage** (`/`) — brief intro, links to bible topics and latest blog posts
- **Bible topic index** (`/bible/[topic]`) — lists all pages within a topic
- **Bible page** (`/bible/[topic]/[slug]`) — living document with current recommendation + collapsible evolution section
- **Blog index** (`/blog`) — reverse-chronological feed, filterable by tag
- **Blog post** (`/blog/[slug]`) — individual post with related bible pages

### Navigation

- Top nav: Home | Bible | Blog
- Bible has a sidebar organized by topic (Testing, Backend, Frontend, Architecture, Tooling, CI/CD, Documentation)
- Blog has tag-based filtering
- Cross-links rendered automatically from frontmatter

## Interactive Components (React Islands)

All use `client:visible` hydration — JS only loads when the component scrolls into view.

### `<CodePlayground />`
Sandpack-based runnable/editable code examples. Supports multiple file tabs, live preview, console output. Templates for React, vanilla TS, Node.

Usage: `<CodePlayground template="react" files={{...}} />`

### `<TypeExplorer />`
TypeScript type playground using Monaco + twoslash. Shows type resolution on hover, readers can modify types and see results.

Usage: `<TypeExplorer code="type Foo = ..." />`

### `<Diagram />`
Code-driven diagrams. Supports Mermaid and Excalidraw.

Usage:
- `<Diagram type="mermaid" code="graph TD; A-->B" />`
- `<Diagram type="excalidraw" src="./my-diagram.excalidraw" />`

### `<EvolutionTimeline />`
Collapsible "how this evolved" section on bible pages. Renders the `evolution` frontmatter array as a timeline with summaries and links to blog posts.

## Design Direction

Minimal and typographic. Content-first, clean reading experience. Lots of whitespace. Tailwind CSS with `@tailwindcss/typography` for prose styling.

## Blog and Cross-Posting Pipeline

### Authoring
Posts in `src/content/blog/` as MDX. Set `crosspost: true` to opt into syndication.

### Automated Cross-Posting (GitHub Action)
- Triggered on push to `main` when files in `src/content/blog/` change
- Detects new/updated posts with `crosspost: true`
- Publishes via dev.to and Hashnode APIs (evaluate `cross-post-blog` npm package; fall back to direct API calls)
- Sets canonical URL to `midz.dev/blog/[slug]`
- Medium is manual (API defunct) — use Medium's "Import a story" feature

### RSS
Built-in Astro RSS integration at `/rss.xml`.

## Build and Deployment

### Cloudflare Pages
- **Production**: auto-deploys on push to `main` at `midz.dev`
- **PR previews**: auto-deploys on pull request at `<hash>.midz-dev.pages.dev`

### GitHub Actions
- Cross-posting pipeline (separate from build/deploy)

### Local Development
- `npm run dev` — Astro dev server with hot reload
- `npm run build` — production build
- `npm run preview` — preview production build locally

## Project Structure

```
bible/
├── src/
│   ├── content/
│   │   ├── bible/
│   │   │   ├── testing/
│   │   │   ├── backend/
│   │   │   ├── frontend/
│   │   │   ├── architecture/
│   │   │   ├── tooling/
│   │   │   ├── ci-cd/
│   │   │   └── documentation/
│   │   └── blog/
│   ├── components/
│   │   ├── CodePlayground.tsx
│   │   ├── TypeExplorer.tsx
│   │   ├── Diagram.tsx
│   │   ├── EvolutionTimeline.tsx
│   │   ├── Navigation.tsx
│   │   └── BlogPostCard.tsx
│   ├── layouts/
│   │   ├── BaseLayout.astro
│   │   ├── BibleLayout.astro
│   │   └── BlogLayout.astro
│   ├── pages/
│   │   ├── index.astro
│   │   ├── bible/
│   │   │   ├── index.astro
│   │   │   └── [topic]/
│   │   │       ├── index.astro
│   │   │       └── [...slug].astro
│   │   ├── blog/
│   │   │   ├── index.astro
│   │   │   └── [...slug].astro
│   │   └── rss.xml.ts
│   └── styles/
│       └── global.css
├── public/
├── astro.config.mjs
├── tailwind.config.mjs
├── package.json
├── tsconfig.json
└── docs/
    └── plans/
```

## Phased Delivery

### Phase 1: Core Site Scaffold
Astro + MDX + content collections, layouts, navigation, Tailwind styling, Cloudflare Pages deployment. Basic bible and blog pages rendering.

### Phase 2: Interactive Components
Sandpack CodePlayground, TypeScript TypeExplorer, Mermaid/Excalidraw Diagram component as React islands.

### Phase 3: Blog + Cross-Posting
Blog collection, RSS feed, GitHub Action for automated cross-posting to dev.to and Hashnode with canonical URLs.

### Phase 4: Content Authoring
Write initial bible pages across topics, EvolutionTimeline component, establish content patterns.

### Phase 5: User Account System (Deferred)
GitHub OAuth, serverless backend (Cloudflare Workers or similar), favourites, comments, highlights.

## Deferred Decisions

- **User accounts backend**: GitHub OAuth + Supabase/Firebase vs Cloudflare Workers + D1. Decide during Phase 5.
- **Search**: Consider adding full-text search (Pagefind or Algolia) once content volume warrants it.
- **Analytics**: Consider privacy-friendly analytics (Plausible, Fathom) for understanding readership.
