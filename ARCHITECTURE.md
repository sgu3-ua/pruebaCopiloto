# Arquitectura e inventario funcional

## Estructura

| Ruta | Responsabilidad |
| --- | --- |
| `index.html` y shells HTML públicos | Montan la misma aplicación Vue para permitir acceso directo a cada ruta en GitHub Pages. |
| `src/main.ts` | Crea y monta Vue con el router. |
| `src/App.vue` | Mantiene la vista de ruta, transiciones sin recarga y los eventos de navegación del chat. |
| `src/router.ts` | Define las rutas SPA e historial compatible con el subdirectorio público. |
| `src/views/HomePage.vue` | Menú arcade, enlaces y aviso de sesión. |
| `src/views/LegacyPage.vue` | Inserta una vista heredada, administra sus estilos, enlaces, script y pausa/reanudación al cambiar de ruta. |
| `src/legacyPages.ts` | Asocia rutas públicas con HTML, CSS y carga del motor existente. |
| `src/legacy/` | Markup original de los juegos, chat y explicaciones que se presenta dentro de la SPA. |
| `shared/main-styles.css` | Estilos del menú, activados solo en la vista de inicio. |
| `shared/retro-pages.css` | Estilos comunes de las páginas de juego y utilidades. |
| `games/<juego>/index.html` | Shell SPA generado para la URL pública estable de cada juego. |
| `src/legacy/games/<juego>.html` | Markup y controles heredados del juego que se monta en la vista SPA. |
| `games/<juego>/game.js` | Lógica interactiva del juego indicado; carga como módulo al visitar su ruta. |
| `games/<juego>/style.css` | Estilos específicos del juego. |
| `chat.html` | Shell SPA de la ruta del chat. |
| `src/legacy/chat.html`, `chat.css`, `chat.js` | Markup, estilo y lógica de la sala P2P. PeerJS se empaqueta como dependencia npm. |
| `explanations.html` | Shell SPA de la ruta de explicaciones. |
| `src/legacy/explanations.html`, `explanations.css` | Explicaciones técnicas visibles para los usuarios. |
| `vite.config.ts` | Plugin Vue, base de despliegue y generación de shells HTML para abrir directamente las rutas SPA. |
| `tsconfig.json` | Comprobación TypeScript estricta de `src/` y la configuración de Vite. |
| `.github/workflows/deploy.yml` | Validación de PR y publicación del build a `gh-pages`. |

## Funcionalidad existente

### Pong

Canvas 2D con bucle de animación, rebotes, puntuación y dificultad progresiva. Permite jugar contra IA, dos jugadores en el mismo dispositivo o en línea. En modo en línea, PeerJS establece la conexión WebRTC; el anfitrión autoritativo comparte el estado y el invitado sincroniza su juego. Los controles admiten teclado y pantalla táctil.

### Breakout

Canvas 2D con nivel configurable (filas, columnas, velocidad, tamaño de pala y potenciadores), colisiones entre pelota, bloques y pala, puntuación y vidas. Incluye teclado y controles táctiles.

### Buscaminas

Tablero HTML/CSS Grid con dificultad predefinida o personalizada. Las minas se colocan al iniciar para garantizar que la primera casilla sea segura. Revelar una casilla vacía propaga la apertura a sus vecinas; el clic derecho marca banderas. Muestra minas restantes y tiempo.

### Snake

Canvas 2D y movimiento por cuadrícula. Permite configurar velocidad, tamaño del tablero y colisión con los muros. Crece al comer, detecta colisiones con su propio cuerpo y acepta flechas, WASD y controles táctiles.

### Space Invaders

Juego Canvas con oleadas de enemigos, puntuación, nivel, vidas, disparos y controles de teclado/táctiles.

### Chat

Sala PeerJS abierta sin cuenta ni backend propio. El primer participante que registra el ID fijo de sala actúa como anfitrión; retransmite mensajes y conserva hasta 80 mensajes en memoria. Si el anfitrión se marcha, los clientes pueden intentar tomar el relevo. Los mensajes no son persistentes y no hay autenticación.

### Explicaciones y estilos comunes

`explanations.html` describe las técnicas de renderizado, física, controles y topología P2P. `shared/retro-pages.css` da formato común a páginas individuales; `shared/main-styles.css` se reserva para el menú principal.

## Build y rutas

Vue Router controla la navegación y el historial del navegador. Se conservan las URLs públicas `/chat.html`, `/explanations.html` y `/games/<juego>/index.html`; cada URL tiene un shell HTML generado desde `index.html`, de modo que abrir o recargar directamente una ruta carga la SPA. La ruta renderiza `HomePage.vue` o `LegacyPage.vue`; esta última conserva la interfaz existente y carga una sola vez el motor JavaScript correspondiente. `KeepAlive` mantiene su estado al ir Atrás/Adelante. Los eventos de ciclo de vida incluyen la ruta que los originó, así cada motor pausa/reanuda solo su propio bucle o temporizador; los estilos de cada página se retiran para no contaminar las otras vistas.

El chequeo `vue-tsc` cubre estrictamente el código de `src/` y `vite.config.ts`; no implica que la lógica heredada de los juegos esté tipada. Los motores continúan en JavaScript y se documentan como tales.

En Actions, `base` se deriva del nombre del repositorio para que los recursos y la navegación funcionen en la URL de proyecto (`/<repositorio>/`) o en la raíz de un sitio de usuario. Para probar rutas localmente, usa `npm run dev` o `npm run preview`, no abras directamente el HTML como archivo local.

## Convenciones para evitar duplicaciones

1. Busca primero en este inventario y en `explanations.html` antes de implementar una función ya disponible.
2. Conserva la separación de estilos globales, estilos retro comunes y estilos de juego.
3. Usa Vue Router para enlaces internos, no `location.href`; añade cada nueva URL profunda a `spaPages` y `src/router.ts`.
4. No dupliques la lógica de Pong: `game.js` en la raíz es un archivo histórico idéntico a `games/pong/game.js` y no se usa como entrada.
5. Si se migra un juego, conserva su página y sus controles hasta probar equivalencia; entonces documenta el nuevo módulo y elimina la correspondiente vista heredada.

## Límites conocidos

- No hay suite automatizada de pruebas de juego; `typecheck` valida la parte TypeScript y `build` valida entradas y recursos.
- Chat y Pong en línea dependen de la disponibilidad del servidor de PeerJS y de conectividad WebRTC.
- El chat no autentica usuarios ni conserva mensajes después de desconectarse todos los participantes.
