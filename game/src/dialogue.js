/* Emberwick Light — dialogue.
   One job: every line anyone says, and how Maren remembers what you did. */
'use strict';

/* Maren's memory: she tracks how many times you have spoken to her and
   what you have already done, so her lines change as the story moves. */
const Dialogue = {
  intro: 'Maren: "Night is coming over Emberwick, and the great lantern is dark. ' +
    'The ships need our light, but the sea chest is locked and the oil is inside."',
  windowFirst: 'Maren: "Look at that sea. The storm is rolling in from the east — ' +
    'the fishing boats will be home blind without the light."',
  windowLater: 'Maren: "The waves are getting taller. We have to light the lantern soon."',
  keyTaken: 'You take the brass key from its hook. It is warm from the day\'s sun.',
  keyAlready: 'The hook is empty now. The key is safe in your pocket.',
  chestLocked: 'The sea chest is locked fast. The brass key must fit it.',
  chestLockedNoKey: 'The sea chest is locked fast. A key hangs on the hook by the door — ' +
    'Maren keeps it there.',
  chestOpened: 'The key turns with a satisfying click. Inside the chest: ' +
    'an oil can, still half full. You take it.',
  chestEmpty: 'The chest stands open, empty now but for old rope and a sailor\'s cap.',
  lanternNoOil: 'The great lantern is dark and dry. It needs oil before it will burn.',
  lanternWithOil: 'The lantern is dry no longer — you hold the oil can. ' +
    'Select it from your inventory, then click the lantern to fill it.',
  lanternLit: 'Maren: "You did it! Look — the light is sweeping the sea again!"',
  win: 'The light of Emberwick sweeps the dark water, and the fishing boats ' +
    'turn for home. Maren laughs and the storm feels a little less cruel. ' +
    'THE END — thank you for playing!',
  wrongUse: 'That does not work here. Maren watches you, amused.',
  marenTalk: [
    'Maren: "I have kept this light for forty winters. My mother kept it before me."',
    'Maren: "The chest holds the oil — but the key, child, the key is on the hook."',
    'Maren: "You have the oil! Pour it into the lantern, then strike the flint."',
    'Maren: "The light is lit because of you. Emberwick will not forget tonight."',
  ],
};

/* Pick Maren's line from what the player has already done. */
function marenLine(state) {
  if (state.won) return Dialogue.marenTalk[3];
  if (state.hasOil) return Dialogue.marenTalk[2];
  if (state.hasKey) return Dialogue.marenTalk[1];
  return Dialogue.marenTalk[0];
}

/* The line shown when the player examines the window. */
function windowLine(state) {
  return state.talkCount > 0 ? Dialogue.windowLater : Dialogue.windowFirst;
}
