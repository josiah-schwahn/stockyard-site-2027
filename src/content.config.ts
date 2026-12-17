import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.mdoc', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      brand: z.string(),
      client: z.string().optional().default(''),
      year: z.number().int().optional(),
      disciplines: z.array(z.string()).default([]),
      type: z.string().default('commercial'),
      summary: z.string().optional().default(''),
      epkSummary: z.string().optional().default(''),
      brandLogo: image().optional(),
      thumbnail: image().optional(),
      thumbnailAlt: z.string().optional().default(''),
      cardImage: image().optional(),
      stills: z.array(z.object({ image: image().optional(), alt: z.string().optional().default('') })).default([]),
      video: z
        .object({
          bunnyVideoId: z.string().optional().default(''),
          vimeoId: z.string().optional().default(''),
          src: z.string().optional().default(''),
          durationSeconds: z.number().optional(),
        })
        .default({ bunnyVideoId: '', vimeoId: '' }),
      credits: z.array(z.object({ role: z.string(), name: z.string() })).default([]),
      featured: z.boolean().default(false),
      order: z.number().optional(),
      draft: z.boolean().default(false),
      legacyThumbnailUrl: z.string().optional().default(''),
      seoTitle: z.string().optional().default(''),
      social: z
        .object({
          instagramCaption: z.string().optional(),
          linkedinPost: z.string().optional(),
          newsletterBlurb: z.string().optional(),
          hashtags: z.string().optional(),
        })
        .optional(),
    }),
});

export const collections = { projects };
