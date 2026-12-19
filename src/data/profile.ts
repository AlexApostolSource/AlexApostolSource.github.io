// Todo el contenido personal de la web está en este archivo.
type Text = { es: string; en: string };

export const links = {
  email: 'apostol516@gmail.com',
  github: 'https://github.com/AlexApostolSource',
  linkedin: 'https://www.linkedin.com/in/alex-apostol-80a3a8171',
};

export const intro = {
  headline: {
    es: 'Construyo la plataforma iOS sobre la que trabajan otros equipos.',
    en: 'I build the iOS platform other teams build on.',
  },
  body: {
    es: 'Soy Alex Apostol, Senior iOS Engineer en Valencia. Trabajo en la app de Zara y en las librerías que comparten las marcas de Inditex, y ayudo a los equipos que las integran.',
    en: "I'm Alex Apostol, a Senior iOS Engineer based in Valencia, Spain. I work on the Zara app and on the libraries shared across Inditex brands, and I support the teams that integrate them.",
  },
  seo: {
    es: 'Alex Apostol, Senior iOS Engineer en Valencia. Plataforma, librerías compartidas, arquitectura y concurrencia en Swift.',
    en: 'Alex Apostol, Senior iOS Engineer in Valencia, Spain. Platform work, shared libraries, architecture and Swift concurrency.',
  },
};

export const stack = {
  legend: {
    es: 'Piezas en las que he trabajado en el ecosistema iOS de Inditex',
    en: "Pieces I have worked on in Inditex's iOS ecosystem",
  },
  top: { es: 'Funcionalidades de la app', en: 'App features' },
  base: { es: 'Swift, UIKit y SwiftUI', en: 'Swift, UIKit and SwiftUI' },
  modules: [
    {
      id: 'observability',
      name: { es: 'Observabilidad', en: 'Observability' },
      detail: {
        es: 'Diseñé e implanté un framework de logging y observabilidad que mejora el diagnóstico de errores y cierres inesperados en toda la app.',
        en: 'I designed and rolled out a logging and observability framework that improves crash and error diagnosis across the app.',
      },
    },
    {
      id: 'networking',
      name: { es: 'Red', en: 'Networking' },
      detail: {
        es: 'Rediseñé la capa de red para que todos los módulos accedan a las API de la misma forma y con menos código repetido en cada integración.',
        en: 'I redesigned the networking layer so every feature module reaches APIs the same way, with less boilerplate in each integration.',
      },
    },
    {
      id: 'config',
      name: { es: 'Configuración remota', en: 'Remote config' },
      detail: {
        es: 'Construí un módulo con el que producto activa, desactiva y prueba funcionalidades con A/B testing sin publicar otra versión en la App Store.',
        en: 'I built a module that lets product enable, disable and A/B test features without a new App Store release.',
      },
    },
    {
      id: 'session',
      name: { es: 'Sesión', en: 'Session' },
      detail: {
        es: 'Rehíce la gestión de sesión: autenticación, renovación de tokens y caducidad.',
        en: 'I re-engineered session handling: authentication, token refresh and expiry.',
      },
    },
    {
      id: 'launch',
      name: { es: 'Arranque', en: 'App launch' },
      detail: {
        es: 'Rehíce el framework de arranque para estandarizar cómo se inicia la app y hacerla más fiable durante todo su ciclo de vida.',
        en: 'I re-engineered the launch framework to standardise start-up and make the app more reliable across its lifecycle.',
      },
    },
    {
      id: 'ui',
      name: { es: 'Componentes de UI', en: 'UI components' },
      detail: {
        es: 'Amplío los componentes que comparten las apps de las distintas marcas, tanto en UIKit como en SwiftUI.',
        en: 'I extend the components shared across brand apps, in both UIKit and SwiftUI.',
      },
    },
  ],
};

export type Job = {
  role: Text;
  company: string;
  client: string;
  period: Text;
  summary: Text;
  points: { es: string[]; en: string[] };
};

