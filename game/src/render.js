// WILLBOUND render. The cover is built so the decision reads in two
// seconds: a full-width law banner, a calm parchment board that fills
// the frame with dashed will-lines from the dying Hound to its heirs,
// a giant BRAM 18 -> DEAD KPI, exact NO MISS math for three targets,
// three numbered priced options, and a nine-will inheritance forecast
// naming giver, gift, heir and number on every line.
'use strict';

const cv = document.getElementById('cv');
const ctx = cv.getContext('2d');
const BOARD = { x: 14, y: 56, w: 618, h: 450 };
const PANEL = { x: 642, y: 56, w: 368, h: 450 };
const TILE_W = BOARD.w / 8, TILE_H = BOARD.h / 6;
const C = {
  ink: '#1d2438', cream: '#f7efdb', paper: '#efe3c2', red: '#c0392b',
  gold: '#d9a441', teal: '#2a7f6f', purple: '#4a3566', muted: '#6b6250',
};
const TERRAIN_FILL = {
  plain: ['#f2e7c9', '#e9dcba'], seal: ['#f6d488', '#eec25e'],
  grave: ['#cbb98f', '#bda678'], vault: ['#b9c4ce', '#a7b5c2'],
  ash: ['#d8d2c4', '#c9c2ae'], heir: ['#f0c9a8', '#e6b48c'],
  wax: ['#f3d9b0', '#ecc794'], salt: ['#eef0e6', '#dde2d2'],
  ledger: ['#d9c9e8', '#c9b4dd'], glass: ['#cfe6ec', '#bcd9e2'],
  bone: ['#eee6d2', '#e2d6ba'],
};
function rr(x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
}
function tx(s, x, y, size, color, weight, align) {
  ctx.font = (weight || 700) + ' ' + size + 'px "Segoe UI", Arial, sans-serif';
  ctx.fillStyle = color; ctx.textAlign = align || 'left';
  ctx.textBaseline = 'middle'; ctx.fillText(s, x, y);
}
function tileXY(x, y) {
  return [BOARD.x + x * TILE_W + TILE_W / 2, BOARD.y + y * TILE_H + TILE_H / 2];
}
function drawBanner() {
  ctx.fillStyle = C.ink; ctx.fillRect(0, 0, 1024, 48);
  tx('EVERY DEATH IS INHERITED', 16, 25, 30, '#f6d488', 900);
  tx('KILL THE HOUND — CHOOSE WHO INHERITS ITS CURSE', 1010, 25, 16,
    C.cream, 800, 'right');
}
function drawBoard() {
  ctx.save(); rr(BOARD.x, BOARD.y, BOARD.w, BOARD.h, 12); ctx.clip();
  for (let y = 0; y < 6; y++) for (let x = 0; x < 8; x++) {
    const t = WB_BOARD[y][x];
    const pair = TERRAIN_FILL[t] || TERRAIN_FILL.plain;
    ctx.fillStyle = pair[(x + y) % 2];
    ctx.fillRect(BOARD.x + x * TILE_W, BOARD.y + y * TILE_H, TILE_W, TILE_H);
    if (t !== 'plain') {
      const [cx, cy] = tileXY(x, y);
      tx(t.toUpperCase(), cx, cy + TILE_H / 2 - 9, 10, C.muted, 800, 'center');
      if (t === 'seal' || t === 'heir') {
        ctx.strokeStyle = C.gold; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(cx, cy - 4, 17, 0, Math.PI * 2); ctx.stroke();
      }
    }
  }
  ctx.strokeStyle = 'rgba(29,36,56,.14)'; ctx.lineWidth = 1;
  for (let i = 1; i < 8; i++) {
    ctx.beginPath(); ctx.moveTo(BOARD.x + i * TILE_W, BOARD.y);
    ctx.lineTo(BOARD.x + i * TILE_W, BOARD.y + BOARD.h); ctx.stroke();
  }
  for (let i = 1; i < 6; i++) {
    ctx.beginPath(); ctx.moveTo(BOARD.x, BOARD.y + i * TILE_H);
    ctx.lineTo(BOARD.x + BOARD.w, BOARD.y + i * TILE_H); ctx.stroke();
  }
  ctx.restore();
  ctx.strokeStyle = C.ink; ctx.lineWidth = 3;
  rr(BOARD.x, BOARD.y, BOARD.w, BOARD.h, 12); ctx.stroke();
}
function willLine(fromId, toId, color, label, bend) {
  const a = wbUnit(fromId), b = wbUnit(toId);
  const [x1, y1] = tileXY(a.x, a.y), [x2, y2] = tileXY(b.x, b.y);
  ctx.strokeStyle = color; ctx.lineWidth = 4; ctx.setLineDash([9, 6]);
  ctx.beginPath(); ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo((x1 + x2) / 2 + bend, (y1 + y2) / 2 - 34, x2, y2);
  ctx.stroke(); ctx.setLineDash([]);
  const mx = (x1 + x2) / 2 + bend / 2, my = (y1 + y2) / 2 - 26;
  ctx.font = '800 14px "Segoe UI", Arial, sans-serif';
  const w = ctx.measureText(label).width + 16;
  ctx.fillStyle = color; rr(mx - w / 2, my - 12, w, 24, 12); ctx.fill();
  tx(label, mx, my + 1, 14, '#fff', 800, 'center');
}
function drawUnit(u) {
  const [cx, cy0] = tileXY(u.x, u.y); const cy = cy0 - 7 + (u.side === 'boss' ? 16 : 0);
  const boss = u.side === 'boss';
  const s = boss ? 1.34 : 1.12;
  ctx.fillStyle = 'rgba(29,36,56,.18)';
  ctx.beginPath(); ctx.ellipse(cx, cy + 24 * s, 24 * s, 7 * s, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = u.color; ctx.strokeStyle = C.ink; ctx.lineWidth = 3;
  // Body: a chunky robe/torso silhouette, distinct per shape.
  ctx.beginPath();
  ctx.moveTo(cx - 19 * s, cy + 24 * s);
  ctx.quadraticCurveTo(cx - 21 * s, cy - 8 * s, cx - 10 * s, cy - 16 * s);
  ctx.lineTo(cx + 10 * s, cy - 16 * s);
  ctx.quadraticCurveTo(cx + 21 * s, cy - 8 * s, cx + 19 * s, cy + 24 * s);
  ctx.closePath(); ctx.fill(); ctx.stroke();
  // Head
  ctx.fillStyle = '#f7efdb';
  ctx.beginPath(); ctx.arc(cx, cy - 24 * s, 11 * s, 0, Math.PI * 2);
  ctx.fill(); ctx.stroke();
  ctx.fillStyle = C.ink;
  ctx.beginPath(); ctx.arc(cx - 4 * s, cy - 25 * s, 1.8 * s, 0, Math.PI * 2);
  ctx.arc(cx + 4 * s, cy - 25 * s, 1.8 * s, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = C.ink; ctx.lineWidth = 2.4 * s;
  if (u.shape === 'judge') { // gavel + seal disc
    ctx.beginPath(); ctx.moveTo(cx + 14 * s, cy + 8 * s);
    ctx.lineTo(cx + 27 * s, cy - 14 * s); ctx.stroke();
    ctx.fillStyle = C.gold; ctx.fillRect(cx + 20 * s, cy - 22 * s, 14 * s, 9 * s);
    ctx.strokeRect(cx + 20 * s, cy - 22 * s, 14 * s, 9 * s);
  } else if (u.shape === 'knight') { // shield with seal
    ctx.fillStyle = '#f6d488';
    ctx.beginPath(); ctx.moveTo(cx - 13 * s, cy - 6 * s);
    ctx.lineTo(cx + 13 * s, cy - 6 * s); ctx.lineTo(cx + 11 * s, cy + 16 * s);
    ctx.lineTo(cx, cy + 24 * s); ctx.lineTo(cx - 11 * s, cy + 16 * s);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = C.red; ctx.beginPath();
    ctx.arc(cx, cy + 5 * s, 6 * s, 0, Math.PI * 2); ctx.fill();
  } else if (u.shape === 'hound') { // ears + snout
    ctx.fillStyle = u.color;
    for (const d of [-1, 1]) {
      ctx.beginPath(); ctx.moveTo(cx + d * 8 * s, cy - 32 * s);
      ctx.lineTo(cx + d * 17 * s, cy - 46 * s);
      ctx.lineTo(cx + d * 15 * s, cy - 28 * s); ctx.closePath();
      ctx.fill(); ctx.stroke();
    }
    ctx.fillStyle = '#f7efdb'; rr(cx - 8 * s, cy - 20 * s, 16 * s, 9 * s, 4);
    ctx.fill(); ctx.stroke();
  } else if (u.shape === 'widow') { // veil + fan
    ctx.fillStyle = 'rgba(29,36,56,.55)';
    ctx.beginPath(); ctx.moveTo(cx - 15 * s, cy - 34 * s);
    ctx.quadraticCurveTo(cx, cy - 46 * s, cx + 15 * s, cy - 34 * s);
    ctx.lineTo(cx + 13 * s, cy - 8 * s); ctx.lineTo(cx - 13 * s, cy - 8 * s);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = C.gold; ctx.beginPath();
    ctx.arc(cx + 20 * s, cy + 2 * s, 11 * s, Math.PI, Math.PI * 2); ctx.fill();
    ctx.stroke();
  } else if (u.shape === 'imp') { // horns + tail
    ctx.strokeStyle = C.ink;
    for (const d of [-1, 1]) {
      ctx.beginPath(); ctx.moveTo(cx + d * 7 * s, cy - 33 * s);
      ctx.quadraticCurveTo(cx + d * 16 * s, cy - 42 * s, cx + d * 12 * s, cy - 48 * s);
      ctx.stroke();
    }
  } else if (u.shape === 'executor') { // tall hat + scales
    ctx.fillStyle = C.ink; ctx.fillRect(cx - 13 * s, cy - 52 * s, 26 * s, 20 * s);
    ctx.fillRect(cx - 18 * s, cy - 34 * s, 36 * s, 5 * s);
    ctx.strokeStyle = C.gold; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(cx + 24 * s, cy - 18 * s);
    ctx.lineTo(cx + 24 * s, cy + 14 * s);
    ctx.moveTo(cx + 12 * s, cy - 12 * s); ctx.lineTo(cx + 36 * s, cy - 12 * s);
    ctx.stroke();
    ctx.fillStyle = C.gold;
    for (const d of [-12, 12]) {
      ctx.beginPath(); ctx.arc(cx + (24 + d) * s, cy - 4 * s, 7 * s, 0, Math.PI);
      ctx.fill();
    }
  } else if (u.shape === 'scribe') { // quill + ledger
    ctx.fillStyle = C.cream; rr(cx - 14 * s, cy - 2 * s, 28 * s, 20 * s, 3);
    ctx.fill(); ctx.stroke();
    ctx.strokeStyle = C.muted; ctx.lineWidth = 1.6;
    for (let i = 0; i < 3; i++) {
      ctx.beginPath(); ctx.moveTo(cx - 10 * s, cy + (3 + i * 6) * s);
      ctx.lineTo(cx + 10 * s, cy + (3 + i * 6) * s); ctx.stroke();
    }
  } else if (u.shape === 'hunter') { // bow
    ctx.strokeStyle = '#7a4a21'; ctx.lineWidth = 3.4 * s;
    ctx.beginPath(); ctx.arc(cx + 18 * s, cy, 20 * s, -1.2, 1.2); ctx.stroke();
  } else { // notary / clerk: stamp
    ctx.fillStyle = C.red; rr(cx + 12 * s, cy - 4 * s, 15 * s, 11 * s, 2);
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = C.ink; ctx.fillRect(cx + 17 * s, cy - 14 * s, 5 * s, 10 * s);
  }
  // Name + HP chip
  const label = u.name + ' ' + u.hp;
  ctx.font = '800 13px "Segoe UI", Arial, sans-serif';
  const w = Math.max(52, ctx.measureText(label).width + 14);
  ctx.fillStyle = u.side === 'hero' ? C.ink : '#3a2a52';
  rr(cx - w / 2, cy + 27 * s, w, 19, 6); ctx.fill();
  tx(label, cx, cy + 37 * s, 13, '#fff', 800, 'center');
}
function drawPanel() {
  const f = inheritanceForecast(), b = boltForecast();
  ctx.fillStyle = C.cream; rr(PANEL.x, PANEL.y, PANEL.w, PANEL.h, 12); ctx.fill();
  ctx.strokeStyle = C.ink; ctx.lineWidth = 3; rr(PANEL.x, PANEL.y, PANEL.w, PANEL.h, 12); ctx.stroke();
  const x = PANEL.x + 14, w = PANEL.w - 28;
  tx('WILLBOUND', x, PANEL.y + 22, 27, C.ink, 900);
  tx('19/44 · R5', PANEL.x + PANEL.w - 14, PANEL.y + 22, 15, C.muted, 800, 'right');
  tx('KILL HOUND: BRAM 18 TAKES 11+8 = DEAD', x, PANEL.y + 48, 15.5, C.red, 900);
  tx('OR PAY 8 HP TO DISINHERIT HIM', x, PANEL.y + 68, 16.5, C.red, 900);
  // NO MISS exact math, three targets
  ctx.fillStyle = '#e8f0ee'; rr(x, PANEL.y + 80, w, 66, 8); ctx.fill();
  ctx.strokeStyle = C.teal; ctx.lineWidth = 2; rr(x, PANEL.y + 80, w, 66, 8); ctx.stroke();
  tx('NO MISS — Odette Probate Bolt 13', x + 10, PANEL.y + 95, 15, '#1d5c50', 900);
  tx('Hound 17 = 13+4 seal -> KILL, will fires', x + 10, PANEL.y + 114, 14, C.ink, 700);
  tx('Notary 14 = 13+4-3 KILL · Widow 28->8 (13+4+3)', x + 10, PANEL.y + 132, 12.5, C.ink, 700);
  tx('DECIDE', x, PANEL.y + 160, 16, C.ink, 900);
  tx('BRAM UNSEALED = DEAD 18-11-8', x + w, PANEL.y + 160, 15, C.red, 900, 'right');
  const opts = pricedOptions();
  const fills = ['#f6d7d2', '#d7ece7', '#e6ddf2'];
  const edges = [C.red, C.teal, C.purple];
  opts.forEach((o, i) => {
    const y = PANEL.y + 172 + i * 50;
    ctx.fillStyle = fills[i]; rr(x, y, w, 44, 8); ctx.fill();
    ctx.strokeStyle = edges[i]; ctx.lineWidth = 2.4; rr(x, y, w, 44, 8); ctx.stroke();
    tx(o.n + ' ' + o.verb, x + 10, y + 14, 15.5, edges[i], 900);
    tx(o.line, x + 10, y + 32, 13.5, C.ink, 700);
  });
  tx('INHERITANCE FORECAST · 9 wills pending', x, PANEL.y + 334, 15, C.ink, 900);
  willForecast().forEach((line, i) => {
    tx('-> ' + line, x + 2, PANEL.y + 352 + i * 11.5, 12.5,
      i < 2 ? C.red : C.ink, i < 2 ? 900 : 700);
  });
  void f; void b;
}
function drawBottom() {
  ctx.fillStyle = C.purple; rr(14, 514, 996, 54, 10); ctx.fill();
  tx('INTENTS exact: ' + enemyIntents().join(' · '), 26, 532, 13.5, '#fff', 800);
  tx('PLAN ' + movePlan().join('  ·  ') + '  UNDO (U) free',
    26, 554, 13.5, '#f6d488', 700);
  ctx.fillStyle = C.ink; ctx.fillRect(0, 576, 1024, 64);
  const s = WB_SCALE;
  tx(s.battles + ' battles · ' + s.classes + ' classes · ' + s.skills +
    ' skills · ' + s.combos + ' will combos · ' + s.bosses + ' bosses · ' +
    s.relics + ' relics · ' + s.foes + ' foes · ' + s.terrains + ' terrains',
    512, 600, 19, '#f6d488', 900, 'center');
  tx('battle 19/44 · 9 wills pending · THE EXECUTOR 96/150 collects every foe weapon',
    512, 624, 15, C.cream, 700, 'center');
}
function drawCover() {
  ctx.fillStyle = '#e9dcba'; ctx.fillRect(0, 0, 1024, 640);
  drawBanner(); drawBoard();
  willLine('hound', 'bram', C.red, 'CURSE 11 + BITE 8', -30);
  willLine('hound', 'executor', '#8a6d1f', 'FANG +6', 26);
  willLine('widow', 'imp', C.teal, 'SHIELD 10', 64);
  for (const u of WB_UNITS) drawUnit(u);
  // Giant KPI on the board, over the heir seat Bram stands on.
  ctx.fillStyle = C.red; rr(22, 64, 236, 46, 10); ctx.fill();
  tx('BRAM 18 -> DEAD', 140, 88, 25, '#fff', 900, 'center');
  // Odette's bolt line to the Hound, exact 17.
  const [ax, ay] = tileXY(1, 1), [hx, hy] = tileXY(4, 1);
  ctx.strokeStyle = '#c0392b'; ctx.lineWidth = 4; ctx.setLineDash([]);
  ctx.beginPath(); ctx.moveTo(ax + 26, ay - 18);
  ctx.quadraticCurveTo((ax + hx) / 2, ay - 62, hx - 22, hy - 22); ctx.stroke();
  ctx.fillStyle = '#c0392b'; rr((ax + hx) / 2 - 40, ay - 66, 104, 24, 12); ctx.fill();
  tx('BOLT 17 KILL', (ax + hx) / 2 + 12, ay - 53, 14, '#fff', 900, 'center');
  drawPanel(); drawBottom();
}
function drawTextScreen(title, lines, accent) {
  ctx.fillStyle = C.ink; ctx.fillRect(0, 0, 1024, 640);
  ctx.fillStyle = C.cream; rr(40, 36, 944, 568, 16); ctx.fill();
  tx(title, 72, 84, 34, accent || C.red, 900);
  lines.forEach((line, i) => {
    const head = line.startsWith('## ');
    tx(head ? line.slice(3) : line, 72, 132 + i * 30, head ? 21 : 18,
      head ? C.ink : '#333a4d', head ? 900 : 600);
  });
}
function drawResolved() {
  drawTextScreen('WILL FORGED — WHY EVERY NUMBER LANDED',
    ['## Option 3 taken: the Wax Seal rewrites one heir']
      .concat(resolveOption(3))
      .concat(['', '## What ending blind would have cost',
        'Option 1: Bram 18 takes curse 11 + bite 8 and dies,',
        'his shield 10 inherits to Ines, and the Executor',
        'still collects the fang. Blind play is negative-EV.',
        '', 'Next battle: 9 wills pending, Executor 96/150.']));
}
function drawCodex() {
  const lines = ['## 20 classes, each with its own will shape'];
  for (let i = 0; i < WB_CLASSES.length; i += 4) {
    lines.push(WB_CLASSES.slice(i, i + 4).join(' · '));
  }
  lines.push('', '## 72 will combos: 12 gifts x 6 heirs',
    WB_WILL_GIFTS.join(' · '), WB_WILL_HEIRS.join(' · '),
    '', '## 22 terrains price the inheritance',
    WB_TERRAINS.slice(0, 6).map(t => t[1] + ': ' + t[2]).join('  |  '),
    WB_TERRAINS.slice(6, 12).map(t => t[1] + ': ' + t[2]).join('  |  '),
    '', '96 skills = 12 roots x 8 endings, all exact, no miss roll.');
  drawTextScreen('CODEX — EVERY DEATH IS INHERITED', lines, C.teal);
}
function drawLedger() {
  const lines = ['## 44 battles across 4 acts, 14 bosses break the law'];
  for (let i = 0; i < WB_BOSSES.length; i += 3) {
    lines.push(WB_BOSSES.slice(i, i + 3).join(' · '));
  }
  lines.push('', '## How each boss breaks inheritance',
    'THE EXECUTOR collects every foe weapon (+6 fang today).',
    'The Second Heir inherits twice. Mother Probate contests',
    'your forge. Saint of Debts makes debt gifts heal foes.',
    '', '40 relics (5 kinds x 8 houses) · 28 foes · 96 skills.',
    'Battle 19/44 · R5 · 9 wills pending · Bram must not inherit.');
  drawTextScreen('CAMPAIGN LEDGER — THE ESTATE WAR', lines, C.purple);
}
function drawScreen(name) {
  if (name === 'resolved') drawResolved();
  else if (name === 'codex') drawCodex();
  else if (name === 'ledger') drawLedger();
  else drawCover();
}
