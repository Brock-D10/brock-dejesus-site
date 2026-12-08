import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Blog posts: one Markdown file per post in src/content/posts/
const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    // Used for sorting. If `period` is set, it is shown instead of the exact date.
    date: z.coerce.date(),
    period: z.string().optional(),
    tags: z.array(z.string()).default([]),
    // Drafts are hidden on the live site. Flip to false when a post is ready.
    draft: z.boolean().default(false),
  }),
});

// Projects: one Markdown file per project in src/content/projects/
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    result: z.string().optional(),
    tools: z.array(z.string()).default([]),
    when: z.string(),
    order: z.number().default(99),
    link: z.string().optional(),
  }),
});

export const collections = { posts, projects };
