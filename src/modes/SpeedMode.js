import { BASE_MS } from '../config.js';
import { ClassicMode } from './ClassicMode.js';

export class SpeedMode extends ClassicMode {
  onStart(game) {
    this._iv = BASE_MS;
    game.food.spawn(this.blocked(game));
  }

  onEat(game) {
    game.snake.grow();
    game.score++;
    this._iv = Math.max(40, this._iv * 0.9);
    game.setTickMs(this._iv);
    game.food.spawn(this.blocked(game));
  }
}
