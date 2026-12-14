import chatHtml from './legacy/chat.html?raw';
import explanationsHtml from './legacy/explanations.html?raw';
import breakoutHtml from './legacy/games/breakout.html?raw';
import minesweeperHtml from './legacy/games/minesweeper.html?raw';
import pongHtml from './legacy/games/pong.html?raw';
import snakeHtml from './legacy/games/snake.html?raw';
import spaceInvadersHtml from './legacy/games/spaceinvaders.html?raw';
import chatStyles from '../chat.css?inline';
import explanationsStyles from '../explanations.css?inline';
import breakoutStyles from '../games/breakout/style.css?inline';
import minesweeperStyles from '../games/minesweeper/style.css?inline';
import pongStyles from '../games/pong/style.css?inline';
import snakeStyles from '../games/snake/style.css?inline';
import spaceInvadersStyles from '../games/spaceinvaders/style.css?inline';
import retroStyles from '../shared/retro-pages.css?inline';

export interface LegacyPageDefinition {
  html: string;
  styles: string[];
  load: () => Promise<unknown>;
  title: string;
}

export const legacyPages: Record<string, LegacyPageDefinition> = {
  '/chat.html': {
    html: chatHtml,
    styles: [retroStyles, chatStyles],
    load: () => import('../chat.js'),
    title: 'Chat – Juegos Clásicos & Más'
  },
  '/explanations.html': {
    html: explanationsHtml,
    styles: [retroStyles, explanationsStyles],
    load: async () => undefined,
    title: 'Explicaciones – Juegos Clásicos & Más'
  },
  '/games/pong/index.html': {
    html: pongHtml,
    styles: [retroStyles, pongStyles],
    load: () => import('../games/pong/game.js'),
    title: 'Pong Game'
  },
  '/games/breakout/index.html': {
    html: breakoutHtml,
    styles: [retroStyles, breakoutStyles],
    load: () => import('../games/breakout/game.js'),
    title: 'Breakout Game'
  },
  '/games/minesweeper/index.html': {
    html: minesweeperHtml,
    styles: [retroStyles, minesweeperStyles],
    load: () => import('../games/minesweeper/game.js'),
    title: 'Buscaminas'
  },
  '/games/snake/index.html': {
    html: snakeHtml,
    styles: [retroStyles, snakeStyles],
    load: () => import('../games/snake/game.js'),
    title: 'Snake Game'
  },
  '/games/spaceinvaders/index.html': {
    html: spaceInvadersHtml,
    styles: [retroStyles, spaceInvadersStyles],
    load: () => import('../games/spaceinvaders/game.js'),
    title: 'Space Invaders'
  }
};
