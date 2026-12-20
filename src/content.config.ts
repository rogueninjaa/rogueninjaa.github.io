import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.enum(['embedded', 'forensics', 'systems', 'ctf']),
    tags: z.array(z.string()).default([]),
    repo: z.string().url().optional(),
    status: z.string().default('CASE STUDY'),
    docId: z.string().optional(),
    pubDate: z.coerce.date().optional(),
  }),
});

export const collections = { blog };
