# Convenciones del proyecto

## Nombres

- Componentes y sus carpetas: `PascalCase` (`ToolCard`, `MainLayout`).
- Hooks: empiezan con `use` (`useToolSearch`).
- Carpetas de herramientas: `kebab-case` (`password-generator`).
- Archivos de utilidades y datos: `camelCase` (`tools.ts`).
- Tipos e interfaces: `PascalCase` (`Tool`, `Category`).

## Idioma

- Textos visibles para el usuario: español.
- Nombres de variables, funciones y archivos: inglés.
- Comentarios: español.

## Estructura

- Cada componente tiene su carpeta con `index.ts` que lo exporta.
- Una herramienta de `features/tools` no importa de otra herramienta.
- Lo que se comparte va en `components/`, `hooks/` o `utils/`.
- Los datos del catálogo (herramientas y categorías) viven solo en `data/`.
- Se importa con el alias `@/` (`@/components/...`), no con rutas largas.

## Estilos

- Colores y tamaños salen de `styles/variables.css`, no se escriben a mano.
- Tamaños de texto en `rem`.
- Zonas táctiles de al menos 44 px.
- Todo elemento interactivo debe poder usarse con teclado y mostrar foco.

## Git

- Commits cortos con prefijo: `feat:`, `fix:`, `chore:`, `docs:`, `refactor:`.
- Antes de subir: `pnpm format`, `pnpm lint` y `pnpm typecheck` sin errores.

## Comandos

- `pnpm dev`: servidor de desarrollo.
- `pnpm format`: formatea el código.
- `pnpm lint`: revisa errores y malas prácticas.
- `pnpm typecheck`: revisa los tipos.
