/* Emberwick Light — mouse and keyboard input.
   One job: turn clicks, hovers and keys into game actions, and keep the
   cursor saying what will answer back. */
'use strict';

/* Wire the canvas to the game. `game` is the object main.js builds. */
function wireInput(canvas, game) {
  /* Mouse position in canvas coordinates. */
  function canvasPoint(event) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: (event.clientX - rect.left) * (GAME_WIDTH / rect.width),
      y: (event.clientY - rect.top) * (GAME_HEIGHT / rect.height),
    };
  }

  canvas.addEventListener('mousemove', (event) => {
    const p = canvasPoint(event);
    game.hover = p.y < SCENE_HEIGHT ? Hotspots.at(p.x, p.y) : null;
    canvas.style.cursor = game.hover ? 'pointer' : 'default';
  });

  canvas.addEventListener('mouseleave', () => {
    game.hover = null;
  });

  canvas.addEventListener('click', (event) => {
    const p = canvasPoint(event);
    if (p.y >= INVENTORY_Y) {
      const item = Inventory.itemAt(p.x, p.y);
      if (item) {
        Inventory.select(Inventory.selected === item.id ? null : item.id);
        game.dialogue = item.id === 'key'
          ? 'The brass key — heavy, honest, and exactly the size of a sea-chest lock.'
          : 'The oil can — half full of lamp oil, smelling of the sea and smoke.';
      }
      return;
    }
    if (p.y >= SCENE_HEIGHT) return;
    const hotspot = Hotspots.at(p.x, p.y);
    if (!hotspot) return;
    if (Inventory.selected) {
      game.dialogue = Hotspots.useItem(Inventory.selected, hotspot, game.state);
    } else {
      game.dialogue = Hotspots.activate(hotspot, game.state);
    }
    game.state.dialogue = game.dialogue;
  });

  canvas.addEventListener('keydown', (event) => {
    if (event.key === 'Tab') {
      event.preventDefault();
      const order = Hotspots.order;
      const at = order.indexOf(game.focus);
      game.focus = order[(at + 1) % order.length];
      game.hover = game.focus;
      return;
    }
    if (event.key === 'Enter' && game.focus) {
      if (Inventory.selected) {
        game.dialogue = Hotspots.useItem(Inventory.selected, game.focus, game.state);
      } else {
        game.dialogue = Hotspots.activate(game.focus, game.state);
      }
      game.state.dialogue = game.dialogue;
      return;
    }
    if (event.key === '1' || event.key === '2') {
      const item = Inventory.items[Number(event.key) - 1];
      if (item) Inventory.select(Inventory.selected === item.id ? null : item.id);
      return;
    }
    if (event.key === 'Escape') {
      Inventory.deselect();
      game.focus = null;
      game.hover = null;
    }
  });
}
