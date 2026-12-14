<script setup lang="ts">
import { onActivated, onDeactivated, onMounted, onUnmounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import mainStyles from '../../shared/main-styles.css?inline';

const noticeKey = 'arcade-copilot-notice-dismissed';
const isNoticeDismissed = ref(false);
const router = useRouter();
let styleElement: HTMLStyleElement | null = null;

function activate(): void {
  document.title = 'Juegos Clásicos & Más';
  document.body.classList.add('home-page');
  if (!styleElement) {
    styleElement = document.createElement('style');
    styleElement.dataset.pageStyles = 'home';
    styleElement.textContent = mainStyles;
  }
  if (!styleElement.isConnected) document.head.append(styleElement);
  document.addEventListener('keydown', onKeydown);
}

function deactivate(): void {
  document.body.classList.remove('home-page');
  styleElement?.remove();
  document.removeEventListener('keydown', onKeydown);
}

function openPage(path: string): void {
  void router.push(path);
}

function dismissNotice(): void {
  isNoticeDismissed.value = true;
  try {
    sessionStorage.setItem(noticeKey, 'true');
  } catch (error) {
    console.warn('No se pudo guardar el estado del aviso:', error);
  }
}

function onKeydown(event: KeyboardEvent): void {
  if (event.key === 'Escape' && !isNoticeDismissed.value) {
    dismissNotice();
  }
}

onMounted(() => {
  try {
    isNoticeDismissed.value = sessionStorage.getItem(noticeKey) === 'true';
  } catch (error) {
    console.warn('No se pudo leer el estado del aviso:', error);
  }
  activate();
});

onActivated(activate);
onDeactivated(deactivate);
onUnmounted(() => {
  deactivate();
});
</script>

<template>
  <div class="home-page-view">
    <main id="mainMenu">
      <header class="arcade-header">
        <p class="eyebrow">★ SALÓN ARCADE ★</p>
        <h1>JUEGOS CLÁSICOS <span>&amp; MÁS</span></h1>
        <p class="insert-coin">INSERT COIN TO PLAY</p>
      </header>

      <h2 class="section-title"><span>01</span> JUEGOS</h2>
      <div class="game-grid">
        <button class="game-btn" type="button" @click="openPage('/games/pong/index.html')">
          <span class="game-title">PONG</span>
          <span class="game-desc">Juego clásico de ping pong</span>
        </button>
        <button class="game-btn" type="button" @click="openPage('/games/breakout/index.html')">
          <span class="game-title">BREAKOUT</span>
          <span class="game-desc">Rompe todos los bloques</span>
        </button>
        <button class="game-btn" type="button" @click="openPage('/games/minesweeper/index.html')">
          <span class="game-title">BUSCAMINAS</span>
          <span class="game-desc">Encuentra todas las minas</span>
        </button>
        <button class="game-btn" type="button" @click="openPage('/games/snake/index.html')">
          <span class="game-title">SNAKE</span>
          <span class="game-desc">Come y crece sin chocarte</span>
        </button>
        <button class="game-btn" type="button" @click="openPage('/games/spaceinvaders/index.html')">
          <span class="game-title">SPACE INVADERS</span>
          <span class="game-desc">Defiende la Tierra de los aliens</span>
        </button>
      </div>

      <h2 class="section-title"><span>02</span> MÁS FUNCIONES</h2>
      <div class="game-grid extras-grid">
        <button class="extra-btn" type="button" @click="openPage('/explanations.html')">
          <span class="game-title">📖 EXPLICACIONES</span>
          <span class="game-desc">Cómo se han hecho los juegos</span>
        </button>
        <button class="extra-btn" type="button" @click="openPage('/chat.html')">
          <span class="game-title">💬 CHAT</span>
          <span class="game-desc">Chat abierto y compartido</span>
        </button>
      </div>
    </main>

    <div
      v-if="!isNoticeDismissed"
      class="notice-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="noticeTitle"
    >
      <button class="notice-card" type="button" aria-label="Cerrar aviso" @click="dismissNotice">
        <span class="notice-icon" aria-hidden="true">!</span>
        <span class="notice-kicker">AVISO DEL SISTEMA</span>
        <strong id="noticeTitle">
          Esta página se utiliza para realizar pruebas con el agente GitHub Copilot
        </strong>
        <span class="notice-hint">PULSA PARA CONTINUAR</span>
      </button>
    </div>
  </div>
</template>
