import { ClassicMode } from './ClassicMode.js';

export class GodMode extends ClassicMode {
  checkDeath() { return false; }

  onTick(game) {
    game.snake.wrap();
  }
}
