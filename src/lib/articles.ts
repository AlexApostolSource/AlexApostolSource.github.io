import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from './i18n';

export type Article = CollectionEntry<'articles'>;

export const slugOf = (article: Article) => article.id.split('/').slice(1).join('/');

/** Artículos de un idioma, del más nuevo al más antiguo. Los borradores solo se ven con `npm run dev`. */
export async function getArticles(lang: Lang): Promise<Article[]> {
  const articles = await getCollection(
    'articles',
    ({ id, data }) => id.startsWith(`${lang}/`) && (import.meta.env.DEV || !data.draft),
  );
  return articles.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export async function articleStaticPaths(lang: Lang) {
  return (await getArticles(lang)).map((article) => ({
    params: { slug: slugOf(article) },
    props: { article },
  }));
}

export async function topicStaticPaths(lang: Lang) {
  const used = new Set((await getArticles(lang)).map((a) => a.data.topic));
  return [...used].map((topic) => ({ params: { topic }, props: { topic } }));
}
