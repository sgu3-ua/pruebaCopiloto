# Juegos Clásicos & Más

Colección web de juegos arcade y utilidades. Vue 3, TypeScript y Vue Router proporcionan una navegación SPA: cambiar entre portada, juegos, chat y explicaciones actualiza la URL y el historial sin recargar el documento. Vite compila la aplicación y conserva las rutas públicas existentes.

## Funcionalidades

- **Pong:** partida contra IA, dos jugadores locales y multijugador en línea P2P con PeerJS; teclado y controles táctiles.
- **Breakout:** filas/columnas, velocidad, tamaño de pala y modo de potenciadores configurables; puntuación, vidas y controles táctiles.
- **Buscaminas:** dificultades predefinidas y personalizada, banderas, temporizador, contador de minas y primer clic seguro.
- **Snake:** velocidad, tablero y colisiones con muros configurables; teclado/WASD y controles táctiles.
- **Space Invaders:** oleadas, puntuación, vidas y controles de teclado/táctiles.
- **Chat:** sala abierta P2P con PeerJS, anfitrión que retransmite mensajes e historial temporal en memoria.
- **Explicaciones:** página descriptiva del funcionamiento de los juegos y del chat.

La arquitectura y el inventario detallado de archivos están en [ARCHITECTURE.md](./ARCHITECTURE.md). Los motores de los juegos conservan su lógica JavaScript; Vue Router muestra su interfaz dentro de la SPA y pausa el juego al cambiar de ruta. Esto evita reescribir las mecánicas y mantiene una navegación uniforme.

## Requisitos

- Node.js 20.19+ o 22.12+ (Vite 6 requiere una versión compatible).
- npm.

## Desarrollo y build

```sh
npm ci
npm run dev
npm run typecheck
npm run build
npm run preview
```

Vite muestra la URL local al ejecutar `npm run dev`. El build se genera en `dist/`; `npm run build` ejecuta primero la comprobación estricta de tipos del código Vue/TypeScript.

## Añadir o modificar contenido

- Añade las opciones del menú y su navegación en `src/views/HomePage.vue`; define rutas en `src/router.ts`.
- Las vistas heredadas y sus scripts/estilos se registran en `src/legacyPages.ts`; sus HTML fuente viven en `src/legacy/`.
- Si añades una ruta que debe abrirse directamente en Pages, inclúyela en `spaPages` de `vite.config.ts`, para que el build genere un shell HTML en esa URL. Navega con Vue Router, no con `location.href`.
- Los estilos del menú se limitan a `body.home-page`; los estilos de cada vista se activan al entrar y se retiran al salir. Mantén esta separación para que el CSS de un juego no afecte a los demás.
- Amplía `ARCHITECTURE.md` y esta lista al añadir una funcionalidad. Revisa primero si ya existe un módulo o comportamiento que pueda reutilizarse.

## GitHub Pages

El workflow `.github/workflows/deploy.yml` comprueba tipos y compila en cada pull request contra `main`. Tras un push a `main` o una ejecución manual, publica `dist/` en la rama `gh-pages`. En **Settings → Pages**, configura la fuente como la rama `gh-pages` y la carpeta `/(root)`. La base pública se calcula desde `GITHUB_REPOSITORY`, por lo que funciona en sitios de proyecto y de usuario. Los shells HTML generados por Vite permiten abrir o recargar directamente cada ruta profunda.

El chat y el multijugador de Pong necesitan conexión a Internet y el servicio de señalización de PeerJS. No hay servidor de juego propio: el anfitrión del chat mantiene temporalmente el historial en memoria.
