import { BORDER, CELL, FIELD_W, FIELD_H, CANVAS_H, CLR, STATE } from './config.js';

const BRICK_GAP = 0.5;
const BRICK_SIZE = CELL - BRICK_GAP * 2;
const BRICK_COLS = (BORDER + FIELD_W + BORDER) / CELL;
const BRICK_ROWS = FIELD_H / CELL;

const CELL_SIZE = CELL - 2;

export class Renderer {
  constructor(stage) {
    this._field = new PIXI.Graphics();
    this._objs = new PIXI.Graphics();
    this._overlay = this._createOverlay();

    stage.addChild(this._field);
    stage.addChild(this._objs);
    stage.addChild(this._overlay);

    this._drawField();
  }

  _drawField() {
    const f = this._field;
    const TOTAL_W = BORDER + FIELD_W + BORDER;

    f.beginFill(CLR.BORDER_DARK).drawRect(0, 0, TOTAL_W, CANVAS_H).endFill();
    f.beginFill(CLR.FIELD).drawRect(BORDER, BORDER, FIELD_W, FIELD_H).endFill();

    f.beginFill(CLR.BORDER);
    for (let x = 0; x < BRICK_COLS; x++) {
      f.drawRect(x * CELL + BRICK_GAP, BRICK_GAP, BRICK_SIZE, BRICK_SIZE);
      f.drawRect(x * CELL + BRICK_GAP, (BRICK_ROWS + 1) * CELL + BRICK_GAP, BRICK_SIZE, BRICK_SIZE);
    }
    for (let y = 1; y <= BRICK_ROWS; y++) {
      f.drawRect(BRICK_GAP, y * CELL + BRICK_GAP, BRICK_SIZE, BRICK_SIZE);
      f.drawRect((BRICK_COLS - 1) * CELL + BRICK_GAP, y * CELL + BRICK_GAP, BRICK_SIZE, BRICK_SIZE);
    }
    f.endFill();
  }

  _createOverlay() {
    const container = new PIXI.Container();
    container.visible = false;

    const fieldCenterX = BORDER + FIELD_W / 2;
    const fieldCenterY = CANVAS_H / 2;

    const bg = new PIXI.Graphics();
    bg.beginFill(0x000000, 0.55).drawRoundedRect(-160, -42, 320, 84, 10).endFill();
    bg.x = fieldCenterX;
    bg.y = fieldCenterY;
    container.addChild(bg);

    const text = new PIXI.Text('GAME OVER', {
      fontFamily: 'Arial, sans-serif',
      fontSize: 46,
      fontWeight: 'bold',
      fill: 0xff4444,
      stroke: 0x000000,
      strokeThickness: 5,
    });
    text.anchor.set(0.5);
    text.x = fieldCenterX;
    text.y = fieldCenterY;
    container.addChild(text);

    return container;
  }

  _px(v) { return BORDER + v * CELL + 1; }

  _cell(g, x, y) {
    g.drawRect(this._px(x), this._px(y), CELL_SIZE, CELL_SIZE);
  }

  draw(game) {
    const g = this._objs;
    g.clear();

    const showObjects = game.state === STATE.PLAYING || game.state === STATE.GAME_OVER;
    this._overlay.visible = game.state === STATE.GAME_OVER;

    if (!showObjects) return;

    if (game.mode.walls.length) {
      g.beginFill(CLR.WALL);
      game.mode.walls.forEach(w => this._cell(g, w.x, w.y));
      g.endFill();
    }

    if (game.food.pos) {
      g.beginFill(CLR.FOOD);
      this._cell(g, game.food.pos.x, game.food.pos.y);
      g.endFill();
    }

    const extra = game.mode.getExtraFood();
    if (extra?.pos) {
      g.beginFill(CLR.FOOD2);
      this._cell(g, extra.pos.x, extra.pos.y);
      g.endFill();
    }

    game.snake.body.forEach((c, i) => {
      g.beginFill(i === 0 ? CLR.HEAD : CLR.BODY);
      this._cell(g, c.x, c.y);
      g.endFill();
    });
  }
}
