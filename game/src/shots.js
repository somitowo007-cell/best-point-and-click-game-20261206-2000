/* Emberwick Light — screenshot presets.
   One job: put the game into a chosen story moment from the URL, so the
   maker can photograph it. ?shot=1 is the cover: both objects in the
   inventory, Maren speaking, the hotspots glowing. No cheat: every preset
   is a state the player reaches by playing. */
'use strict';

/* Apply a preset to a fresh game object. Returns true when one applied. */
function applyShotPreset(game, query) {
  const shot = query.get('shot');
  if (!shot) return false;
  const state = game.state;
  if (shot === '1') {
    /* Mid-game, both objects found: the cover shot. */
    state.hasKey = true;
    Inventory.add('key');
    state.chestOpen = true;
    state.hasOil = true;
    Inventory.add('oilcan');
    state.dialogue = 'Maren: "You have the oil! Pour it into the lantern, ' +
      'then strike the flint — the boats are coming home blind."';
    game.dialogue = state.dialogue;
    game.hover = 'lantern';
    game.focus = 'lantern';
    return true;
  }
  if (shot === '2') {
    /* The opening: an empty inventory, Maren's first line. */
    state.dialogue = Dialogue.intro;
    game.dialogue = state.dialogue;
    game.hover = 'maren';
    return true;
  }
  if (shot === '3') {
    /* The win: the lantern lit, the light sweeping the sea. */
    state.hasKey = true;
    Inventory.add('key');
    state.chestOpen = true;
    state.hasOil = true;
    Inventory.add('oilcan');
    state.lanternLit = true;
    state.won = true;
    state.dialogue = Dialogue.lanternLit + ' ' + Dialogue.win;
    game.dialogue = state.dialogue;
    game.hover = 'lantern';
    return true;
  }
  if (shot === '4') {
    /* The chest, just opened: the key has done its work. */
    state.hasKey = true;
    Inventory.add('key');
    state.chestOpen = true;
    state.hasOil = true;
    Inventory.add('oilcan');
    state.dialogue = Dialogue.chestOpened;
    game.dialogue = state.dialogue;
    game.hover = 'chest';
    return true;
  }
  return false;
}
