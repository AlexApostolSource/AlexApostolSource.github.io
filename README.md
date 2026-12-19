# Web personal de Alex Apostol

Portfolio y blog técnico en español e inglés, hecho con [Astro](https://astro.build). Genera HTML estático.

## Comandos

| Comando | Qué hace |
| --- | --- |
| `npm run dev` | Abre la web en local, con los borradores visibles |
| `npm run new -- "Título" solid es` | Crea un borrador nuevo |
| `npm run check` | Comprueba los tipos |
| `npm run build` | Genera la web en `dist/`, sin borradores |

## Publicar un artículo

1. Crea el borrador con `npm run new`.
2. Escríbelo en `src/content/articles/es/` (o `en/`). `plantilla.md` muestra todos los formatos.
3. Cambia `draft: true` por `draft: false`, haz commit y `git push`. Cada push a `main` publica la web.

El repositorio es público: un borrador subido no sale en la web, pero sí se puede leer en GitHub.

Temas: `software`, `architecture`, `patterns`, `solid`, `best-practices`, `refactoring`, `ai`, `workflows`, `experiences`. Se editan en `src/data/topics.ts`.

Para traducir un artículo, crea otro con **el mismo nombre de archivo** en la carpeta del otro idioma. La web los enlaza sola.

La sección de artículos no aparece en el menú hasta que haya uno publicado en ese idioma.

## Dónde está cada cosa

- `src/data/profile.ts`: textos del perfil, experiencia, proyectos y enlaces
- `src/data/approach.ts`: sección «Cómo trabajo»
- `src/lib/i18n.ts`: textos de la interfaz y rutas
- `src/styles/global.css`: colores, tipografía y estilos
- `astro.config.mjs`: dominio de la web (`site`)
