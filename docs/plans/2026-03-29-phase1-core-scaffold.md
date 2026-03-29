# Phase 1: Core Site Scaffold — Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Scaffold a working Astro site with MDX content collections for bible and blog, Tailwind styling, layouts, navigation, and sample content — deployable to Cloudflare Pages.

**Architecture:** Astro with content collections for two content types (bible and blog). Pages are statically generated at build time. Tailwind CSS with the typography plugin handles styling. Content is authored in MDX.

**Tech Stack:** Astro 5, MDX, Tailwind CSS 4, TypeScript, Cloudflare Pages

---

### Task 1: Initialize Astro Project

**Files:**
- Create: `package.json`
- Create: `astro.config.mjs`
- Create: `tsconfig.json`
- Create: `src/pages/index.astro` (placeholder)

**Step 1: Create the Astro project**

Run:
```bash
cd /Users/james/code/bible
npm create astro@latest . -- --template minimal --typescript strict --install --no-git
```

Expected: Astro project scaffolded with minimal template, TypeScript strict, dependencies installed.

**Step 2: Add MDX integration**

Run:
```bash
npm install @astrojs/mdx
```

**Step 3: Configure Astro with MDX**

Update `astro.config.mjs`:
```js
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

export default defineConfig({
  integrations: [mdx()],
  site: 'https://midz.dev',
});
```

**Step 4: Verify the dev server starts**

Run:
```bash
npm run dev
```

Expected: Dev server starts at `localhost:4321`, no errors.

**Step 5: Initialize git and commit**

Run:
```bash
git init
```

Create `.gitignore`:
```
node_modules/
dist/
.astro/
.wrangler/
nimbalyst-local/
```

```bash
git add -A
git commit -m "feat: initialize astro project with mdx"
```

---

### Task 2: Set Up Tailwind CSS

**Files:**
- Create: `src/styles/global.css`
- Modify: `astro.config.mjs`
- Modify: `package.json`

**Step 1: Install Tailwind and the Astro integration**

Run:
```bash
npm install @astrojs/tailwind tailwindcss @tailwindcss/typography
```

**Step 2: Add Tailwind integration to Astro config**

Update `astro.config.mjs`:
```js
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import tailwindcss from '@astrojs/tailwind';

export default defineConfig({
  integrations: [mdx(), tailwindcss()],
  site: 'https://midz.dev',
});
```

**Step 3: Create global CSS with Tailwind directives**

Create `src/styles/global.css`:
```css
@import "tailwindcss";
@plugin "@tailwindcss/typography";
```

**Step 4: Verify build succeeds**

Run:
```bash
npm run build
```

Expected: Build succeeds, no errors.

**Step 5: Commit**

```bash
git add -A
git commit -m "feat: add tailwind css with typography plugin"
```

---

### Task 3: Define Content Collection Schemas

**Files:**
- Create: `src/content.config.ts`

**Step 1: Create content config with bible and blog schemas**

Create `src/content.config.ts`:
```ts
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const bible = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/bible' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    topic: z.string(),
    order: z.number(),
    lastUpdated: z.coerce.date(),
    evolution: z.array(z.object({
      date: z.coerce.date(),
      summary: z.string(),
      blogSlug: z.string().optional(),
    })).default([]),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()),
    description: z.string(),
    relatedBible: z.array(z.string()).default([]),
    crosspost: z.boolean().default(false),
  }),
});

export const collections = { bible, blog };
```

**Step 2: Create content directories**

Run:
```bash
mkdir -p src/content/bible/{testing,backend,frontend,architecture,tooling,ci-cd,documentation}
mkdir -p src/content/blog
```

**Step 3: Create a sample bible page to validate the schema**

Create `src/content/bible/testing/unit-testing-strategy.mdx`:
```mdx
---
title: Unit Testing Strategy
description: How I approach unit testing — what to test, what not to test, and how to write tests that actually help.
topic: testing
order: 1
lastUpdated: 2026-03-29
evolution:
  - date: 2024-01-15
    summary: Started with heavy mocking, testing implementation details
  - date: 2025-06-01
    summary: Shifted to testing behaviour over implementation
    blogSlug: why-i-stopped-mocking-everything
---

# Unit Testing Strategy

This is a sample bible page. Replace with real content.
```

**Step 4: Create a sample blog post to validate the schema**

Create `src/content/blog/why-i-stopped-mocking-everything.mdx`:
```mdx
---
title: Why I Stopped Mocking Everything
date: 2025-06-01
tags: [testing, unit-testing, mocking]
description: How moving away from heavy mocking changed how I think about test design.
relatedBible: [testing/unit-testing-strategy]
crosspost: true
---

# Why I Stopped Mocking Everything

This is a sample blog post. Replace with real content.
```

