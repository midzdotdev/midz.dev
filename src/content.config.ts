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
