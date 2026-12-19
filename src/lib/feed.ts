import rss from '@astrojs/rss';
import { getArticles, slugOf } from './articles';
import { articlePath, ui, type Lang } from './i18n';

export async function feed(lang: Lang) {
  return rss({
    title: `Alex Apostol · ${ui[lang].articles}`,
    description: ui[lang].articlesIntro,
    site: import.meta.env.SITE,
    customData: `<language>${lang}</language>`,
    items: (await getArticles(lang)).map((a) => ({
      title: a.data.title,
      description: a.data.description,
      pubDate: a.data.date,
      link: articlePath(lang, slugOf(a)),
    })),
  });
}
