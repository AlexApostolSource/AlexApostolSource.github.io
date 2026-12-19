// Uso: npm run new -- "Título del artículo" [tema] [es|en]
import { mkdir, writeFile } from 'node:fs/promises';
import { topicIds } from '../src/data/topics.ts';

const [title, topic = 'software', lang = 'es'] = process.argv.slice(2);

const fail = (message) => {
  console.error(message);
  process.exit(1);
};

if (!title) fail(`Uso: npm run new -- "Título" [tema] [es|en]\nTemas: ${topicIds.join(', ')}`);
if (!topicIds.includes(topic)) fail(`El tema "${topic}" no existe. Temas: ${topicIds.join(', ')}`);
if (!['es', 'en'].includes(lang)) fail('El idioma debe ser es o en.');

const slug = title
  .normalize('NFD')
  .replace(/\p{Diacritic}/gu, '')
  .toLowerCase()
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-|-$/g, '');
if (!slug) fail('El título necesita al menos una letra o un número.');

const headings =
  lang === 'es'
    ? ['El problema', 'La solución', 'Cuándo no lo haría', 'Para terminar']
    : ['The problem', 'The solution', 'When I would not do this', 'Wrapping up'];

const now = new Date();
const date = [now.getFullYear(), now.getMonth() + 1, now.getDate()].map((n) => String(n).padStart(2, '0')).join('-');
const dir = `src/content/articles/${lang}`;
const file = `${dir}/${slug}.md`;
const body = `---
title: ${JSON.stringify(title)}
description: ""
date: ${date}
topic: ${topic}
draft: true
---

${headings.map((h) => `## ${h}\n`).join('\n')}`;

await mkdir(dir, { recursive: true });
try {
  await writeFile(file, body, { flag: 'wx' });
} catch (error) {
  if (error.code === 'EEXIST') fail(`Ya existe ${file}`);
  throw error;
}
console.log(`Creado ${file}\nQuita "draft: true" cuando quieras publicarlo.`);
