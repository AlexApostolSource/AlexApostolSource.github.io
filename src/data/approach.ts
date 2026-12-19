// Sección «Cómo trabajo» de la portada.
export const approach = {
  id: { es: 'como-trabajo', en: 'how-i-work' },
  title: { es: 'Cómo trabajo', en: 'How I work' },
  refactor: {
    title: { es: 'Refactor de código legacy en producción', en: 'Refactoring legacy code in production' },
    body: {
      es: [
        'El logging, la red o la sesión que he construido no nacieron en un proyecto vacío: entraron en código legacy que ya usaba mucha gente y que no se podía parar.',
        'Para hacerlo busco un punto de enlace en el código antiguo, pongo ahí una abstracción y redirijo las llamadas a la implementación nueva detrás de un feature flag. Si algo falla, se vuelve a la anterior. Cuando la nueva demuestra ser estable, se borra la antigua.',
        'Es la técnica conocida como Branch by Abstraction.',
        'Siempre que puedo, lo nuevo va en su propio paquete de Swift Package Manager. Así lo pueden reutilizar otros proyectos y otros paquetes, se ve con claridad de qué depende y sus tests se ejecutan de forma aislada.',
      ],
      en: [
        "The logging, networking and session work I've done didn't start in an empty project. It went into legacy code that many people already used and that couldn't be put on hold.",
        'To do that, I find a seam in the old code, put an abstraction there and redirect calls to the new implementation behind a feature flag. If something fails, we switch back. Once the new one proves stable, the old one is deleted.',
        'The technique is known as Branch by Abstraction.',
        'Whenever I can, the new code goes into its own Swift Package Manager package. Other projects and packages can reuse it, its dependencies are easy to see and its tests run in isolation.',
      ],
    },
    diagram: {
      caller: { es: 'Resto de la app', en: 'Rest of the app' },
      seam: { es: 'Abstracción', en: 'Abstraction' },
      flag: { es: 'Feature flag', en: 'Feature flag' },
      old: { es: 'Código antiguo', en: 'Old code' },
      next: { es: 'Paquete nuevo', en: 'New package' },
      hint: { es: 'Pulsa el flag para cambiar de uno a otro.', en: 'Flip the flag to switch between them.' },
    },
  },
  ai: {
    title: { es: 'IA para todo el equipo', en: 'AI for the whole team' },
    body: {
      es: 'Uso agentes de IA a diario. Lo que más me interesa es que funcionen igual de bien para todo el equipo, no solo para quien sabe configurarlos.',
      en: 'I use AI agents every day. What interests me most is making them work equally well for the whole team, not just for whoever knows how to set them up.',
    },
    items: [
      {
        name: { es: 'Configuración centralizada', en: 'Shared configuration' },
        detail: {
          es: 'Un único sitio para reglas y skills, abierto a mejoras: todos parten de la misma base y reciben las actualizaciones.',
          en: 'One place for rules and skills, open to improvements: everyone starts from the same base and receives the updates.',
        },
      },
      {
        name: { es: 'Agentes y skills', en: 'Agents and skills' },
        detail: {
          es: 'Los configuro para tareas concretas del proyecto, como generar la base de una funcionalidad o preparar un despliegue.',
          en: 'I set them up for specific project tasks, such as scaffolding a feature or preparing a deployment.',
        },
      },
      {
        name: { es: 'Harness', en: 'Harness' },
        detail: {
          es: 'Mejoro el entorno que rodea al modelo: qué contexto recibe, qué herramientas usa y cómo se comprueba su trabajo.',
          en: 'I improve what surrounds the model: the context it gets, the tools it uses and how its work is checked.',
        },
      },
      {
        name: { es: 'Uso de tokens', en: 'Token usage' },
        detail: {
          es: 'Ajusto el contexto para gastar menos tokens al escribir código.',
          en: 'I tune the context so that writing code takes fewer tokens.',
        },
      },
    ],
    example: {
      es: 'AIContext, mi proyecto abierto sobre esta idea',
      en: 'AIContext, my open-source project built on this idea',
    },
  },
};
