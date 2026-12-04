# Juegos Clásicos & Más

Colección web de juegos arcade y utilidades. El menú está implementado con Vue 3 y TypeScript; Vite sirve y compila el sitio multipágina, incluidos los juegos y páginas existentes.

## Funcionalidades

- **Pong:** partida contra IA, dos jugadores locales y multijugador en línea P2P con PeerJS; teclado y controles táctiles.
- **Breakout:** filas/columnas, velocidad, tamaño de pala y modo de potenciadores configurables; puntuación, vidas y controles táctiles.
- **Buscaminas:** dificultades predefinidas y personalizada, banderas, temporizador, contador de minas y primer clic seguro.
- **Snake:** velocidad, tablero y colisiones con muros configurables; teclado/WASD y controles táctiles.
- **Space Invaders:** oleadas, puntuación, vidas y controles de teclado/táctiles.
- **Chat:** sala abierta P2P con PeerJS, anfitrión que retransmite mensajes e historial temporal en memoria.
- **Explicaciones:** página descriptiva del funcionamiento de los juegos y del chat.

La arquitectura y el inventario detallado de archivos están en [ARCHITECTURE.md](./ARCHITECTURE.md). Los juegos conservan sus páginas, estilos y lógica JavaScript independientes; el menú principal y la configuración común son Vue/TypeScript. Esta separación evita reescribir los juegos sin pruebas de equivalencia y permite migrarlos por separado.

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

- Añade las opciones del menú y su navegación en `src/App.vue`; usa `import.meta.env.BASE_URL` para formar rutas que funcionen bajo el subdirectorio de GitHub Pages.
- Añade los estilos globales compartidos en `shared/main-styles.css`; los estilos propios de cada juego siguen en su carpeta.
- Los juegos son páginas multipágina de Vite. Si creas una nueva página HTML, registra su entrada en `vite.config.ts`, enlaza los recursos de forma relativa y carga los scripts con `type="module"`.
- Amplía `ARCHITECTURE.md` y esta lista al añadir una funcionalidad. Revisa primero si ya existe un módulo o comportamiento que pueda reutilizarse.

## GitHub Pages

El workflow `.github/workflows/deploy.yml` comprueba tipos y compila en cada pull request contra `main`. Tras un push a `main` o una ejecución manual, publica `dist/` en la rama `gh-pages`. En **Settings → Pages**, configura la fuente como la rama `gh-pages` y la carpeta `/(root)`. La base pública se calcula desde `GITHUB_REPOSITORY`, por lo que funciona en sitios de proyecto y de usuario.

El chat y el multijugador de Pong necesitan conexión a Internet y el servicio de señalización de PeerJS. No hay servidor de juego propio: el anfitrión del chat mantiene temporalmente el historial en memoria.
