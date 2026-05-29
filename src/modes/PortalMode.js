import { Food } from '../Food.js';
import { ClassicMode } from './ClassicMode.js';

export class PortalMode extends ClassicMode {
  constructor() {
    super();
    this.food2 = null;
  }

  getExtraFood() { return this.food2; }

  onStart(game) {
    this.food2 = new Food();
    this._spawnPair(game);
  }

  _spawnPair(game) {
    game.food.spawn(this.blocked(game));
    this.food2.spawn((x, y) =>
      this.blocked(game)(x, y) ||
      (game.food.pos && game.food.pos.x === x && game.food.pos.y === y)
    );
  }

  foodAt(game) {
    const h = game.snake.head;
    if (game.food.pos && h.x === game.food.pos.x && h.y === game.food.pos.y) return 'food1';
    if (this.food2.pos && h.x === this.food2.pos.x && h.y === this.food2.pos.y) return 'food2';
    return null;
  }

  onEat(game, which) {
    game.snake.grow();
    game.score++;
    const dest = which === 'food1' ? { ...this.food2.pos } : { ...game.food.pos };
    game.snake.teleport(dest.x, dest.y);
    this._spawnPair(game);
  }
}
