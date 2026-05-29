import { BASE_MS, STATE, DIR } from './config.js';
import { Snake } from './Snake.js';
import { Food } from './Food.js';
import { ClassicMode, GodMode, WallsMode, PortalMode, SpeedMode } from './modes/index.js';

const MODE_CLASSES = [ClassicMode, GodMode, WallsMode, PortalMode, SpeedMode];
const LS_KEY = 'snakeBestScore';
const KEY_DIR = {
  ArrowUp: DIR.UP, ArrowDown: DIR.DOWN,
  ArrowLeft: DIR.LEFT, ArrowRight: DIR.RIGHT,
};

export class Game {
  constructor() {
    this.state = STATE.MENU;
    this.score = 0;
    this.bestScore = parseInt(localStorage.getItem(LS_KEY) || '0', 10);
    this.selectedMode = 0;
    this.tickMs = BASE_MS;
    this._accum = 0;
    this._gameOverTimer = 0;

    this.snake = null;
    this.food = null;
    this.mode = null;

    this._onKey = e => {
      if (this.state !== STATE.PLAYING) return;
      if (KEY_DIR[e.key] !== undefined) {
        this.snake.steer(KEY_DIR[e.key]);
        e.preventDefault();
      }
    };
    window.addEventListener('keydown', this._onKey);
  }

  destroy() {
    window.removeEventListener('keydown', this._onKey);
  }

  start() {
    this.score = 0;
    this.tickMs = BASE_MS;
    this._accum = 0;
    this.snake = new Snake();
    this.food = new Food();
    this.mode = new MODE_CLASSES[this.selectedMode]();
    this.mode.onStart(this);
    this.state = STATE.PLAYING;
  }

  selectMode(i) {
    this.selectedMode = i;
  }

  setTickMs(ms) {
    this.tickMs = ms;
  }

  returnToMenu() {
    if (this.score > this.bestScore) {
      this.bestScore = this.score;
      localStorage.setItem(LS_KEY, String(this.bestScore));
    }
    this.state = STATE.MENU;
  }

  tick(ms) {
    if (this.state === STATE.GAME_OVER) {
      this._gameOverTimer += Math.min(ms, 100);
      if (this._gameOverTimer >= 1500) this.returnToMenu();
      return;
    }
    if (this.state !== STATE.PLAYING) return;
    this._accum += Math.min(ms, this.tickMs * 2);
    while (this._accum >= this.tickMs) {
      this._accum -= this.tickMs;
      this._step();
      if (this.state !== STATE.PLAYING) break;
    }
  }

  _step() {
    this.snake.step();
    this.mode.onTick(this);
    if (this.mode.checkDeath(this.snake)) { this.snake.snapToField(); this._onDeath(); return; }
    const eaten = this.mode.foodAt(this);
    if (eaten) this.mode.onEat(this, eaten);
  }

  _onDeath() {
    this.state = STATE.GAME_OVER;
    this._gameOverTimer = 0;
  }
}
