import { freeCell } from './utils.js';

export class Food {
  constructor() { this.pos = null; }

  spawn(blocked) {
    this.pos = freeCell(blocked);
  }
}
