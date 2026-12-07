/* Emberwick Light — hotspots and the puzzle.
   One job: what happens when the player clicks or uses something on a hotspot.
   The one small puzzle: key opens the chest, oil fills the lantern, the
   lantern lights the night. Maren remembers each step. */
'use strict';

const Hotspots = {
  /* Hotspot ids in the order Tab cycles them. */
  order: ['window', 'keyHook', 'lantern', 'maren', 'chest'],

  /* The hotspot under a scene point, or null. */
  at(x, y) {
    for (const id of this.order) {
      const h = HOTSPOTS[id];
      if (x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h) return id;
    }
    return null;
  },

  /* Is this hotspot usable right now? (Used to paint it glowing.) */
  usable(id, state) {
    if (id === 'keyHook') return !state.hasKey;
    if (id === 'chest') return !state.chestOpen;
    if (id === 'lantern') return !state.won;
    return true;
  },

  /* Use an inventory item on a hotspot. Returns the dialogue line. */
  useItem(itemId, hotspotId, state) {
    if (hotspotId === 'chest' && itemId === 'key' && !state.chestOpen) {
      state.chestOpen = true;
      Inventory.add('oilcan');
      state.hasOil = true;
      Inventory.deselect();
      return Dialogue.chestOpened;
    }
    if (hotspotId === 'lantern' && itemId === 'oilcan' && !state.lanternLit) {
      state.lanternLit = true;
      state.won = true;
      Inventory.deselect();
      return Dialogue.lanternLit + ' ' + Dialogue.win;
    }
    return Dialogue.wrongUse;
  },

  /* Click a hotspot with empty hands. Returns the dialogue line. */
  activate(hotspotId, state) {
    if (hotspotId === 'window') return windowLine(state);
    if (hotspotId === 'keyHook') {
      if (state.hasKey) return Dialogue.keyAlready;
      state.hasKey = true;
      Inventory.add('key');
      return Dialogue.keyTaken;
    }
    if (hotspotId === 'chest') {
      if (state.chestOpen) return Dialogue.chestEmpty;
      return state.hasKey ? Dialogue.chestLocked : Dialogue.chestLockedNoKey;
    }
    if (hotspotId === 'lantern') {
      if (state.won) return Dialogue.win;
      if (state.hasOil) return Dialogue.lanternWithOil;
      return Dialogue.lanternNoOil;
    }
    if (hotspotId === 'maren') {
      state.talkCount += 1;
      return marenLine(state);
    }
    return '';
  },
};
