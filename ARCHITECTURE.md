# Arquitectura e inventario funcional

## Estructura

| Ruta | Responsabilidad |
| --- | --- |
| `index.html` | Documento de entrada; monta la aplicación Vue. |
| `src/main.ts` | Crea y monta Vue e importa los estilos globales. |
| `src/App.vue` | Menú arcade, enlaces a todas las funciones y aviso descartable durante la sesión. Usa la base pública de Vite para navegar en GitHub Pages. |
| `shared/main-styles.css` | Estilos del menú, cuadrícula de juegos, aviso y diseño adaptable. |
| `shared/retro-pages.css` | Estilos comunes de las páginas de juego y utilidades. |
| `games/<juego>/index.html` | Interfaz y controles de cada juego. |
| `games/<juego>/game.js` | Lógica interactiva del juego indicado. |
| `games/<juego>/style.css` | Estilos específicos del juego. |
| `chat.html`, `chat.css`, `chat.js` | Interfaz, estilo y sala de chat P2P. |
| `explanations.html`, `explanations.css` | Explicaciones técnicas visibles para los usuarios. |
| `vite.config.ts` | Plugin Vue, base de despliegue y entradas HTML multipágina. |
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

Vite mantiene las páginas HTML individuales como entradas del build, para no alterar su DOM ni las interacciones de los juegos. Los scripts de esas páginas se cargan como módulos, lo que permite que Vite los incluya en `dist/`. La aplicación Vue se usa en el menú principal; el resto de páginas aún no son componentes Vue y los juegos siguen en JavaScript. El chequeo `vue-tsc` cubre estrictamente el código de `src/` y `vite.config.ts`; no implica que la lógica heredada de los juegos esté tipada.

En Actions, `base` se deriva del nombre del repositorio para que los recursos y la navegación funcionen en la URL de proyecto (`/<repositorio>/`) o en la raíz de un sitio de usuario. Para probar rutas localmente, usa `npm run dev` o `npm run preview`, no abras directamente el HTML como archivo local.

## Convenciones para evitar duplicaciones

1. Busca primero en este inventario y en `explanations.html` antes de implementar una función ya disponible.
2. Conserva la separación de estilos globales, estilos retro comunes y estilos de juego.
3. Usa rutas relativas en páginas multipágina; solo la entrada Vue debe construir enlaces con `BASE_URL`.
4. No dupliques la lógica de Pong: `game.js` en la raíz es un archivo histórico idéntico a `games/pong/game.js` y no se usa como entrada.
5. Si se migra un juego, conserva su página y sus controles hasta probar equivalencia; entonces documenta el nuevo módulo y actualiza la entrada de Vite.

## Límites conocidos

- No hay suite automatizada de pruebas de juego; `typecheck` valida la parte TypeScript y `build` valida entradas y recursos.
- Chat y Pong en línea dependen de la disponibilidad del servidor de PeerJS y de conectividad WebRTC.
- El chat no autentica usuarios ni conserva mensajes después de desconectarse todos los participantes.