**Step 5: Verify build succeeds with content collections**

Run:
```bash
npm run build
```

Expected: Build succeeds, content collections are discovered with no schema errors.

**Step 6: Commit**

```bash
git add -A
git commit -m "feat: define bible and blog content collection schemas with sample content"
```

---

### Task 4: Create Base Layout

**Files:**
- Create: `src/layouts/BaseLayout.astro`

**Step 1: Create the base layout**

Create `src/layouts/BaseLayout.astro`:
```astro
---
interface Props {
  title: string;
  description?: string;
}

const { title, description = 'Engineering bible and blog by midz' } = Astro.props;
---

<!doctype html>
<html lang="en" class="antialiased">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="description" content={description} />
    <title>{title} — midz.dev</title>
    <link rel="sitemap" href="/sitemap-index.xml" />
  </head>
  <body class="min-h-screen bg-white text-gray-900">
    <nav class="border-b border-gray-200">
      <div class="mx-auto max-w-3xl px-6 py-4 flex items-center gap-8">
        <a href="/" class="font-semibold text-lg">midz.dev</a>
        <div class="flex gap-6 text-sm text-gray-600">
          <a href="/bible" class="hover:text-gray-900">Bible</a>
          <a href="/blog" class="hover:text-gray-900">Blog</a>
        </div>
      </div>
    </nav>
    <main class="mx-auto max-w-3xl px-6 py-12">
      <slot />
    </main>
    <footer class="border-t border-gray-200 mt-24">
      <div class="mx-auto max-w-3xl px-6 py-8 text-sm text-gray-500">
        &copy; {new Date().getFullYear()} midz.dev
      </div>
    </footer>
  </body>
</html>

<style>
  @import '../styles/global.css';
</style>
```

**Step 2: Verify build succeeds**

Run:
```bash
npm run build
```

Expected: Build succeeds.

**Step 3: Commit**

```bash
git add -A
git commit -m "feat: add base layout with nav and footer"
```

---

### Task 5: Create Homepage

**Files:**
- Modify: `src/pages/index.astro`

**Step 1: Build the homepage**

Replace `src/pages/index.astro`:
```astro
---
import BaseLayout from '../layouts/BaseLayout.astro';
import { getCollection } from 'astro:content';

const recentPosts = (await getCollection('blog'))
  .sort((a, b) => b.data.date.getTime() - a.data.date.getTime())
  .slice(0, 5);

const topics = [
  { slug: 'testing', label: 'Testing' },
  { slug: 'backend', label: 'Backend' },
  { slug: 'frontend', label: 'Frontend' },
  { slug: 'architecture', label: 'Architecture' },
  { slug: 'tooling', label: 'Tooling' },
  { slug: 'ci-cd', label: 'CI/CD' },
  { slug: 'documentation', label: 'Documentation' },
];
---

<BaseLayout title="Home">
  <section class="mb-16">
    <h1 class="text-3xl font-bold mb-4">The Engineering Bible</h1>
    <p class="text-lg text-gray-600 leading-relaxed max-w-xl">
      How I think about building software. Opinionated, evolving, and always open to being wrong.
    </p>
  </section>

  <section class="mb-16">
    <h2 class="text-xl font-semibold mb-6">Bible</h2>
    <div class="grid grid-cols-2 gap-3">
      {topics.map(topic => (
        <a
          href={`/bible/${topic.slug}`}
          class="block p-4 border border-gray-200 rounded-lg hover:border-gray-400 transition-colors"
        >
          <span class="text-sm font-medium">{topic.label}</span>
        </a>
      ))}
    </div>
  </section>

  <section>
    <h2 class="text-xl font-semibold mb-6">Latest Posts</h2>
    {recentPosts.length > 0 ? (
      <ul class="space-y-4">
        {recentPosts.map(post => (
          <li>
            <a href={`/blog/${post.id}`} class="group block">
              <span class="text-sm text-gray-500">{post.data.date.toISOString().slice(0, 10)}</span>
              <h3 class="font-medium group-hover:text-blue-600">{post.data.title}</h3>
              <p class="text-sm text-gray-600">{post.data.description}</p>
            </a>
          </li>
        ))}
      </ul>
    ) : (
      <p class="text-gray-500 text-sm">No posts yet.</p>
    )}
  </section>
</BaseLayout>
```

**Step 2: Verify the page renders**

Run:
```bash
npm run dev
```

Open `http://localhost:4321` — should see homepage with bible topics and latest posts.

