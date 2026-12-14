import { fileURLToPath } from 'node:url';
import { copyFile, mkdir } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import vue from '@vitejs/plugin-vue';
import { defineConfig, type Plugin } from 'vite';

const root = fileURLToPath(new URL('.', import.meta.url));
const repository = process.env.GITHUB_REPOSITORY?.split('/');
const owner = repository?.[0];
const repositoryName = repository?.[1];
const isUserSite = Boolean(owner && repositoryName === `${owner}.github.io`);
const base =
  process.env.GITHUB_ACTIONS === 'true' && repositoryName && !isUserSite
    ? `/${repositoryName}/`
    : '/';

const spaPages = [
  'chat.html',
  'explanations.html',
  'games/pong/index.html',
  'games/breakout/index.html',
  'games/minesweeper/index.html',
  'games/snake/index.html',
  'games/spaceinvaders/index.html'
];

function emitSpaEntries(): Plugin {
  return {
    name: 'emit-spa-entries',
    async writeBundle(options) {
      const outputDirectory = resolve(root, options.dir ?? 'dist');
      await Promise.all(
        spaPages.map(async (page) => {
          const output = resolve(outputDirectory, page);
          await mkdir(dirname(output), { recursive: true });
          await copyFile(resolve(outputDirectory, 'index.html'), output);
        })
      );
    }
  };
}

export default defineConfig({
  base,
  plugins: [vue(), emitSpaEntries()],
  build: {
    rollupOptions: {
      input: resolve(root, 'index.html')
    }
  }
});
