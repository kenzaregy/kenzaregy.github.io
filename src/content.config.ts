import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Pages CMS may write empty strings / nulls for empty fields: normalise them.
const optionalString = z
  .string()
  .nullish()
  .transform((v) => v || undefined);

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    description: optionalString,
    client: z.string().min(1),
    titleDisplay: z
      .enum(['title', 'client-title', 'title-client', 'client'])
      .nullish()
      .transform((v) => v ?? 'client-title'),
    cover: z.string().min(1),
    images: z
      .array(
        z.object({
          image: z.string(),
          title: optionalString,
        }),
      )
      .nullish()
      .transform((v) => (v ?? []).filter((item) => Boolean(item.image))),
    tags: z
      .array(z.string())
      .nullish()
      .transform((v) => (v ?? []).filter(Boolean)),
    links: z
      .array(
        z.object({
          name: z.string(),
          url: z.string(),
        }),
      )
      .nullish()
      .transform((v) => (v ?? []).filter((item) => Boolean(item.name && item.url))),
    draft: z
      .boolean()
      .nullish()
      .transform((v) => v ?? false),
  }),
});

const clients = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/clients' }),
  schema: z.object({
    name: z.string(),
    description: optionalString,
  }),
});

export const collections = { projects, clients };
