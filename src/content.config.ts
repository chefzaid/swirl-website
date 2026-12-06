import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Resource articles, one Markdown file per language: src/content/articles/
// <lang>/<article>.md, where <article> is an id from `articles` in data/site.ts.
const articles = defineCollection({
  loader: glob({ pattern: '*/*.md', base: './src/content/articles' }),
  schema: z.object({
    // Search title after the "Swirl | " brand prefix, and meta description.
    title: z.string().max(66),
    description: z.string().max(175),
    heading: z.string(),
    lead: z.string(),
    published: z.coerce.date(),
    updated: z.coerce.date(),
    sources: z.array(z.object({ label: z.string(), url: z.url() })).min(1),
  }),
});

// Swirl Cloud help center: help/ of the swirl-cloud repository, copied into
// .help/ by scripts/fetch-help.mjs before every build. Its pages are
// <section>/<page>.md, in the sections listed by sections.yaml.
const help = defineCollection({
  loader: glob({ pattern: '*/*.md', base: './.help/pages' }),
  schema: z.object({
    title: z.string().max(60),
    description: z.string().max(160),
    order: z.number().int().min(1),
    updated: z.coerce.date(),
  }),
});

const helpSections = defineCollection({
  loader: file('./.help/sections.yaml'),
  schema: z.object({ title: z.string(), description: z.string() }),
});

export const collections = { articles, help, helpSections };
