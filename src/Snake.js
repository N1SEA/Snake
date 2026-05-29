import { COLS, ROWS, DIR, D_DELTA, D_OPP } from './config.js';

export class Snake {
  constructor() {
    this.reset();
  }

  reset() {
    const cx = Math.floor(COLS / 2);
    const cy = Math.floor(ROWS / 2);
    this.body = [{ x: cx, y: cy }, { x: cx - 1, y: cy }, { x: cx - 2, y: cy }];
    this.dir = DIR.RIGHT;
    this._next = DIR.RIGHT;
    this._grow = false;
  }

  get head() { return this.body[0]; }

  steer(d) {
    if (D_OPP[d] !== this._next) this._next = d;
  }

  step() {
    this.dir = this._next;
    const d = D_DELTA[this.dir];
    this.body.unshift({ x: this.head.x + d.x, y: this.head.y + d.y });
    if (!this._grow) this.body.pop();
    this._grow = false;
  }

  grow() { this._grow = true; }

  teleport(x, y) {
    this.body[0] = { x, y };
    this._next = this.dir;
  }

  snapToField() {
    const h = this.head;
    h.x = Math.max(0, Math.min(COLS - 1, h.x));
    h.y = Math.max(0, Math.min(ROWS - 1, h.y));
  }

  wrap() {
    const h = this.head;
    h.x = (h.x + COLS) % COLS;
    h.y = (h.y + ROWS) % ROWS;
  }

  occupies(x, y) { return this.body.some(c => c.x === x && c.y === y); }
  hitWall() { const h = this.head; return h.x < 0 || h.x >= COLS || h.y < 0 || h.y >= ROWS; }
  hitSelf() { const h = this.head; return this.body.slice(1).some(c => c.x === h.x && c.y === h.y); }
}
