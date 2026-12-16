import { defineCollection } from 'astro:content'
import { glob } from 'astro/loaders'
import { z } from 'astro/zod'
const base = z.object({ title: z.string(), description: z.string() })
export const collections = {
  work: defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/work' }),
    schema: base.extend({
      order: z.number(),
      tools: z.array(z.string()),
      topic: z.string(),
      visual: z
        .enum(['performance', 'stack', 'design', 'retrieval', 'experiment', 'sales'])
        .optional(),
    }),
  }),
  writing: defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/writing' }),
    schema: base.extend({ date: z.coerce.date(), topic: z.string() }),
  }),
}
