// src/main.ts
import { Application } from 'pixi.js';
import { GameController } from './controller/GameController';

async function init() {
  const app = new Application();
  await app.init({
    width: window.innerWidth,
    height: window.innerHeight,
    backgroundColor: 0x000000,
  });
  document.getElementById('game')?.appendChild(app.canvas);

  new GameController(app);
}

init();
