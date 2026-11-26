// Charts drawn in code on <canvas> — no libraries, no network.
// donutChart: spending by category. barChart: income vs spending by month.

export function donutChart(canvas, slices) {
  const ctx = canvas.getContext('2d');
  const dpr = window.devicePixelRatio || 1;
  const w = canvas.clientWidth || 300;
  const h = canvas.clientHeight || 300;
  canvas.width = w * dpr;
  canvas.height = h * dpr;
  ctx.scale(dpr, dpr);
  ctx.clearRect(0, 0, w, h);
  const cx = w / 2;
  const cy = h / 2;
  const outer = Math.min(w, h) / 2 - 6;
  const inner = outer * 0.58;
  const total = slices.reduce((s, x) => s + x.value, 0) || 1;
  let angle = -Math.PI / 2;
  for (const s of slices) {
    const sweep = (s.value / total) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, outer, angle, angle + sweep);
    ctx.closePath();
    ctx.fillStyle = s.color;
    ctx.fill();
    angle += sweep;
  }
  ctx.globalCompositeOperation = 'destination-out';
  ctx.beginPath();
  ctx.arc(cx, cy, inner, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalCompositeOperation = 'source-over';
  ctx.fillStyle = '#24312c';
  ctx.font = '700 26px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('$' + Math.round(total).toLocaleString('en-US'), cx, cy - 10);
  ctx.font = '13px Georgia, serif';
  ctx.fillStyle = '#5c6b64';
  ctx.fillText('spent in Nov', cx, cy + 14);
}

export function barChart(canvas, months) {
  const ctx = canvas.getContext('2d');
  const dpr = window.devicePixelRatio || 1;
  const w = canvas.clientWidth || 640;
  const h = canvas.clientHeight || 260;
  canvas.width = w * dpr;
  canvas.height = h * dpr;
  ctx.scale(dpr, dpr);
  ctx.clearRect(0, 0, w, h);
  const padL = 52;
  const padB = 26;
  const padT = 12;
  const plotW = w - padL - 12;
  const plotH = h - padT - padB;
  const max = Math.max(...months.flatMap((m) => [m.income, m.spent])) * 1.08;
  ctx.font = '11px system-ui, sans-serif';
  ctx.fillStyle = '#5c6b64';
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  for (let i = 0; i <= 4; i += 1) {
    const v = (max / 1.08 / 4) * i;
    const y = padT + plotH - (v / max) * plotH;
    ctx.fillText('$' + Math.round(v).toLocaleString('en-US'), padL - 8, y);
    ctx.strokeStyle = '#e3e8e4';
    ctx.beginPath();
    ctx.moveTo(padL, y);
    ctx.lineTo(w - 12, y);
    ctx.stroke();
  }
  const groupW = plotW / months.length;
  const barW = Math.min(22, (groupW - 18) / 2);
  months.forEach((m, i) => {
    const gx = padL + i * groupW + (groupW - barW * 2 - 6) / 2;
    const ih = (m.income / max) * plotH;
    const sh = (m.spent / max) * plotH;
    ctx.fillStyle = '#2e6f5e';
    ctx.fillRect(gx, padT + plotH - ih, barW, ih);
    ctx.fillStyle = '#c07a2a';
    ctx.fillRect(gx + barW + 6, padT + plotH - sh, barW, sh);
    ctx.fillStyle = '#24312c';
    ctx.textAlign = 'center';
    ctx.font = '12px system-ui, sans-serif';
    ctx.fillText(m.month, gx + barW + 3, h - 10);
  });
  ctx.textAlign = 'left';
  ctx.font = '12px system-ui, sans-serif';
  ctx.fillStyle = '#2e6f5e';
  ctx.fillText('■ Income', padL, 10);
  ctx.fillStyle = '#c07a2a';
  ctx.fillText('■ Spent', padL + 76, 10);
}
