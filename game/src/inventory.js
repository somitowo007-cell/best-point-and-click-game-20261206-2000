/* Emberwick Light — inventory.
   One job: what the player carries, and which item is in hand. */
'use strict';

const Inventory = {
  /* The items carried, in the order they were picked up. */
  items: [],
  /* The id of the item currently selected for use, or null. */
  selected: null,

  reset() {
    this.items = [];
    this.selected = null;
  },

  has(id) {
    return this.items.some((item) => item.id === id);
  },

  add(id) {
    if (!this.has(id)) this.items.push(ITEMS[id]);
  },

  select(id) {
    this.selected = this.has(id) ? id : null;
  },

  deselect() {
    this.selected = null;
  },

  /* The item in the slot under a screen point, or null. */
  itemAt(x, y) {
    for (let i = 0; i < INVENTORY_SLOTS.length; i++) {
      const s = INVENTORY_SLOTS[i];
      if (x >= s.x && x <= s.x + s.w && y >= s.y && y <= s.y + s.h) {
        return this.items[i] || null;
      }
    }
    return null;
  },
};
