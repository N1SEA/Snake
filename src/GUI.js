import { GUI_W, CANVAS_W, CANVAS_H, CLR, MODES, STATE } from './config.js';

const BTN_W = 126;
const BTN_H = 68;
const BTN_GAP = 18;
const ROW_H = 62;
const ROW_BEST_Y = 100;
const ROW_SCORE_Y = 185;
const RADIO_Y = 268;
const RADIO_ROW_H = 52;

export class GUI {
  constructor(stage, actions) {
    this._actions = actions;
    this._isPlaying = false;

    this.container = new PIXI.Container();
    this.container.x = CANVAS_W - GUI_W;
    stage.addChild(this.container);

    this._build();
  }

  _style(size, color, bold) {
    return {
      fontFamily: 'Times New Roman, serif',
      fontSize: size,
      fontWeight: bold ? 'bold' : 'normal',
      fill: color || CLR.TEXT,
    };
  }

  _build() {
    const C = this.container;

    const bg = new PIXI.Graphics();
    bg.beginFill(CLR.GUI).drawRect(0, 0, GUI_W, CANVAS_H).endFill();
    C.addChild(bg);

    const title = new PIXI.Text('Snake Game', this._style(48, CLR.TITLE, true));
    title.x = Math.round((GUI_W - title.width) / 2);
    title.y = 22;
    C.addChild(title);

    this._bestVal = this._buildRow(C, ROW_BEST_Y, 'Best Score :', 0x075E6C);
    this._scoreVal = this._buildRow(C, ROW_SCORE_Y, 'Current Score :', CLR.GUI_DARK);

    this._radioWrap = new PIXI.Container();
    this._radioWrap.y = RADIO_Y;
    const radioBg = new PIXI.Graphics();
    radioBg.beginFill(0x195756).drawRect(0, 0, GUI_W, MODES.length * RADIO_ROW_H).endFill();
    this._radioWrap.addChild(radioBg);
    this._radios = MODES.map((name, i) => this._buildRadio(name, i));
    this._radios.forEach(r => this._radioWrap.addChild(r.root));
    C.addChild(this._radioWrap);

    this._buildButtons(C);
  }

  _buildRow(container, y, label, color) {
    const bg = new PIXI.Graphics();
    bg.beginFill(color).drawRect(0, y, GUI_W, ROW_H).endFill();
    container.addChild(bg);

    const lbl = new PIXI.Text(label, this._style(28));
    lbl.x = 14;
    lbl.y = y + Math.round((ROW_H - lbl.height) / 2);
    container.addChild(lbl);

    const val = new PIXI.Text('0', this._style(28, CLR.TEXT, true));
    val.x = GUI_W - 14 - val.width;
    val.y = y + Math.round((ROW_H - val.height) / 2);
    container.addChild(val);

    return val;
  }

  _buildRadio(name, i) {
    const root = new PIXI.Container();
    root.y = i * RADIO_ROW_H;
    root.interactive = true;
    root.cursor = 'pointer';
    root.on('pointerdown', () => {
      if (!this._isPlaying) this._selectMode(i);
    });

    const box = new PIXI.Graphics();
    this._drawBox(box, i === 0);
    box.x = 16;
    box.y = Math.round((RADIO_ROW_H - 26) / 2);
    root.addChild(box);

    const lbl = new PIXI.Text(name, this._style(24));
    lbl.x = 56;
    lbl.y = Math.round((RADIO_ROW_H - lbl.height) / 2);
    root.addChild(lbl);

    return { root, box };
  }

  _drawBox(g, checked) {
    g.clear();
    g.lineStyle(2, checked ? 0x1565C0 : 0x888888);
    g.beginFill(checked ? 0x2196F3 : 0xffffff);
    g.drawRect(0, 0, 26, 26);
    g.endFill();
    if (checked) {
      g.lineStyle(3, 0xffffff);
      g.moveTo(4, 13).lineTo(11, 20).lineTo(22, 6);
    }
  }

  _selectMode(i) {
    this._actions.selectMode(i);
    this._radios.forEach((r, idx) => this._drawBox(r.box, idx === i));
  }

  _buildButtons(container) {
    const totalW = BTN_W * 2 + BTN_GAP;
    const startX = Math.round((GUI_W - totalW) / 2);
    const y = CANVAS_H - 90;

    this._menuBtns = new PIXI.Container();
    this._menuBtns.y = y;
    const playBtn = this._btn('Play', () => this._actions.play());
    playBtn.x = startX;
    const exitBtn = this._btn('Exit', () => this._actions.exit());
    exitBtn.x = startX + BTN_W + BTN_GAP;
    this._menuBtns.addChild(playBtn, exitBtn);
    container.addChild(this._menuBtns);

    this._playBtns = new PIXI.Container();
    this._playBtns.y = y;
    const menuBtn = this._btn('Menu', () => this._actions.returnToMenu());
    menuBtn.x = Math.round((GUI_W - BTN_W) / 2);
    this._playBtns.addChild(menuBtn);
    container.addChild(this._playBtns);
  }

  _drawBtn(g, fill) {
    g.clear();
    g.lineStyle(2, CLR.BTN_BORDER);
    g.beginFill(fill).drawRect(0, 0, BTN_W, BTN_H).endFill();
  }

  _btn(label, cb) {
    const c = new PIXI.Container();
    c.interactive = true;
    c.cursor = 'pointer';

    const bg = new PIXI.Graphics();
    this._drawBtn(bg, CLR.BTN);
    c.addChild(bg);

    const txt = new PIXI.Text(label, this._style(26, CLR.TEXT, true));
    txt.x = Math.round((BTN_W - txt.width) / 2);
    txt.y = Math.round((BTN_H - txt.height) / 2);
    c.addChild(txt);

    c.on('pointerdown', cb);
    c.on('pointerover', () => this._drawBtn(bg, CLR.BTN_H));
    c.on('pointerout', () => this._drawBtn(bg, CLR.BTN));

    return c;
  }

  sync({ state, score, bestScore }) {
    const playing = state === STATE.PLAYING;
    const gameOver = state === STATE.GAME_OVER;
    this._isPlaying = playing;

    this._bestVal.text = String(bestScore);
    this._scoreVal.text = String(score);
    this._bestVal.x = GUI_W - 14 - this._bestVal.width;
    this._scoreVal.x = GUI_W - 14 - this._scoreVal.width;

    this._radioWrap.visible = !playing && !gameOver;
    this._menuBtns.visible = !playing && !gameOver;
    this._playBtns.visible = playing || gameOver;
  }
}