export const jobs: Job[] = [
  {
    role: { es: 'Senior iOS Engineer', en: 'Senior iOS Engineer' },
    company: 'Akkodis',
    client: 'Inditex',
    period: { es: 'Marzo de 2023 – hoy', en: 'March 2023 – today' },
    summary: {
      es: 'App de Zara y librerías iOS compartidas entre Zara, Bershka, Pull&Bear y otras marcas.',
      en: 'Zara app and iOS libraries shared across Zara, Bershka, Pull&Bear and other brands.',
    },
    points: {
      es: [
        'Desbloqueo a los equipos del proyecto: errores de concurrencia, integraciones y regresiones de rendimiento.',
        'Migro módulos de Objective-C a Swift, SwiftUI y concurrencia estructurada para que sean más fáciles de probar y seguros entre hilos.',
        'Introduje flujos de trabajo con agentes de IA para configurar proyectos, generar la base de nuevas funcionalidades y automatizar pasos del despliegue.',
      ],
      en: [
        'I unblock teams across the project: concurrency bugs, integration issues and performance regressions.',
        'I migrate Objective-C modules to Swift, SwiftUI and structured concurrency, making them easier to test and thread-safe.',
        'I introduced AI-agent workflows for project configuration, feature scaffolding and deployment steps.',
      ],
    },
  },
  {
    role: { es: 'Senior iOS Engineer y Team Lead', en: 'Senior iOS Engineer and Team Lead' },
    company: 'Deloitte',
    client: 'Telefónica',
    period: { es: 'Junio de 2022 – marzo de 2023', en: 'June 2022 – March 2023' },
    summary: { es: 'App de Movistar Health.', en: 'Movistar Health app.' },
    points: {
      es: [
        'Lideré el equipo iOS: reparto del trabajo, revisión de código y entregas.',
        'Construí un sistema de diseño completo y una librería de componentes reutilizables en UIKit.',
        'Me encargué de las publicaciones en la App Store de principio a fin, incluidos los despliegues graduales.',
      ],
      en: [
        'I led the iOS team: distributing work, reviewing code and driving delivery.',
        'I built a full design system and a library of reusable UIKit components.',
        'I owned App Store releases end to end, including phased rollouts.',
      ],
    },
  },
  {
    role: { es: 'Mid/Senior iOS Engineer', en: 'Mid/Senior iOS Engineer' },
    company: 'eSail IT Solutions',
    client: 'Movistar Health',
    period: { es: 'Junio de 2021 – junio de 2022', en: 'June 2021 – June 2022' },
    summary: {
      es: 'Formé parte del equipo iOS fundador, que llevó la app de cero a la App Store.',
      en: 'I was part of the founding iOS team that took the app from zero to the App Store.',
    },
    points: {
      es: [
        'Definí los límites entre capas y las convenciones del equipo con Clean Architecture, MVVM y VIPER.',
        'Implementé la red, la navegación y los deep links que llevan de una notificación a su pantalla.',
        'Monté la analítica y el logging comunes a todas las funcionalidades.',
      ],
      en: [
        'I defined layer boundaries and team conventions with Clean Architecture, MVVM and VIPER.',
        'I implemented networking, navigation and the deep links that take a push notification to its screen.',
        'I set up the analytics and logging shared by every feature.',
      ],
    },
  },
  {
    role: { es: 'iOS Engineer', en: 'iOS Engineer' },
    company: 'GFT',
    client: 'TSB Bank, Banco Sabadell',
    period: { es: 'Junio de 2019 – mayo de 2021', en: 'June 2019 – May 2021' },
    summary: {
      es: 'Banca minorista, primero para TSB y después para Banco Sabadell.',
      en: 'Retail banking, first for TSB and then for Banco Sabadell.',
    },
    points: {
      es: [
        'Desarrollé módulos en Swift y Objective-C con requisitos estrictos de seguridad y cumplimiento normativo.',
        'Trabajé con VIPER, MVVM, Coordinator y Builder en una base de código grande y modular, con pruebas unitarias.',
      ],
      en: [
        'I developed Swift and Objective-C modules under strict security and compliance requirements.',
        'I worked with VIPER, MVVM, Coordinator and Builder in a large modular codebase, with unit tests.',
      ],
    },
  },
];

export const stalvia = {
  url: 'https://apps.apple.com/es/app/stalvia/id6763785772',
  body: {
    es: [
      'Una app de presupuestos personales que funciona sin conexión, sin cuentas y sin SDK de terceros. La diseño, desarrollo y publico yo solo.',
      'Escanea recibos en el propio dispositivo con Vision y rellena importe, comercio, fecha y categoría. La sincronización, opcional, usa el CloudKit privado de cada usuario.',
    ],
    en: [
      'A personal budgeting app that works offline, with no accounts and no third-party SDKs. I design, build and ship it on my own.',
      "It scans receipts on device with Vision and fills in amount, merchant, date and category. Optional sync uses each user's private CloudKit database.",
    ],
  },
  cta: { es: 'Ver en la App Store', en: 'View on the App Store' },
  alt: {
    es: ['Stalvia: presupuesto con gráfico de gasto por categoría', 'Stalvia: lista de movimientos de un presupuesto'],
    en: ['Stalvia: budget with a spending chart by category', 'Stalvia: list of transactions in a budget'],
  },
};

