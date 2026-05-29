import { BaseMode } from './BaseMode.js';

export class ClassicMode extends BaseMode {
  onStart(game) {
    game.food.spawn(this.blocked(game));
  }

  checkDeath(snake) {
    return snake.hitWall() || snake.hitSelf();
  }

  foodAt(game) {
    const h = game.snake.head;
    return game.food.pos && h.x === game.food.pos.x && h.y === game.food.pos.y ? 'food' : null;
  }

  onEat(game) {
    game.snake.grow();
    game.score++;
    game.food.spawn(this.blocked(game));
  }
}
