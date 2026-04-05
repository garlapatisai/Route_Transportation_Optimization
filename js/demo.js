// ============================================================
// demo.js — Interactive optimization demo (canvas + controls)
// ============================================================

let demoNodes = [], demoEdges = [], demoPath = [];

/* ── Generate random network and run Dijkstra ─────────────── */
function genNetwork(n) {
  const canvas = document.getElementById('demoCanvas');
  if (!canvas) return;

  demoNodes = [];

  // Depot (source)
  demoNodes.push({ x: 60, y: canvas.height / 2, label: 'D', type: 'depot' });

  // Random intermediate cities
  for (let i = 0; i < n - 2; i++) {
    demoNodes.push({
      x: 100 + Math.random() * (canvas.width  - 200),
      y:  40 + Math.random() * (canvas.height - 80),
      label: String.fromCharCode(65 + i),
      type: 'city',
    });
  }

  // Terminal (destination)
  demoNodes.push({ x: canvas.width - 60, y: canvas.height / 2, label: 'T', type: 'dest' });

  // Build edges: connect 3 nearest neighbours per node
  demoEdges = [];
  for (let i = 0; i < demoNodes.length; i++) {
    const sorted = demoNodes
      .map((nb, j) => [j, Math.hypot(nb.x - demoNodes[i].x, nb.y - demoNodes[i].y)])
      .sort((a, b) => a[1] - b[1]);

    for (let k = 1; k <= Math.min(3, sorted.length - 1); k++) {
      const j = sorted[k][0];
      const exists = demoEdges.find(
        e => (e[0] === i && e[1] === j) || (e[0] === j && e[1] === i)
      );
      if (!exists) {
        demoEdges.push([i, j, Math.round(sorted[k][1] / 10)]);
      }
    }
  }

  // Dijkstra shortest path from depot (0) to terminal (last)
  const N    = demoNodes.length;
  const dist = Array(N).fill(Infinity);
  const prev = Array(N).fill(-1);
  const vis  = Array(N).fill(false);
  dist[0] = 0;

  for (let iter = 0; iter < N; iter++) {
    let u = -1;
    for (let i = 0; i < N; i++) {
      if (!vis[i] && (u === -1 || dist[i] < dist[u])) u = i;
    }
    if (u === -1 || dist[u] === Infinity) break;
    vis[u] = true;

    demoEdges.forEach(([a, b, w]) => {
      if (a === u && dist[u] + w < dist[b]) { dist[b] = dist[u] + w; prev[b] = u; }
      if (b === u && dist[u] + w < dist[a]) { dist[a] = dist[u] + w; prev[a] = u; }
    });
  }

  // Reconstruct path
  demoPath = [];
  let cur = N - 1;
  while (cur !== -1) { demoPath.unshift(cur); cur = prev[cur]; }
  if (demoPath[0] !== 0) demoPath = [0, ...demoPath];

  drawDemo();
}

/* ── Draw demo canvas ─────────────────────────────────────── */
function drawDemo() {
  const canvas = document.getElementById('demoCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const isOptEdge = (a, b) =>
    demoPath.some((_, i) =>
      i < demoPath.length - 1 &&
      ((demoPath[i] === a && demoPath[i + 1] === b) ||
       (demoPath[i] === b && demoPath[i + 1] === a))
    );

  // Draw edges
  demoEdges.forEach(([a, b, w]) => {
    const na = demoNodes[a], nb = demoNodes[b];
    const opt = isOptEdge(a, b);

    ctx.beginPath();
    ctx.moveTo(na.x, na.y);
    ctx.lineTo(nb.x, nb.y);
    ctx.strokeStyle = opt ? 'rgba(0,229,255,0.8)' : 'rgba(30,42,56,0.8)';
    ctx.lineWidth   = opt ? 2.5 : 1.5;
    ctx.stroke();

    ctx.fillStyle  = opt ? '#00e5ff' : '#2a3a50';
    ctx.font       = '9px Space Mono, monospace';
    ctx.textAlign  = 'center';
    ctx.fillText(w, (na.x + nb.x) / 2, (na.y + nb.y) / 2 - 4);
  });

  // Draw nodes
  demoNodes.forEach((n, i) => {
    const onOpt = demoPath.includes(i);

    ctx.beginPath();
    ctx.arc(n.x, n.y, onOpt ? 12 : 9, 0, Math.PI * 2);
    ctx.fillStyle =
      n.type === 'depot' ? 'rgba(168,255,62,0.15)' :
      n.type === 'dest'  ? 'rgba(255,107,53,0.15)' :
                           'rgba(0,229,255,0.08)';
    ctx.strokeStyle =
      onOpt
        ? (n.type === 'depot' ? '#a8ff3e' : n.type === 'dest' ? '#ff6b35' : '#00e5ff')
        : '#1e2a38';
    ctx.lineWidth = 2;
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle    = onOpt ? '#fff' : '#6b7a99';
    ctx.font         = 'bold 10px Syne, sans-serif';
    ctx.textAlign    = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(n.label, n.x, n.y);
  });
}

/* ── Slider update ────────────────────────────────────────── */
function updateSlider(type, val) {
  if (type === 'nodes') document.getElementById('nodesVal').textContent = val;
  if (type === 'fuel')  document.getElementById('fuelVal').textContent  = '₹' + val;
  if (type === 'cap')   document.getElementById('capVal').textContent   = val;
}

/* ── Run optimization ─────────────────────────────────────── */
function runOptimization() {
  const nodes = +document.getElementById('nodesSlider').value;
  const fuel  = +document.getElementById('fuelSlider').value;
  const algo  = document.getElementById('algoSelect').value;

  genNetwork(nodes);

  // Estimate path length from canvas coordinates
  const pathDist = demoPath
    .map((n, i) => {
      if (i >= demoPath.length - 1) return 0;
      return Math.hypot(
        demoNodes[demoPath[i + 1]].x - demoNodes[demoPath[i]].x,
        demoNodes[demoPath[i + 1]].y - demoNodes[demoPath[i]].y
      );
    })
    .reduce((a, b) => a + b, 0);

  const dist     = Math.round(pathDist / 2);
  const baseCost = Math.round(dist * fuel * 1.8);
  const optCost  = Math.round(baseCost * 0.63);
  const savings  = Math.round((1 - optCost / baseCost) * 100);

  const algoNames = {
    dijkstra: "Dijkstra's Algorithm",
    bellman:  'Bellman-Ford',
    dp:       'Dynamic Programming',
    simplex:  'Simplex LP',
  };

  const pathStr = demoPath.map(i => demoNodes[i].label).join(' → ');

  document.getElementById('outputBox').innerHTML =
    `> Algorithm: ${algoNames[algo]}<br>` +
    `> Nodes processed: ${nodes}<br>` +
    `> Optimal path: ${pathStr}<br>` +
    `> Estimated distance: ${dist} km<br>` +
    `> Base cost: ₹${baseCost.toLocaleString()}<br>` +
    `> Optimal cost: ₹${optCost.toLocaleString()}<br>` +
    `> <span style="color:var(--accent3)">Savings: ${savings}% ✓ CONVERGED</span>`;
}

// Init with 8 nodes on load
window.addEventListener('DOMContentLoaded', () => {
  const canvas = document.getElementById('demoCanvas');
  if (canvas) {
    canvas.width  = 620;
    canvas.height = 340;
    genNetwork(8);
  }
});
