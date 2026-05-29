export const CELL = 33;
export const COLS = 20;
export const ROWS = 20;
export const BORDER = CELL;
export const GUI_W = 290;

export const FIELD_W = CELL * COLS;
export const FIELD_H = CELL * ROWS;
export const CANVAS_W = BORDER + FIELD_W + BORDER + GUI_W;
export const CANVAS_H = BORDER + FIELD_H + BORDER;

export const CLR = Object.freeze({
  BORDER: 0xB8722A,
  BORDER_DARK: 0x5C3010,
  FIELD: 0x666666,
  GUI: 0x0d7377,
  GUI_DARK: 0x074e5c,
  BTN: 0x245450,
  BTN_H: 0x2e6b66,
  BTN_BORDER: 0x222222,
  HEAD: 0xffffff,
  BODY: 0xc8b400,
  FOOD: 0x4CAF50,
  FOOD2: 0xFFEB3B,
  WALL: 0xA96A0E,
  TITLE: 0x55d292,
  TEXT: 0xffffff,
});

export const DIR = Object.freeze({ UP: 0, DOWN: 1, LEFT: 2, RIGHT: 3 });
export const D_DELTA = [{ x: 0, y: -1 }, { x: 0, y: 1 }, { x: -1, y: 0 }, { x: 1, y: 0 }];
export const D_OPP = [1, 0, 3, 2];

export const STATE = Object.freeze({ MENU: 'MENU', PLAYING: 'PLAYING', GAME_OVER: 'GAME_OVER' });
export const MODES = ['Classic', 'God mode', 'Walls', 'Portal', 'Speed'];
export const BASE_MS = 150;
