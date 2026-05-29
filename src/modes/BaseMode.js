export class BaseMode {
  constructor() { this.walls = []; }

  blocked(game) {
    return (x, y) => game.snake.occupies(x, y) || this.walls.some(w => w.x === x && w.y === y);
  }

  getExtraFood() { return null; }
  onStart(game) {}
  onTick(game) {}
  checkDeath(snake) { return false; }
  foodAt(game) { return null; }
  onEat(game, type) {}
}
