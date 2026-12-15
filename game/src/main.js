// WILLBOUND entry: keyboard and mouse over the exact forecast.
// 1/2/3 take the priced option, E ends the turn blind (option 1, the
// negative-EV line), U undoes free before confirm, C codex, M ledger,
// Esc back to battle. Clicking a hero shows that hero's will.
'use strict';

let wbScreen = (location.hash || '#cover').slice(1);
let wbChosen = 0;
function wbShow(name) { wbScreen = name; drawScreen(name); }
wbShow(wbScreen);
document.addEventListener('keydown', ev => {
  const k = ev.key.toLowerCase();
  if (k === '1' || k === '2' || k === '3') {
    wbChosen = Number(k); wbShow('resolved');
  } else if (k === 'e') { wbChosen = 1; wbShow('resolved'); }
  else if (k === 'u' || k === 'escape') wbShow('cover');
  else if (k === 'c') wbShow('codex');
  else if (k === 'm') wbShow('ledger');
});
cv.addEventListener('click', ev => {
  const r = cv.getBoundingClientRect();
  const px = (ev.clientX - r.left) * 1024 / r.width;
  const py = (ev.clientY - r.top) * 640 / r.height;
  if (wbScreen !== 'cover') { wbShow('cover'); return; }
  for (const u of WB_UNITS) {
    const [cx, cy] = tileXY(u.x, u.y);
    if (Math.abs(px - cx) < 34 && Math.abs(py - cy) < 40) {
      drawCover();
      ctx.fillStyle = C.ink; rr(14, 56, 430, 34, 8); ctx.fill();
      tx(u.name + ' will: ' + u.will, 28, 74, 16, '#f6d488', 800);
      return;
    }
  }
});
