import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Decap CMS writes unquoted YYYY-MM-DD dates in YAML frontmatter, which Astro parses as Date objects.
const dateSchema = z
  .union([z.string(), z.date()])
  .transform((val) => (val instanceof Date ? val.toISOString().slice(0, 10) : val));

const optionalString = z
  .string()
  .nullish()
  .transform((val) => val ?? undefined);

const events = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/events' }),
  schema: z.object({
    title: z.string(),
    date: dateSchema,
    time: optionalString,
    location: optionalString,
    summary: z.string(),
    image: optionalString,
    featured: z.boolean().nullish().transform((val) => val ?? false),
  }),
});

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    date: dateSchema,
    author: z.string().nullish().transform((val) => val ?? 'Frères Capucins'),
    summary: z.string(),
    image: optionalString,
    tags: z.array(z.string()).nullish().transform((val) => val ?? ['Actualités']),
  }),
});

export const collections = { events, posts };
