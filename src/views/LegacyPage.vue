<script setup lang="ts">
import { nextTick, onActivated, onDeactivated, onMounted, onUnmounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import { legacyPages } from '../legacyPages';

const props = defineProps<{ pagePath: string }>();
const pageRoot = ref<HTMLElement | null>(null);
const router = useRouter();
const styleElements: HTMLStyleElement[] = [];
let isReady = false;
let isActive = true;
let originalTitle = '';

const page = legacyPages[props.pagePath];

function setPageStyles(): void {
  document.body.classList.add('retro-page');
  document.body.classList.remove('home-page');
  page.styles.forEach((css, index) => {
    let style = styleElements[index];
    if (!style) {
      style = document.createElement('style');
      style.dataset.pageStyles = `${props.pagePath}:${index}`;
      style.textContent = css;
      styleElements[index] = style;
    }
    if (!style.isConnected) document.head.append(style);
  });
  document.title = page.title;
}

function clearPageStyles(): void {
  document.body.classList.remove('retro-page');
  styleElements.forEach((style) => style.remove());
}

function notifyGameVisibility(visible: boolean): void {
  if (!isReady) return;
  document.dispatchEvent(
    new CustomEvent(visible ? 'arcade:page-show' : 'arcade:page-hide', {
      detail: { pagePath: props.pagePath }
    })
  );
}

function onLegacyClick(event: MouseEvent): void {
  if (!(event.target instanceof Element)) return;
  const control = event.target.closest<HTMLElement>('[data-router-href]');
  const href = control?.dataset.routerHref;
  if (!href) return;

  const destination = new URL(href, window.location.href);
  if (destination.origin !== window.location.origin) return;

  event.preventDefault();
  const base = import.meta.env.BASE_URL;
  const routePath = destination.pathname.startsWith(base)
    ? `/${destination.pathname.slice(base.length)}`
    : destination.pathname;
  void router.push(routePath || '/');
}

async function mountLegacyPage(): Promise<void> {
  if (!pageRoot.value) return;
  const parsed = new DOMParser().parseFromString(page.html, 'text/html');
  parsed.body.querySelectorAll('script').forEach((script) => script.remove());
  parsed.body.querySelectorAll<HTMLElement>('[onclick]').forEach((element) => {
    const handler = element.getAttribute('onclick') ?? '';
    const destination = handler.match(/location\.href\s*=\s*['"]([^'"]+)['"]/);
    if (destination) {
      element.dataset.routerHref = destination[1];
      element.removeAttribute('onclick');
    }
  });
  pageRoot.value.replaceChildren(...Array.from(parsed.body.childNodes));
  pageRoot.value.addEventListener('click', onLegacyClick);
  setPageStyles();
  await nextTick();

  try {
    await page.load();
    isReady = true;
    if (isActive) notifyGameVisibility(true);
  } catch (error) {
    console.error(`No se pudo iniciar la página "${page.title}":`, error);
    const message = document.createElement('p');
    message.className = 'page-load-error';
    message.setAttribute('role', 'alert');
    message.textContent =
      'No se pudo cargar esta página. Vuelve al menú e inténtalo de nuevo.';
    pageRoot.value.append(message);
  }
}

onMounted(() => {
  originalTitle = document.title;
  void mountLegacyPage();
});

onActivated(() => {
  isActive = true;
  setPageStyles();
  notifyGameVisibility(true);
});

onDeactivated(() => {
  isActive = false;
  notifyGameVisibility(false);
  clearPageStyles();
});

onUnmounted(() => {
  notifyGameVisibility(false);
  pageRoot.value?.removeEventListener('click', onLegacyClick);
  clearPageStyles();
  document.title = originalTitle;
});
</script>

<template>
  <main ref="pageRoot" class="legacy-page" />
</template>

<style>
.legacy-page {
  min-height: 100vh;
}

.page-load-error {
  margin: 2rem auto;
  max-width: 40rem;
  padding: 1rem;
  color: #fff;
  background: #8b1e1e;
  text-align: center;
}
</style>
