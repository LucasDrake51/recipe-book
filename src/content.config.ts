import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const recipes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/recipes' }),
  schema: z.object({
    title: z.string(),
    category: z.enum(['Dinner', 'Drinks', 'Sides', 'Baking']),
    prepTime: z.string(),
    cookTime: z.string(),
    servings: z.number(),
    tags: z.array(z.string()).default([]),
    equipment: z.array(z.string()).optional(),
    pairing: z.string().optional(),
  }),
});

export const collections = { recipes };