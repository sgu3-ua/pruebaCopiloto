import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';
import vue from '@vitejs/plugin-vue';
import { defineConfig } from 'vite';

const root = fileURLToPath(new URL('.', import.meta.url));
const repository = process.env.GITHUB_REPOSITORY?.split('/');
const owner = repository?.[0];
const repositoryName = repository?.[1];
const isUserSite = Boolean(owner && repositoryName === `${owner}.github.io`);
const base =
  process.env.GITHUB_ACTIONS === 'true' && repositoryName && !isUserSite
    ? `/${repositoryName}/`
    : '/';

export default defineConfig({
  base,
  plugins: [vue()],
  build: {
    rollupOptions: {
      input: {
        index: resolve(root, 'index.html'),
        chat: resolve(root, 'chat.html'),
        explanations: resolve(root, 'explanations.html'),
        pong: resolve(root, 'games/pong/index.html'),
        breakout: resolve(root, 'games/breakout/index.html'),
        minesweeper: resolve(root, 'games/minesweeper/index.html'),
        snake: resolve(root, 'games/snake/index.html'),
        spaceinvaders: resolve(root, 'games/spaceinvaders/index.html')
      }
    }
  }
});
