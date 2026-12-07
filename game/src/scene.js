/* Emberwick Light — the painted scene.
   One job: draw everything the player sees on the canvas, from the
   storm window to Maren herself, the dialogue box and the inventory strip. */
'use strict';

/* Wrap a line of dialogue to fit the dialogue box. */
function wrapText(ctx, text, maxWidth) {
  const words = text.split(' ');
  const lines = [];
  let line = '';
  for (const word of words) {
    const test = line === '' ? word : line + ' ' + word;
    if (ctx.measureText(test).width > maxWidth && line !== '') {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  }
  if (line !== '') lines.push(line);
  return lines;
}

/* A small brass key, drawn at (x, y) with the given scale. */
function drawKeyIcon(ctx, x, y, s) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.strokeStyle = '#e8b64c';
  ctx.fillStyle = '#e8b64c';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(0, 0, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#8a6a1f';
  ctx.beginPath();
  ctx.arc(0, 0, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#e8b64c';
  ctx.beginPath();
  ctx.moveTo(11, 0);
  ctx.lineTo(38, 0);
  ctx.moveTo(30, 0);
  ctx.lineTo(30, 10);
  ctx.moveTo(38, 0);
  ctx.lineTo(38, 10);
  ctx.stroke();
  ctx.restore();
}

/* A small oil can, drawn at (x, y) with the given scale. */
function drawOilCanIcon(ctx, x, y, s) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.fillStyle = '#7fae8e';
  ctx.strokeStyle = '#3f6b52';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(-18, -8, 36, 30, 6);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(18, -2);
  ctx.lineTo(34, -16);
  ctx.lineTo(34, -6);
  ctx.lineTo(18, 6);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#5d8a6f';
  ctx.fillRect(-6, -20, 12, 12);
  ctx.restore();
}

/* The storm sea seen through the window. */
function drawWindowSea(ctx, time) {
  const w = HOTSPOTS.window;
  const sky = ctx.createLinearGradient(0, w.y, 0, w.y + w.h);
  sky.addColorStop(0, '#2c3e5e');
  sky.addColorStop(0.6, '#5d6f8f');
  sky.addColorStop(1, '#8a7f6a');
  ctx.fillStyle = sky;
  ctx.fillRect(w.x, w.y, w.w, w.h);
  /* Low sun breaking under the clouds. */
  ctx.fillStyle = '#e8c87a';
  ctx.beginPath();
  ctx.arc(w.x + 200, w.y + 150, 26, 0, Math.PI * 2);
  ctx.fill();
  /* The sea, with moving wave lines. */
  ctx.fillStyle = '#274b5f';
  ctx.fillRect(w.x, w.y + 150, w.w, w.h - 150);
  ctx.strokeStyle = 'rgba(220, 235, 245, 0.55)';
  ctx.lineWidth = 3;
  for (let i = 0; i < 4; i++) {
    const yy = w.y + 165 + i * 16;
    ctx.beginPath();
    for (let xx = 0; xx <= w.w; xx += 14) {
      const wave = Math.sin((xx + time / 6 + i * 40) / 34) * 5;
      if (xx === 0) ctx.moveTo(w.x + xx, yy + wave);
      else ctx.lineTo(w.x + xx, yy + wave);
    }
    ctx.stroke();
  }
  /* A little fishing boat heading for the light. */
  ctx.fillStyle = '#1c2f42';
  ctx.beginPath();
  ctx.moveTo(w.x + 40, w.y + 205);
  ctx.lineTo(w.x + 100, w.y + 205);
  ctx.lineTo(w.x + 88, w.y + 220);
  ctx.lineTo(w.x + 52, w.y + 220);
  ctx.closePath();
  ctx.fill();
  ctx.fillRect(w.x + 66, w.y + 178, 4, 28);
  /* Rain streaks. */
  ctx.strokeStyle = 'rgba(200, 215, 230, 0.35)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 14; i++) {
    const rx = w.x + ((i * 53 + time / 2) % w.w);
    const ry = w.y + ((i * 37 + time) % w.h);
    ctx.beginPath();
    ctx.moveTo(rx, ry);
    ctx.lineTo(rx - 4, ry + 12);
    ctx.stroke();
  }
  /* Window frame and crossbars. */
  ctx.strokeStyle = '#4a3220';
  ctx.lineWidth = 10;
  ctx.strokeRect(w.x, w.y, w.w, w.h);
  ctx.beginPath();
  ctx.moveTo(w.x + w.w / 2, w.y);
  ctx.lineTo(w.x + w.w / 2, w.y + w.h);
  ctx.moveTo(w.x, w.y + w.h / 2);
  ctx.lineTo(w.x + w.w, w.y + w.h / 2);
  ctx.stroke();
}

