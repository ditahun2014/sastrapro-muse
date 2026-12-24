import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    category: z.string(),
    tags: z.array(z.string()).default([]),
    author: z.string(),
    cover: z.string(),
    coverAlt: z.string().default(''),
    featured: z.boolean().default(false),
    comments: z.number().default(0),
  }),
});

export const collections = { blog };
