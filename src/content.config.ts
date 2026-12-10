import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const tutorials = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/tutorials' }),
  schema: z.object({
    title: z.string(),
    category: z.string(),
    summary: z.string(),
    updatedAt: z.string(),
    featuredItemKey: z.string(),
  }),
});

export const collections = { tutorials };
