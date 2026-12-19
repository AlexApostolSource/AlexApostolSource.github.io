import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { topicIds } from './data/topics';

// Cada artículo es un .md en src/content/articles/<idioma>/.
// Si el mismo nombre de archivo existe en es/ y en/, la web los enlaza como traducciones.
const articles = defineCollection({
  loader: glob({ pattern: '{es,en}/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    topic: z.enum(topicIds),
    draft: z.boolean().default(false),
  }),
});

export const collections = { articles };