**Step 3: Commit**

```bash
git add -A
git commit -m "feat: add homepage with bible topics and recent posts"
```

---

### Task 6: Create Bible Layout and Pages

**Files:**
- Create: `src/layouts/BibleLayout.astro`
- Create: `src/pages/bible/index.astro`
- Create: `src/pages/bible/[topic]/index.astro`
- Create: `src/pages/bible/[topic]/[...slug].astro`

**Step 1: Create the bible layout with sidebar**

Create `src/layouts/BibleLayout.astro`:
```astro
---
import BaseLayout from './BaseLayout.astro';
import { getCollection } from 'astro:content';

interface Props {
  title: string;
  description?: string;
  currentTopic?: string;
}

const { title, description, currentTopic } = Astro.props;

const allBible = await getCollection('bible');

const topics = [
  { slug: 'testing', label: 'Testing' },
  { slug: 'backend', label: 'Backend' },
  { slug: 'frontend', label: 'Frontend' },
  { slug: 'architecture', label: 'Architecture' },
  { slug: 'tooling', label: 'Tooling' },
  { slug: 'ci-cd', label: 'CI/CD' },
  { slug: 'documentation', label: 'Documentation' },
];

const pagesByTopic = topics.map(topic => ({
  ...topic,
  pages: allBible
    .filter(p => p.data.topic === topic.slug)
    .sort((a, b) => a.data.order - b.data.order),
}));
---

<BaseLayout title={title} description={description}>
  <div class="flex gap-12">
    <aside class="hidden md:block w-56 shrink-0">
      <nav class="sticky top-8 space-y-6">
        {pagesByTopic.map(topic => (
          <div>
            <h3 class:list={[
              "text-xs font-semibold uppercase tracking-wider mb-2",
              currentTopic === topic.slug ? "text-gray-900" : "text-gray-400"
            ]}>
              <a href={`/bible/${topic.slug}`}>{topic.label}</a>
            </h3>
            {topic.pages.length > 0 && (
              <ul class="space-y-1">
                {topic.pages.map(page => (
                  <li>
                    <a
                      href={`/bible/${page.id}`}
                      class="text-sm text-gray-600 hover:text-gray-900"
                    >
                      {page.data.title}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </nav>
    </aside>
    <div class="min-w-0 flex-1">
      <slot />
    </div>
  </div>
</BaseLayout>
```

**Step 2: Create bible index page**

Create `src/pages/bible/index.astro`:
```astro
---
import BibleLayout from '../../layouts/BibleLayout.astro';
---

<BibleLayout title="Bible">
  <h1 class="text-3xl font-bold mb-4">The Bible</h1>
  <p class="text-gray-600 leading-relaxed">
    My current thinking on how to build software well. Pick a topic from the sidebar, or browse below.
  </p>
</BibleLayout>
```

**Step 3: Create bible topic index page**

Create `src/pages/bible/[topic]/index.astro`:
```astro
---
import BibleLayout from '../../../layouts/BibleLayout.astro';
import { getCollection } from 'astro:content';

const topicLabels: Record<string, string> = {
  testing: 'Testing',
  backend: 'Backend',
  frontend: 'Frontend',
  architecture: 'Architecture',
  tooling: 'Tooling',
  'ci-cd': 'CI/CD',
  documentation: 'Documentation',
};

export function getStaticPaths() {
  return Object.keys(topicLabels).map(topic => ({ params: { topic } }));
}

const { topic } = Astro.params;
const label = topicLabels[topic!] ?? topic;

const pages = (await getCollection('bible'))
  .filter(p => p.data.topic === topic)
  .sort((a, b) => a.data.order - b.data.order);
---

<BibleLayout title={label} currentTopic={topic}>
  <h1 class="text-3xl font-bold mb-6">{label}</h1>
  {pages.length > 0 ? (
    <ul class="space-y-4">
      {pages.map(page => (
        <li>
          <a href={`/bible/${page.id}`} class="group block">
            <h3 class="font-medium group-hover:text-blue-600">{page.data.title}</h3>
            <p class="text-sm text-gray-600">{page.data.description}</p>
          </a>
        </li>
      ))}
    </ul>
  ) : (
    <p class="text-gray-500 text-sm">No pages in this topic yet.</p>
  )}
</BibleLayout>
```

**Step 4: Create bible page template**

