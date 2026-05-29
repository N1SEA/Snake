import { ClassicMode } from './ClassicMode.js';
import { freeCell } from '../utils.js';

export class WallsMode extends ClassicMode {
  onStart(game) {
    game.food.spawn(this.blocked(game));
  }

  checkDeath(snake) {
    const h = snake.head;
    return super.checkDeath(snake) || this.walls.some(w => w.x === h.x && w.y === h.y);
  }

  onEat(game) {
    game.snake.grow();
    game.score++;
    const bl = this.blocked(game);
    const wall = freeCell(bl);
    if (wall) this.walls.push(wall);
    game.food.spawn(this.blocked(game));
  }
}
