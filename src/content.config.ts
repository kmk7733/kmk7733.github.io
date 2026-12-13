import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Each post lives in its own folder: src/content/posts/<slug>/index.md
// Images (cover, figures) sit next to index.md and are referenced as ./file.jpg
const posts = defineCollection({
  loader: glob({
    pattern: '**/index.md',
    base: './src/content/posts',
    generateId: ({ entry }) => entry.replace(/\/index\.md$/, ''),
  }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string().optional(),
      date: z.coerce.date().optional(),
      tags: z.array(z.string()).default([]),
      lang: z.enum(['ko', 'en']).default('ko'),
      series: z.string().optional(),
      episode: z.number().int().optional(),
      cover: image().optional(),
      coverAlt: z.string().default(''),
      originalUrl: z.string().optional(),
      draft: z.boolean().default(false),
    }),
});

// Optional English version of a post: src/content/posts/<slug>/index.en.md
// Keep the same paragraph breaks as the Korean index.md so the two columns line up.
const translations = defineCollection({
  loader: glob({
    pattern: '**/index.en.md',
    base: './src/content/posts',
    generateId: ({ entry }) => entry.replace(/\/index\.en\.md$/, ''),
  }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
  }),
});

export const collections = { posts, translations };