Create `src/pages/bible/[topic]/[...slug].astro`:
```astro
---
import BibleLayout from '../../../layouts/BibleLayout.astro';
import { getCollection, render } from 'astro:content';

export async function getStaticPaths() {
  const bible = await getCollection('bible');
  return bible.map(entry => ({
    params: { topic: entry.data.topic, slug: entry.id.replace(`${entry.data.topic}/`, '') },
    props: { entry },
  }));
}

const { entry } = Astro.props;
const { Content } = await render(entry);
---

<BibleLayout title={entry.data.title} description={entry.data.description} currentTopic={entry.data.topic}>
  <article class="prose prose-gray max-w-none">
    <h1>{entry.data.title}</h1>
    <p class="text-sm text-gray-500">Last updated: {entry.data.lastUpdated.toISOString().slice(0, 10)}</p>
    <Content />
  </article>

  {entry.data.evolution.length > 0 && (
    <details class="mt-12 border-t border-gray-200 pt-6">
      <summary class="text-sm font-medium text-gray-600 cursor-pointer hover:text-gray-900">
        How this evolved
      </summary>
      <ul class="mt-4 space-y-3">
        {entry.data.evolution.map(e => (
          <li class="flex gap-4 text-sm">
            <span class="text-gray-400 shrink-0">{e.date.toISOString().slice(0, 10)}</span>
            <span class="text-gray-600">
              {e.summary}
              {e.blogSlug && (
                <a href={`/blog/${e.blogSlug}`} class="ml-1 text-blue-600 hover:underline">
                  Read more &rarr;
                </a>
              )}
            </span>
          </li>
        ))}
      </ul>
    </details>
  )}
</BibleLayout>
```

**Step 5: Verify all bible pages render**

Run:
```bash
npm run build
```

Expected: Build succeeds, pages generated for `/bible`, `/bible/testing`, `/bible/testing/unit-testing-strategy`, etc.

**Step 6: Commit**

```bash
git add -A
git commit -m "feat: add bible layout, topic index, and page templates"
```

---

### Task 7: Create Blog Layout and Pages

**Files:**
- Create: `src/layouts/BlogLayout.astro`
- Create: `src/pages/blog/index.astro`
- Create: `src/pages/blog/[...slug].astro`

**Step 1: Create the blog layout**

Create `src/layouts/BlogLayout.astro`:
```astro
---
import BaseLayout from './BaseLayout.astro';

interface Props {
  title: string;
  description?: string;
}

const { title, description } = Astro.props;
---

<BaseLayout title={title} description={description}>
  <slot />
</BaseLayout>
```

**Step 2: Create blog index page**

Create `src/pages/blog/index.astro`:
```astro
---
import BlogLayout from '../../layouts/BlogLayout.astro';
import { getCollection } from 'astro:content';

const posts = (await getCollection('blog'))
  .sort((a, b) => b.data.date.getTime() - a.data.date.getTime());

const allTags = [...new Set(posts.flatMap(p => p.data.tags))].sort();
---

<BlogLayout title="Blog">
  <h1 class="text-3xl font-bold mb-4">Blog</h1>
  <p class="text-gray-600 mb-8">Thinking out loud about software engineering.</p>

  <div class="flex flex-wrap gap-2 mb-8">
    {allTags.map(tag => (
      <span class="text-xs px-2 py-1 bg-gray-100 rounded text-gray-600">{tag}</span>
    ))}
  </div>

  <ul class="space-y-6">
    {posts.map(post => (
      <li>
        <a href={`/blog/${post.id}`} class="group block">
          <span class="text-sm text-gray-500">{post.data.date.toISOString().slice(0, 10)}</span>
          <h2 class="text-lg font-medium group-hover:text-blue-600">{post.data.title}</h2>
          <p class="text-sm text-gray-600 mt-1">{post.data.description}</p>
          <div class="flex gap-2 mt-2">
            {post.data.tags.map(tag => (
              <span class="text-xs text-gray-500">#{tag}</span>
            ))}
          </div>
        </a>
      </li>
    ))}
  </ul>
</BlogLayout>
```

**Step 3: Create blog post template**

