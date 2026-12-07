/* Emberwick Light — the game itself.
   One job: own the state, run the frame loop, and start everything. */
'use strict';

/* The whole game state: flags for the puzzle, Maren's memory, the line shown. */
function freshState() {
  return {
    hasKey: false,
    hasOil: false,
    chestOpen: false,
    lanternLit: false,
    won: false,
    talkCount: 0,
    dialogue: Dialogue.intro,
  };
}

const Game = {
  canvas: null,
  ctx: null,
  state: freshState(),
  dialogue: Dialogue.intro,
  hover: null,
  focus: null,

  start() {
    this.canvas = document.getElementById('game');
    this.ctx = this.canvas.getContext('2d');
    wireInput(this.canvas, this);
    applyShotPreset(this, new URLSearchParams(window.location.search));
    this.state.dialogue = this.dialogue;
    const loop = (time) => {
      drawScene(this.ctx, this.state, { hover: this.hover, focus: this.focus }, time);
      window.requestAnimationFrame(loop);
    };
    window.requestAnimationFrame(loop);
  },
};

document.addEventListener('DOMContentLoaded', () => Game.start());
