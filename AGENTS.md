# dumbot — Guía del agente

Juego educativo mínimo en el navegador (three.js + TypeScript ESM, sin build: TS compila a `dist/` y se sirve estático).

## Qué es

Un editor 2D + un robot **tosco**: al hacer click, el robot "intenta" moverse hacia ese punto (se nota que no es preciso — eso es la gracia). El jugador (que es quien mueve el robot, o el robot mismo si algún día piensa) debe **guiarlo hasta un objetivo**. Nada de IA al principio: primero movimiento humano, después se discute.

## Reglas para el agente

- **No codear el juego.** El usuario codea y el agente guía, revisa, sugiere. El agente solo crea/escribe el andamiaje de archivos base si el usuario lo pide explícitamente (p. ej. package.json, tsconfig).
- Trabajar por bloques pequeños; antes de cerrar un bloque, listar cambios y preguntar **Keep or Deny** ("1" = Keep).
- Mantener la misma arquitectura simple y modular que usa el usuario en sus otros proyectos del `workplace/` (ECS liviano + módulos por dominio + un solo punto de arranque). Si el usuario no la pide, no importar nada raro.
- Solo three.js (CDN o vendor local) + TS. Sin frameworks, sin bundler obligatorio (servir estático con `serve`).

## Estilo (mismas reglas que los otros proyectos del usuario)

- TS estricto, ESM, imports con `.js`.
- Naming: `PascalCase` tipos/clases, `camelCase` funciones/variables. Nombre de archivo = export principal (nada de kebab/snake_case).
- Formato: espacio tras dos puntos (`x: number`), punto y coma al final.
- Datos planos entre módulos (tipos puros).
- **Comentarios de aprendizaje**: explicar el "por qué" en comentarios (el usuario está aprendiendo), no es relleno.
- **Side effects**: el código no se auto-inicializa al importarse.

## Convenciones de respuestas

- Respuestas cortas (CLI). Código solo cuando se pide. No crear docs innecesarias.
- No tocar ni mencionar otros repos del `workplace/`: son proyectos ajenos; si hay coincidencias de arquitectura, es coincidencia.
- Enumerar los cambios hechos y preguntar **Keep or Deny** ("1" = Keep) antes de dar por cerrado un bloque.

## Archivos base

- `package.json`, `tsconfig.json`, `index.html`, `src/main.ts` → los crea el usuario (o el agente con permiso explícito).
- Página de test simple en `/` con el robot y el objetivo. Sin landing ni gate de visitas ni backend: esto es offline y autónomo.

## Hackatime

- Tiempo de codigo trackeado via Hackatime (Hack Club): config global en `~/.wakatime.cfg` (apunta a `hackatime.hackclub.com`), extension `hackatime.hackatime-time-tracker` instalada, CLI en `~/.wakatime/`. Este proyecto figura con nombre `dumbot` en el dashboard. Verificado con heartbeat de prueba.