Create `src/pages/blog/[...slug].astro`:
```astro
---
import BlogLayout from '../../layouts/BlogLayout.astro';
import { getCollection, render } from 'astro:content';

export async function getStaticPaths() {
  const blog = await getCollection('blog');
  return blog.map(entry => ({
    params: { slug: entry.id },
    props: { entry },
  }));
}

const { entry } = Astro.props;
const { Content } = await render(entry);

const allBible = await getCollection('bible');
const relatedPages = allBible.filter(p =>
  entry.data.relatedBible.some(ref => p.id === ref)
);
---

<BlogLayout title={entry.data.title} description={entry.data.description}>
  <article class="prose prose-gray max-w-none">
    <header class="not-prose mb-8">
      <time class="text-sm text-gray-500">{entry.data.date.toISOString().slice(0, 10)}</time>
      <h1 class="text-3xl font-bold mt-2">{entry.data.title}</h1>
      <div class="flex gap-2 mt-3">
        {entry.data.tags.map(tag => (
          <span class="text-xs px-2 py-1 bg-gray-100 rounded text-gray-600">#{tag}</span>
        ))}
      </div>
    </header>
    <Content />
  </article>

  {relatedPages.length > 0 && (
    <aside class="mt-12 border-t border-gray-200 pt-6">
      <h2 class="text-sm font-medium text-gray-600 mb-3">Related Bible Pages</h2>
      <ul class="space-y-2">
        {relatedPages.map(page => (
          <li>
            <a href={`/bible/${page.id}`} class="text-sm text-blue-600 hover:underline">
              {page.data.title}
            </a>
          </li>
        ))}
      </ul>
    </aside>
  )}
</BlogLayout>
```

**Step 4: Verify all blog pages render**

Run:
```bash
npm run build
```

Expected: Build succeeds, pages generated for `/blog` and `/blog/why-i-stopped-mocking-everything`.

**Step 5: Commit**

```bash
git add -A
git commit -m "feat: add blog layout, index with tag display, and post template"
```

---

### Task 8: Add RSS Feed

**Files:**
- Create: `src/pages/rss.xml.ts`

**Step 1: Install Astro RSS integration**

Run:
```bash
npm install @astrojs/rss
```

**Step 2: Create RSS feed endpoint**

Create `src/pages/rss.xml.ts`:
```ts
import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';

export async function GET(context: APIContext) {
  const posts = (await getCollection('blog'))
    .sort((a, b) => b.data.date.getTime() - a.data.date.getTime());

  return rss({
    title: 'midz.dev',
    description: 'Engineering bible and blog by midz',
    site: context.site!,
    items: posts.map(post => ({
      title: post.data.title,
      pubDate: post.data.date,
      description: post.data.description,
      link: `/blog/${post.id}`,
    })),
  });
}
```

**Step 3: Verify RSS builds**

Run:
```bash
npm run build && cat dist/rss.xml
```

Expected: Valid RSS XML with the sample blog post entry.

**Step 4: Commit**

```bash
git add -A
git commit -m "feat: add rss feed"
```

---

### Task 9: Configure for Cloudflare Pages

**Files:**
- Modify: `astro.config.mjs`
- Create: `wrangler.toml` (optional, for local preview)

**Step 1: Install Cloudflare adapter**

Run:
```bash
npm install @astrojs/cloudflare
```

**Step 2: Update Astro config for static output on Cloudflare**

Update `astro.config.mjs`:
```js
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import tailwindcss from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  integrations: [mdx(), tailwindcss(), sitemap()],
  site: 'https://midz.dev',
  output: 'static',
});
```

Note: We use `output: 'static'` (no Cloudflare adapter needed) since the site is fully static. The adapter is only needed for SSR. Cloudflare Pages handles static deploys natively.

**Step 3: Install sitemap integration**

Run:
```bash
npm install @astrojs/sitemap
```

**Step 4: Verify full build succeeds**

Run:
```bash
npm run build
```

Expected: Build succeeds, `dist/` directory contains all static files including `sitemap-index.xml`.

**Step 5: Commit**

```bash
git add -A
git commit -m "feat: configure static output with sitemap for cloudflare pages"
```

---

### Task 10: Final Verification and GitHub Setup

**Step 1: Run a full build and verify output**

Run:
```bash
rm -rf dist && npm run build
```

Verify key pages exist:
```bash
ls dist/index.html dist/bible/index.html dist/blog/index.html dist/rss.xml dist/sitemap-index.xml
```

**Step 2: Preview locally**

Run:
```bash
npm run preview
```

Open `http://localhost:4321` and verify:
- Homepage shows bible topics and latest posts
- Bible sidebar navigation works
- Bible page renders with evolution section
- Blog index shows posts with tags
- Blog post renders with related bible pages

**Step 3: Create GitHub repository**

Run:
```bash
gh repo create bible --public --source=. --push
```

**Step 4: Connect to Cloudflare Pages**

Manual step (documented here for reference):
1. Go to Cloudflare Dashboard > Pages
2. Create a project, connect to the `bible` GitHub repo
3. Build command: `npm run build`
4. Build output directory: `dist`
5. Add custom domain: `midz.dev`

**Step 5: Final commit**

```bash
git add -A
git commit -m "feat: phase 1 complete — core site scaffold"
```
