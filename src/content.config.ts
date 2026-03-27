import { glob } from 'astro/loaders';
import { defineCollection, z } from 'astro:content';

const tutorials = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/tutorials' }),
  schema: z.object({
    title: z.string(),
    excerpt: z.string(),
    category: z.enum(['edm', 'cro', 'shopify', 'strategy']),
    series: z.enum(['edm-foundations', 'cro-foundations']).optional(),
    seriesOrder: z.number().int().positive().optional(),
    tags: z.array(z.string()).default([]),
    relatedResources: z.array(z.string()).default([]),
    readTime: z.string(),
    publishedAt: z.date(),
  }),
});

const courses = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/courses' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    price: z.string(),
    status: z.enum(['热门', '新课', '即将上线']),
    lessons: z.string(),
    audience: z.array(z.string()),
    notFor: z.array(z.string()),
    outline: z.array(z.string()),
  }),
});

const resources = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/resources' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    type: z.enum(['sop', 'template', 'checklist', 'toolkit', 'quickref']),
    relatedTutorials: z.array(z.string()).default([]),
    status: z.enum(['preview', 'full']).default('preview'),
    sortOrder: z.number().default(0),
  }),
});

export const collections = {
  tutorials,
  courses,
  resources,
};
