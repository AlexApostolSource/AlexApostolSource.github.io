export type Lang = 'es' | 'en';

export const otherLang = (lang: Lang): Lang => (lang === 'es' ? 'en' : 'es');

export const homePath = (lang: Lang) => (lang === 'es' ? '/' : '/en/');
export const articlesPath = (lang: Lang) => (lang === 'es' ? '/articulos/' : '/en/articles/');
export const articlePath = (lang: Lang, slug: string) => `${articlesPath(lang)}${slug}/`;
export const topicPath = (lang: Lang, topic: string) =>
  `${articlesPath(lang)}${lang === 'es' ? 'tema' : 'topic'}/${topic}/`;
export const rssPath = (lang: Lang) => (lang === 'es' ? '/rss.xml' : '/en/rss.xml');

export const formatDate = (date: Date, lang: Lang) =>
  new Intl.DateTimeFormat(lang === 'es' ? 'es-ES' : 'en-GB', {
    dateStyle: 'long',
    timeZone: 'UTC',
  }).format(date);

export const ui = {
  es: {
    skip: 'Saltar al contenido',
    nav: 'Principal',
    experience: 'Experiencia',
    projects: 'Proyectos',
    education: 'Formación',
    articles: 'Artículos',
    contact: 'Contacto',
    switchTo: 'English',
    articlesIntro: 'Notas sobre cómo construyo software: arquitectura, patrones, SOLID y lo que aprendo por el camino.',
    latest: 'Últimos artículos',
    allArticles: 'Todos los artículos',
    all: 'Todos',
    topics: 'Temas',
    empty: 'Todavía no hay artículos publicados.',
    draft: 'Borrador',
    updated: 'Actualizado el',
    rss: 'Suscribirse por RSS',
    notFoundTitle: 'Esta página no existe',
    notFoundBody: 'Puede que el enlace haya cambiado o esté mal escrito.',
    goHome: 'Ir al inicio',
  },
  en: {
    skip: 'Skip to content',
    nav: 'Main',
    experience: 'Experience',
    projects: 'Projects',
    education: 'Education',
    articles: 'Articles',
    contact: 'Contact',
    switchTo: 'Español',
    articlesIntro: 'Notes on how I build software: architecture, patterns, SOLID and what I learn along the way.',
    latest: 'Latest articles',
    allArticles: 'All articles',
    all: 'All',
    topics: 'Topics',
    empty: 'No articles published yet.',
    draft: 'Draft',
    updated: 'Updated',
    rss: 'Subscribe via RSS',
    notFoundTitle: 'This page does not exist',
    notFoundBody: 'The link may have changed or been mistyped.',
    goHome: 'Go to the home page',
  },
} as const;
