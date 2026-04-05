// ============================================================
// charts.js — Bar chart & convergence line chart rendering
// ============================================================

/* ── Bar Chart ──────────────────────────────────────────────── */
function renderBarChart() {
  const container = document.getElementById('barChart');
  if (!container) return;
  container.innerHTML = '';

  DATA.barData.forEach((d, i) => {
    const maxV = 130;
    const grp = document.createElement('div');
    grp.className = 'bar-group';

    const wrap = document.createElement('div');
    wrap.className = 'bar-wrap';

    // Before bar (grey)
    const b1 = document.createElement('div');
    b1.className = 'bar';
    b1.style.cssText = `height:0;background:rgba(107,122,153,0.3);flex:1;transition-delay:${i * 0.1}s`;
    b1.setAttribute('data-val', '₹' + d.before + 'k');
    b1.dataset.h = Math.round((d.before / maxV) * 100) + '%';

    // After bar (coloured)
    const b2 = document.createElement('div');
    b2.className = 'bar';
    b2.style.cssText = `height:0;background:${d.color};flex:1;transition-delay:${i * 0.1 + 0.05}s`;
    b2.setAttribute('data-val', '₹' + d.after + 'k');
    b2.dataset.h = Math.round((d.after / maxV) * 100) + '%';

    wrap.appendChild(b1);
    wrap.appendChild(b2);

    const lbl = document.createElement('div');
    lbl.className = 'bar-label';
    lbl.textContent = d.label;

    grp.appendChild(wrap);
    grp.appendChild(lbl);
    container.appendChild(grp);

    // Animate heights after a short delay
    setTimeout(() => {
      b1.style.height = b1.dataset.h;
      b2.style.height = b2.dataset.h;
    }, 600 + i * 100);
  });
}

/* ── Convergence Line Chart ─────────────────────────────────── */
function renderLineChart() {
  const canvas = document.getElementById('lineChart');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  canvas.width  = 400;
  canvas.height = 140;

  const data = DATA.convergenceData;
  const pad = 20, w = canvas.width - pad * 2, h = 100;
  const maxV = 100, minV = 30;

  // Grid lines
  ctx.strokeStyle = 'rgba(0,229,255,0.15)';
  ctx.lineWidth   = 1;
  for (let i = 0; i < 5; i++) {
    const y = pad + i * (h / 4);
    ctx.beginPath(); ctx.moveTo(pad, y); ctx.lineTo(pad + w, y); ctx.stroke();
  }

  // Gradient fill
  const grad = ctx.createLinearGradient(0, pad, 0, pad + h);
  grad.addColorStop(0, 'rgba(0,229,255,0.25)');
  grad.addColorStop(1, 'rgba(0,229,255,0)');

  ctx.beginPath();
  data.forEach((v, i) => {
    const x = pad + i * (w / (data.length - 1));
    const y = pad + h - ((v - minV) / (maxV - minV)) * h;
    i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
  });
  ctx.lineTo(pad + w, pad + h);
  ctx.lineTo(pad,     pad + h);
  ctx.closePath();
  ctx.fillStyle = grad;
  ctx.fill();

  // Line
  ctx.beginPath();
  data.forEach((v, i) => {
    const x = pad + i * (w / (data.length - 1));
    const y = pad + h - ((v - minV) / (maxV - minV)) * h;
    i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
  });
  ctx.strokeStyle = '#00e5ff';
  ctx.lineWidth   = 2;
  ctx.stroke();

  // Dots
  data.forEach((v, i) => {
    const x = pad + i * (w / (data.length - 1));
    const y = pad + h - ((v - minV) / (maxV - minV)) * h;
    ctx.beginPath();
    ctx.arc(x, y, 2.5, 0, Math.PI * 2);
    ctx.fillStyle = '#00e5ff';
    ctx.fill();
  });

  // X-axis labels
  ctx.fillStyle  = '#6b7a99';
  ctx.font       = '9px Space Mono, monospace';
  ctx.textAlign  = 'center';
  ['Iter 1', '5', '10', '15', '20'].forEach((l, i) => {
    ctx.fillText(l, pad + i * (w / 4), pad + h + 14);
  });

  // Y-axis labels
  ctx.textAlign = 'right';
  ['100', '75', '50', '35'].forEach((l, i) => {
    ctx.fillText(l, pad - 4, pad + i * (h / 3) + 4);
  });
}
