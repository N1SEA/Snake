import { CANVAS_W, CANVAS_H } from './config.js';
import { Game } from './Game.js';
import { Renderer } from './Renderer.js';
import { GUI } from './GUI.js';

window.addEventListener('load', () => {
  const app = new PIXI.Application({
    width: CANVAS_W,
    height: CANVAS_H,
    backgroundColor: 0x1a1a2e,
    antialias: false,
    resolution: 1,
  });
  document.body.appendChild(app.view);

  const game = new Game();
  const renderer = new Renderer(app.stage);
  const gui = new GUI(app.stage, {
    play: () => game.start(),
    returnToMenu: () => game.returnToMenu(),
    selectMode: (i) => game.selectMode(i),
    exit: () => { try { window.close(); } catch (_) {} },
  });

  app.ticker.add(() => {
    game.tick(app.ticker.deltaMS);
    renderer.draw(game);
    gui.sync({ state: game.state, score: game.score, bestScore: game.bestScore });
  });
});