export const repos: { name: string; tech: string; body: Text }[] = [
  {
    name: 'SwiftInject',
    tech: 'Swift',
    body: {
      es: 'Inyección de dependencias para iOS y macOS con property wrappers y registro por KeyPath.',
      en: 'Dependency injection for iOS and macOS with property wrappers and KeyPath registration.',
    },
  },
  {
    name: 'SmartLogging',
    tech: 'Swift',
    body: {
      es: 'Logging asíncrono con niveles, metadatos y un logger que puedes sustituir por el tuyo.',
      en: 'Async logging with levels, metadata and a logger you can swap for your own.',
    },
  },
  {
    name: 'NetworkLayer',
    tech: 'Swift',
    body: {
      es: 'Capa de red modular para API REST, con interceptores y reintentos configurables.',
      en: 'Modular networking layer for REST APIs, with interceptors and configurable retries.',
    },
  },
  {
    name: 'DesignPatterns',
    tech: 'Swift',
    body: {
      es: 'Patrones creacionales y estructurales del GoF implementados en Swift.',
      en: 'Creational and structural GoF patterns implemented in Swift.',
    },
  },
  {
    name: 'AIContext',
    tech: 'TypeScript',
    body: {
      es: 'CLI que reúne tus reglas y skills de IA y genera la configuración para Claude Code, Copilot y Codex.',
      en: 'A CLI that gathers your AI rules and skills and generates config for Claude Code, Copilot and Codex.',
    },
  },
];

export const education: { year: string; title: Text; school: string; note?: Text }[] = [
  {
    year: '2025',
    title: {
      es: 'CFGS Desarrollo de Aplicaciones Web (DAW)',
      en: 'Higher Technical Degree in Web Application Development (DAW)',
    },
    school: 'IES Abastos, Valencia',
    note: {
      es: 'A distancia, mientras trabajaba a jornada completa como Senior iOS Engineer.',
      en: 'Distance learning, completed while working full time as a Senior iOS Engineer.',
    },
  },
  {
    year: '2019',
    title: {
      es: 'CFGS Desarrollo de Aplicaciones Multiplataforma (DAM)',
      en: 'Higher Technical Degree in Multiplatform Application Development (DAM)',
    },
    school: 'IES Jaume II el Just, Tavernes de la Valldigna',
  },
  {
    year: '2016',
    title: {
      es: 'CFGM Sistemas Microinformáticos y Redes',
      en: 'Technical Degree in Microcomputer Systems and Networks',
    },
    school: 'Academia Almi, Tavernes de la Valldigna',
  },
];

export const background: { title: Text; items: { es: string[]; en: string[] } }[] = [
  {
    title: { es: 'Especialidades', en: 'Specialities' },
    items: {
      es: [
        'Clean Architecture, modularización y diseño de SDK',
        'Refactor y migración de código legacy',
        'Swift Concurrency, Combine y GCD',
        'Observabilidad, caché y recuperación ante fallos',
        'Sistemas de diseño en UIKit y SwiftUI',
        'Agentes de IA, skills y su configuración en equipo',
      ],
      en: [
        'Clean Architecture, modularisation and SDK design',
        'Legacy code refactoring and migration',
        'Swift Concurrency, Combine and GCD',
        'Observability, caching and failure recovery',
        'Design systems in UIKit and SwiftUI',
        'AI agents, skills and team-wide setup',
      ],
    },
  },
  {
    title: { es: 'Idiomas', en: 'Languages' },
    items: {
      es: ['Español, rumano y valenciano, nativos', 'Inglés, competencia profesional'],
      en: ['Spanish, Romanian and Catalan/Valencian, native', 'English, professional working proficiency'],
    },
  },
];

export const sections = {
  background: { es: 'Perfil', en: 'Background' },
  stalvia: 'Stalvia',
  openSource: { es: 'Código abierto', en: 'Open source' },
  contactTitle: { es: '¿Hablamos?', en: 'Get in touch' },
  contactBody: {
    es: 'Estoy en Valencia y abierto a trabajo remoto o híbrido.',
    en: "I'm based in Valencia, Spain, and open to remote or hybrid work.",
  },
};
