import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/**
 * Blog / Insights content collection.
 * Markdown posts live in src/content/blog/*.md.
 * Phase 2 of the overall project will migrate this to Supabase; until then,
 * this is the SEO content engine. See /news for the public index.
 */
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    /** Date the facts, figures and links were last checked. Shown on the page. */
    reviewedDate: z.coerce.date().optional(),
    /** Direct answer to the title question, shown first. Falls back to description. */
    answer: z.string().optional(),
    author: z.string().default('Femi Dieni'),
    category: z.string().default('Insights'),
    tags: z.array(z.string()).default([]),
    /** Optional related service links shown in the post footer for internal linking */
    relatedServices: z
      .array(z.object({ label: z.string(), href: z.string() }))
      .default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
