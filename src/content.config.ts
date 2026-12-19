// Defines the projects collection: where the Markdown files live and which
// frontmatter fields each project must have. A file with a missing or wrong
// field fails the build with a message naming the field.

import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  // Skips _template.md
  loader: glob({ pattern: '[!_]*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z
      .object({
        title: z.string(),
        // Shown on the home page card, so kept short.
        summary: z.string().max(160),
        period: z.string(),
        featured: z.boolean().default(false),
        order: z.number().default(100),
        tags: z
          .array(z.enum(['mechanical', 'controls', 'electrical', 'embedded', 'manufacturing', 'software']))
          .min(1),
        // Key points at the top of the project page, for readers who only skim.
        highlights: z.array(z.string()).max(4).default([]),
        role: z.string(),
        team: z.string(),
        tools: z.array(z.string()).default([]),
        // Required, so every project says what I did.
        myPart: z.array(z.string()).min(1),
        othersPart: z.array(z.string()).default([]),
        cover: image().optional(),
        coverAlt: z.string().optional(),
        videos: z.array(z.object({ title: z.string(), url: z.url() })).default([]),
        draft: z.boolean().default(false),
      })
      .refine((entry) => !entry.cover || entry.coverAlt, {
        message: 'coverAlt is required when cover is set',
        path: ['coverAlt'],
      }),
});

export const collections = { projects };
