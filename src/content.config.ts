import { glob } from 'astro/loaders';
import { defineCollection, z } from 'astro:content';

const tutorials = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/tutorials' }),
  schema: z.object({
    title: z.string(),
    excerpt: z.string(),
    category: z.enum([
      'ads',
      'feed-gmc',
      'measurement',
      'cro',
      'edm',
      'ai-workflow',
      'seo-geo',
      'operations',
      'shopify',
      'strategy',
    ]),
    contentType: z.enum(['guide', 'diagnostic', 'case', 'playbook']).default('guide'),
    level: z.enum(['operator', 'diagnostic', 'advanced']).default('operator'),
    pillar: z.string().default('遗留内容'),
    series: z.enum(['edm-foundations', 'cro-foundations']).optional(),
    seriesOrder: z.number().int().positive().optional(),
    tags: z.array(z.string()).default([]),
    relatedArticles: z.array(z.string()).default([]),
    relatedResources: z.array(z.string()).default([]),
    readTime: z.string(),
    publishedAt: z.date(),
    updatedAt: z.date().optional(),
    evidenceType: z
      .enum(['operating-framework', 'composite-case', 'verification-playbook'])
      .default('operating-framework'),
    freshness: z.enum(['principle', 'verify-before-use']).default('principle'),
    privacyReviewed: z.boolean().default(false),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

const courses = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/courses' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    price: z.string(),
    status: z.enum(['即将上线']),
    lessons: z.string(),
    audience: z.array(z.string()),
    notFor: z.array(z.string()),
    outline: z.array(z.string()),
    draft: z.boolean().default(true),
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
