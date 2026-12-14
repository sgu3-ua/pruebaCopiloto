<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue';
import { RouterView, useRouter } from 'vue-router';

const router = useRouter();

function navigateHome(): void {
  void router.push('/index.html');
}

onMounted(() => document.addEventListener('arcade:navigate-home', navigateHome));
onUnmounted(() => document.removeEventListener('arcade:navigate-home', navigateHome));
</script>

<template>
  <RouterView v-slot="{ Component, route }">
    <Transition name="page" mode="out-in">
      <KeepAlive>
        <component :is="Component" :key="route.fullPath" />
      </KeepAlive>
    </Transition>
  </RouterView>
</template>

<style>
#app {
  min-height: 100vh;
}

.page-enter-active,
.page-leave-active {
  transition: opacity 120ms ease;
}

.page-enter-from,
.page-leave-to {
  opacity: 0;
}

@media (prefers-reduced-motion: reduce) {
  .page-enter-active,
  .page-leave-active {
    transition: none;
  }
}
</style>
