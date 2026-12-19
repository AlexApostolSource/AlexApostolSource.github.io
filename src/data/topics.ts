export const topicIds = [
  'software',
  'architecture',
  'patterns',
  'solid',
  'best-practices',
  'refactoring',
  'ai',
  'workflows',
  'experiences',
] as const;

export type TopicId = (typeof topicIds)[number];

export const topics: Record<TopicId, { es: string; en: string }> = {
  software: { es: 'Desarrollo de software', en: 'Software development' },
  architecture: { es: 'Arquitectura', en: 'Architecture' },
  patterns: { es: 'Patrones de diseño', en: 'Design patterns' },
  solid: { es: 'SOLID', en: 'SOLID' },
  'best-practices': { es: 'Buenas prácticas', en: 'Best practices' },
  refactoring: { es: 'Refactor', en: 'Refactoring' },
  ai: { es: 'IA', en: 'AI' },
  workflows: { es: 'Workflows', en: 'Workflows' },
  experiences: { es: 'Experiencias', en: 'Experiences' },
};
