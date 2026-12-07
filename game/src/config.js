/* Emberwick Light — scene and hotspot layout.
   One job: the numbers that place every painted thing and every hotspot. */
'use strict';

const GAME_WIDTH = 1280;
const GAME_HEIGHT = 800;
const SCENE_HEIGHT = 560;
const DIALOGUE_Y = 560;
const DIALOGUE_HEIGHT = 120;
const INVENTORY_Y = 680;
const INVENTORY_HEIGHT = 120;

/* Hotspot rectangles in scene coordinates: x, y, width, height. */
const HOTSPOTS = {
  window:   { x: 70,  y: 70,  w: 280, h: 230, label: 'Storm window' },
  keyHook:  { x: 1060, y: 110, w: 110, h: 110, label: 'Brass key' },
  lantern:  { x: 830, y: 280, w: 150, h: 200, label: 'Brass lantern' },
  maren:    { x: 520, y: 170, w: 170, h: 390, label: 'Maren, the keeper' },
  chest:    { x: 150, y: 420, w: 240, h: 140, label: 'Sea chest' },
};

/* Inventory slots in screen coordinates. */
const INVENTORY_SLOTS = [
  { x: 40,  y: INVENTORY_Y + 22, w: 96, h: 76 },
  { x: 152, y: INVENTORY_Y + 22, w: 96, h: 76 },
];

const ITEMS = {
  key:    { id: 'key',    name: 'Brass key',  color: '#e8b64c' },
  oilcan: { id: 'oilcan', name: 'Oil can',   color: '#7fae8e' },
};
