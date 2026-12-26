import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '**/*.md' }),
  schema: z.object({ title: z.string(), description: z.string(), status: z.string(), stage: z.enum(['practical', 'prototype', 'experimental', 'capability']), technologies: z.array(z.string()), features: z.array(z.string()), relatedSkills: z.array(z.string()) }),
});
const insights = defineCollection({
  loader: glob({ base: './src/content/insights', pattern: '**/*.md' }),
  schema: z.object({ title: z.string(), description: z.string(), category: z.string(), readingMinutes: z.number(), relatedSkills: z.array(z.string()) }),
});
export const collections = { projects, insights };
