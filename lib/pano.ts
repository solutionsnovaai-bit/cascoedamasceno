// Passagem entre páginas: um pano vinho entra com a curva do D e sai com a curva do C.
export function desenhaPano(g: CanvasRenderingContext2D, w: number, h: number, p: number, abrindo: boolean) {
  g.clearRect(0, 0, w, h);
  const b = Math.min(w * 0.42, h * 0.62), x = abrindo ? p * (w + b) : -b + p * (w + b), ry = h * 0.78;
  const curva = (dx: number, lado: 1 | -1) => { g.beginPath(); if (lado === 1) { g.moveTo(-2, -2); g.lineTo(dx, -2); } else { g.moveTo(w + 2, -2); g.lineTo(dx, -2); }
    for (let i = 0; i <= 40; i++) { const y = (i / 40) * h, k = (y - h / 2) / ry; g.lineTo(dx + lado * b * (Math.sqrt(1 - k * k) - 0.64) / 0.36, y); }
    if (lado === 1) g.lineTo(-2, h + 2); else g.lineTo(w + 2, h + 2); g.closePath(); };
  if (abrindo) { if (p <= 0) { g.fillStyle = "#2a0710"; g.fillRect(0, 0, w, h); return; } curva(x + b * 0.09, -1); g.fillStyle = "#8f2438"; g.fill(); curva(x + b * 0.2, -1); g.fillStyle = "#2a0710"; g.fill(); if (p < 0.02) { g.fillRect(0, 0, w, h); } }
  else { curva(x, 1); g.fillStyle = "#8f2438"; g.fill(); curva(x - b * 0.12 * (1 - p), 1); g.fillStyle = "#2a0710"; g.fill(); if (p >= 1) g.fillRect(0, 0, w, h); }
}