/* Maren, the lighthouse keeper: a tall figure who reads by silhouette. */
function drawMaren(ctx, state, time) {
  const m = HOTSPOTS.maren;
  const cx = m.x + m.w / 2;
  const breathe = Math.sin(time / 500) * 2;
  /* Shawl and dress. */
  ctx.fillStyle = '#3e5c50';
  ctx.beginPath();
  ctx.moveTo(cx - 58, m.y + m.h);
  ctx.quadraticCurveTo(cx - 66, m.y + 170, cx - 34, m.y + 96 + breathe);
  ctx.lineTo(cx + 34, m.y + 96 + breathe);
  ctx.quadraticCurveTo(cx + 66, m.y + 170, cx + 58, m.y + m.h);
  ctx.closePath();
  ctx.fill();
  /* Cream apron. */
  ctx.fillStyle = '#e8dcc0';
  ctx.beginPath();
  ctx.moveTo(cx - 30, m.y + 150);
  ctx.lineTo(cx + 30, m.y + 150);
  ctx.lineTo(cx + 40, m.y + m.h);
  ctx.lineTo(cx - 40, m.y + m.h);
  ctx.closePath();
  ctx.fill();
  /* Arms, folded. */
  ctx.strokeStyle = '#3e5c50';
  ctx.lineWidth = 18;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(cx - 34, m.y + 130);
  ctx.quadraticCurveTo(cx - 10, m.y + 185, cx + 6, m.y + 178);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(cx + 34, m.y + 130);
  ctx.quadraticCurveTo(cx + 10, m.y + 185, cx - 6, m.y + 178);
  ctx.stroke();
  /* Head and grey bun. */
  ctx.fillStyle = '#e8b98f';
  ctx.beginPath();
  ctx.arc(cx, m.y + 62, 30, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#c8c0b4';
  ctx.beginPath();
  ctx.arc(cx, m.y + 42, 30, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(cx, m.y + 14, 12, 0, Math.PI * 2);
  ctx.fill();
  /* Eyes, kind and tired. */
  ctx.fillStyle = '#2c2c2c';
  ctx.beginPath();
  ctx.arc(cx - 11, m.y + 60, 3, 0, Math.PI * 2);
  ctx.arc(cx + 11, m.y + 60, 3, 0, Math.PI * 2);
  ctx.fill();
  /* Her smile when the light is lit. */
  ctx.strokeStyle = '#2c2c2c';
  ctx.lineWidth = 2;
  ctx.beginPath();
  if (state.won) ctx.arc(cx, m.y + 66, 10, 0.15 * Math.PI, 0.85 * Math.PI);
  else ctx.arc(cx, m.y + 76, 8, 1.15 * Math.PI, 1.85 * Math.PI);
  ctx.stroke();
  /* A small brass brooch: a tiny lighthouse. */
  ctx.fillStyle = '#e8b64c';
  ctx.fillRect(cx - 4, m.y + 108, 8, 16);
}

/* The great brass lantern on its table. */
function drawLantern(ctx, state, time) {
  const l = HOTSPOTS.lantern;
  const cx = l.x + l.w / 2;
  /* Table. */
  ctx.fillStyle = '#5a3d24';
  ctx.fillRect(l.x - 40, l.y + 150, l.w + 80, 14);
  ctx.fillRect(l.x - 20, l.y + 164, 12, 60);
  ctx.fillRect(l.x + l.w - 8, l.y + 164, 12, 60);
  /* Glow when lit. */
  if (state.lanternLit) {
    const flicker = 0.85 + Math.sin(time / 90) * 0.08;
    const glow = ctx.createRadialGradient(cx, l.y + 80, 10, cx, l.y + 80, 260);
    glow.addColorStop(0, `rgba(255, 214, 120, ${0.55 * flicker})`);
    glow.addColorStop(1, 'rgba(255, 214, 120, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(cx - 260, l.y - 180, 520, 520);
    /* Light beams sweeping the room. */
    ctx.save();
    ctx.globalAlpha = 0.16 * flicker;
    ctx.fillStyle = '#ffd678';
    ctx.beginPath();
    ctx.moveTo(cx, l.y + 80);
    ctx.lineTo(cx - 420, l.y - 60);
    ctx.lineTo(cx - 420, l.y + 220);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  /* Brass body. */
  ctx.fillStyle = '#b98a2e';
  ctx.beginPath();
  ctx.roundRect(cx - 42, l.y + 40, 84, 110, 10);
  ctx.fill();
  ctx.strokeStyle = '#7a5a16';
  ctx.lineWidth = 3;
  ctx.stroke();
  /* Glass panes. */
  ctx.fillStyle = state.lanternLit ? '#ffe9a8' : '#a8c0cc';
  ctx.fillRect(cx - 30, l.y + 52, 60, 86);
  ctx.strokeStyle = '#7a5a16';
  ctx.beginPath();
  ctx.moveTo(cx, l.y + 52);
  ctx.lineTo(cx, l.y + 138);
  ctx.stroke();
  /* Flame. */
  if (state.lanternLit) {
    ctx.fillStyle = '#ff9d2e';
    ctx.beginPath();
    ctx.ellipse(cx, l.y + 108, 10, 18 + Math.sin(time / 80) * 3, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fff3c0';
    ctx.beginPath();
    ctx.ellipse(cx, l.y + 112, 5, 9, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  /* Cap and handle. */
  ctx.fillStyle = '#8a6a1f';
  ctx.beginPath();
  ctx.moveTo(cx - 48, l.y + 40);
  ctx.lineTo(cx + 48, l.y + 40);
  ctx.lineTo(cx + 28, l.y + 8);
  ctx.lineTo(cx - 28, l.y + 8);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#8a6a1f';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(cx, l.y + 2, 16, Math.PI, 0);
  ctx.stroke();
}

/* The sea chest, shut or open. */
function drawChest(ctx, state) {
  const c = HOTSPOTS.chest;
  ctx.fillStyle = '#6b4423';
  ctx.beginPath();
  ctx.roundRect(c.x, c.y + 40, c.w, c.h - 40, 8);
  ctx.fill();
  ctx.strokeStyle = '#3d2712';
  ctx.lineWidth = 3;
  ctx.stroke();
  /* Brass bands and lock. */
  ctx.fillStyle = '#b98a2e';
  ctx.fillRect(c.x + 30, c.y + 40, 12, c.h - 40);
  ctx.fillRect(c.x + c.w - 42, c.y + 40, 12, c.h - 40);
  if (state.chestOpen) {
    /* Open lid, leaning back. */
    ctx.fillStyle = '#7d5028';
    ctx.beginPath();
    ctx.moveTo(c.x, c.y + 44);
    ctx.lineTo(c.x + 30, c.y - 6);
    ctx.lineTo(c.x + c.w - 30, c.y - 6);
    ctx.lineTo(c.x + c.w, c.y + 44);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#3d2712';
    ctx.stroke();
    /* Inside: rope and a sailor's cap. */
    ctx.strokeStyle = '#c8a878';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(c.x + 90, c.y + 66, 16, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = '#33506b';
    ctx.beginPath();
    ctx.arc(c.x + 160, c.y + 70, 20, Math.PI, 0);
    ctx.fill();
  } else {
    /* Shut lid. */
    ctx.fillStyle = '#7d5028';
    ctx.beginPath();
    ctx.roundRect(c.x, c.y, c.w, 48, [14, 14, 0, 0]);
    ctx.fill();
    ctx.strokeStyle = '#3d2712';
    ctx.stroke();
    ctx.fillStyle = '#e8b64c';
    ctx.beginPath();
    ctx.arc(c.x + c.w / 2, c.y + 44, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#8a6a1f';
    ctx.beginPath();
    ctx.arc(c.x + c.w / 2, c.y + 44, 5, 0, Math.PI * 2);
    ctx.fill();
  }
}

/* The key hook by the door, with the key while it hangs there. */
function drawKeyHook(ctx, state) {
  const k = HOTSPOTS.keyHook;
  ctx.fillStyle = '#4a3220';
  ctx.fillRect(k.x + k.w / 2 - 4, k.y, 8, 26);
  ctx.fillStyle = '#8a6a1f';
  ctx.beginPath();
  ctx.arc(k.x + k.w / 2, k.y + 30, 7, 0, Math.PI * 2);
  ctx.fill();
  if (!state.hasKey) drawKeyIcon(ctx, k.x + k.w / 2 - 6, k.y + 72, 1.1);
  /* A small painted sign: "KEY". */
  ctx.fillStyle = '#e8dcc0';
  ctx.font = 'bold 15px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('KEY', k.x + k.w / 2, k.y + k.h - 2);
}

/* A glowing outline and label for a hotspot the mouse or keyboard rests on. */
function drawHotspotGlow(ctx, id, state, time, active) {
  const h = HOTSPOTS[id];
  const pulse = 0.45 + Math.sin(time / 300) * 0.2;
  ctx.save();
  ctx.strokeStyle = active ? `rgba(255, 214, 120, ${pulse + 0.35})` : 'rgba(255, 214, 120, 0.28)';
  ctx.lineWidth = active ? 4 : 2;
  ctx.setLineDash([10, 8]);
  ctx.lineDashOffset = -time / 40;
  ctx.beginPath();
  ctx.roundRect(h.x - 8, h.y - 8, h.w + 16, h.h + 16, 14);
  ctx.stroke();
  ctx.restore();
  if (active) {
    ctx.font = 'bold 17px Georgia, serif';
    const label = h.label;
    const tw = ctx.measureText(label).width;
    const lx = Math.max(8, Math.min(h.x + h.w / 2 - tw / 2 - 12, GAME_WIDTH - tw - 24));
    const ly = h.y - 34;
    ctx.fillStyle = 'rgba(30, 22, 12, 0.88)';
    ctx.beginPath();
    ctx.roundRect(lx, ly, tw + 24, 28, 8);
    ctx.fill();
    ctx.fillStyle = '#ffe9a8';
    ctx.textAlign = 'left';
    ctx.fillText(label, lx + 12, ly + 20);
  }
}

/* The dialogue box under the scene. */
function drawDialogue(ctx, state) {
  ctx.fillStyle = '#2c2113';
  ctx.fillRect(0, DIALOGUE_Y, GAME_WIDTH, DIALOGUE_HEIGHT);
  ctx.fillStyle = '#f4ead2';
  ctx.beginPath();
  ctx.roundRect(24, DIALOGUE_Y + 14, GAME_WIDTH - 48, DIALOGUE_HEIGHT - 28, 12);
  ctx.fill();
  ctx.strokeStyle = '#b98a2e';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = '#3a2a16';
  ctx.font = '20px Georgia, serif';
  ctx.textAlign = 'left';
  const lines = wrapText(ctx, state.dialogue, GAME_WIDTH - 110);
  lines.slice(0, 3).forEach((line, i) => {
    ctx.fillText(line, 48, DIALOGUE_Y + 48 + i * 28);
  });
}

/* The inventory strip: two slots, the objects inside, the one in hand. */
function drawInventory(ctx, state) {
  ctx.fillStyle = '#241a10';
  ctx.fillRect(0, INVENTORY_Y, GAME_WIDTH, INVENTORY_HEIGHT);
  ctx.fillStyle = '#e8dcc0';
  ctx.font = 'bold 16px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText('INVENTORY', 40, INVENTORY_Y + 16);
  ctx.fillStyle = '#c8b890';
  ctx.font = '15px Georgia, serif';
  const hint = Inventory.selected
    ? `Holding the ${ITEMS[Inventory.selected].name} — click a hotspot to use it, Esc to put it away.`
    : 'Click an object to pick it up, then click a hotspot to use it.';
  ctx.fillText(hint, 280, INVENTORY_Y + 16);
  INVENTORY_SLOTS.forEach((slot, i) => {
    const item = Inventory.items[i];
    ctx.fillStyle = '#3a2c1a';
    ctx.beginPath();
    ctx.roundRect(slot.x, slot.y, slot.w, slot.h, 10);
    ctx.fill();
    ctx.strokeStyle = item && Inventory.selected === item.id ? '#ffd678' : '#8a6a3f';
    ctx.lineWidth = item && Inventory.selected === item.id ? 4 : 2;
    ctx.stroke();
    if (item) {
      if (item.id === 'key') drawKeyIcon(ctx, slot.x + 28, slot.y + 38, 1.0);
      if (item.id === 'oilcan') drawOilCanIcon(ctx, slot.x + 48, slot.y + 40, 1.0);
      ctx.fillStyle = '#e8dcc0';
      ctx.font = '13px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText(item.name, slot.x + slot.w / 2, slot.y + slot.h - 8);
    } else {
      ctx.fillStyle = '#7a6a4a';
      ctx.font = '13px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText('empty', slot.x + slot.w / 2, slot.y + slot.h / 2 + 5);
    }
  });
}

/* The win banner across the top of the scene. */
function drawWinBanner(ctx, state) {
  if (!state.won) return;
  ctx.save();
  ctx.fillStyle = 'rgba(30, 22, 12, 0.82)';
  ctx.beginPath();
  ctx.roundRect(340, 18, 600, 52, 12);
  ctx.fill();
  ctx.strokeStyle = '#ffd678';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = '#ffe9a8';
  ctx.font = 'bold 26px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('✦ THE LIGHT IS LIT ✦', 640, 53);
  ctx.restore();
}

/* Draw one frame of the whole game. */
function drawScene(ctx, state, ui, time) {
  /* Plaster wall. */
  const wall = ctx.createLinearGradient(0, 0, 0, SCENE_HEIGHT);
  wall.addColorStop(0, '#8a6f52');
  wall.addColorStop(1, '#6b543c');
  ctx.fillStyle = wall;
  ctx.fillRect(0, 0, GAME_WIDTH, SCENE_HEIGHT);
  /* Wooden floor. */
  ctx.fillStyle = '#4a3220';
  ctx.fillRect(0, SCENE_HEIGHT - 96, GAME_WIDTH, 96);
  ctx.strokeStyle = 'rgba(0, 0, 0, 0.25)';
  ctx.lineWidth = 2;
  for (let y = SCENE_HEIGHT - 72; y < SCENE_HEIGHT; y += 24) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(GAME_WIDTH, y);
    ctx.stroke();
  }
  /* Title painted on the wall (hidden once the win banner takes its place). */
  if (!state.won) {
    ctx.fillStyle = 'rgba(244, 234, 210, 0.9)';
    ctx.font = 'bold 30px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('EMBERWICK LIGHT', 640, 44);
    ctx.font = 'italic 15px Georgia, serif';
    ctx.fillStyle = 'rgba(244, 234, 210, 0.7)';
    ctx.fillText('a point and click tale of one dark night', 640, 66);
  }

  drawWindowSea(ctx, time);
  drawKeyHook(ctx, state);
  drawChest(ctx, state);
  drawMaren(ctx, state, time);
  drawLantern(ctx, state, time);

  /* Hotspot glows: the hovered or keyboard-focused one bright, the rest faint. */
  for (const id of Hotspots.order) {
    if (!Hotspots.usable(id, state) && id !== 'maren' && id !== 'window') continue;
    drawHotspotGlow(ctx, id, state, time, ui.hover === id || ui.focus === id);
  }
  drawWinBanner(ctx, state);
  drawDialogue(ctx, state);
  drawInventory(ctx, state);

  /* The cursor's answer: what the mouse is over, in the corner. */
  if (ui.hover) {
    ctx.fillStyle = 'rgba(30, 22, 12, 0.85)';
    ctx.font = '15px Georgia, serif';
    const label = Inventory.selected
      ? `Use ${ITEMS[Inventory.selected].name} on ${HOTSPOTS[ui.hover].label}`
      : HOTSPOTS[ui.hover].label;
    const tw = ctx.measureText(label).width;
    ctx.beginPath();
    ctx.roundRect(GAME_WIDTH - tw - 36, SCENE_HEIGHT - 34, tw + 24, 26, 8);
    ctx.fill();
    ctx.fillStyle = '#ffe9a8';
    ctx.textAlign = 'left';
    ctx.fillText(label, GAME_WIDTH - tw - 24, SCENE_HEIGHT - 16);
  }
}
