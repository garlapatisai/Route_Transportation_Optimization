// ============================================================
// main.js — DOM building, scroll animations, nav
// ============================================================

/* ── Build Problem Cards ────────────────────────────────────── */
function buildProblemCards() {
  const container = document.getElementById('problemCards');
  if (!container) return;

  DATA.problemCards.forEach((c, i) => {
    const card = document.createElement('div');
    card.className = 'card';
    card.style.animationDelay = `${i * 0.1}s`;
    card.innerHTML = `
      <div class="card-icon">${c.icon}</div>
      <div class="card-title">${c.title}</div>
      <div class="card-desc">${c.desc}</div>
    `;
    container.appendChild(card);
  });
}

/* ── Build Formula Grid ─────────────────────────────────────── */
function buildFormulaGrid() {
  const container = document.getElementById('formulaGrid');
  if (!container) return;

  DATA.formulas.forEach(f => {
    const card = document.createElement('div');
    card.className = 'formula-card';
    card.innerHTML = `
      <div class="formula-label">${f.label}</div>
      <div class="formula-expr">${f.expr.replace(/\n/g, '<br>')}</div>
      <div class="formula-desc">${f.desc}</div>
    `;
    container.appendChild(card);
  });
}

/* ── Build Algorithm Table ──────────────────────────────────── */
function buildAlgoTable() {
  const table = document.getElementById('algoTable');
  if (!table) return;

  table.innerHTML = `
    <thead>
      <tr>
        <th>Algorithm</th>
        <th>Technique Type</th>
        <th>Time Complexity</th>
        <th>Application</th>
        <th>Convergence</th>
        <th>Status</th>
      </tr>
    </thead>
    <tbody></tbody>
  `;
  const tbody = table.querySelector('tbody');

  DATA.algorithms.forEach(a => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${a.name}</td>
      <td>${a.type}</td>
      <td>${a.complexity}</td>
      <td>${a.application}</td>
      <td>${a.convergence}</td>
      <td><span class="badge ${a.badge.cls}">${a.badge.text}</span></td>
    `;
    tbody.appendChild(tr);
  });
}

/* ── Build Metrics List ─────────────────────────────────────── */
function buildMetrics() {
  const container = document.getElementById('metricsList');
  if (!container) return;

  DATA.metrics.forEach(m => {
    const row = document.createElement('div');
    row.className = 'metric-row';
    row.innerHTML = `
      <div class="metric-top">
        <span class="metric-name">${m.name}</span>
        <span class="metric-val">${m.val}</span>
      </div>
      <div class="metric-bar-bg">
        <div class="metric-bar-fill" style="width:0%;background:${m.color};" data-target="${m.target}"></div>
      </div>
    `;
    container.appendChild(row);
  });
}

/* ── Build Route Results Table ──────────────────────────────── */
function buildRouteTable() {
  const table = document.getElementById('routeTable');
  if (!table) return;

  table.innerHTML = `
    <thead>
      <tr>
        <th>Route</th>
        <th>Distance (km)</th>
        <th>Base Cost (₹)</th>
        <th>Opt. Cost (₹)</th>
        <th>Savings</th>
      </tr>
    </thead>
    <tbody></tbody>
  `;
  const tbody = table.querySelector('tbody');

  DATA.routeResults.forEach(r => {
    const tr = document.createElement('tr');
    if (r.highlight) tr.className = 'highlight';
    if (r.bold) tr.style.fontWeight = '700';
    tr.innerHTML = `
      <td>${r.route}</td>
      <td>${r.dist}</td>
      <td>${r.base}</td>
      <td>${r.opt}</td>
      <td class="delta-pos">${r.save}</td>
    `;
    tbody.appendChild(tr);
  });
}

/* ── Build Algorithm Results Table ─────────────────────────── */
function buildAlgoResultTable() {
  const table = document.getElementById('algoResultTable');
  if (!table) return;

  table.innerHTML = `
    <thead>
      <tr>
        <th>Method</th>
        <th>Iterations</th>
        <th>Runtime (ms)</th>
        <th>Optimality</th>
      </tr>
    </thead>
    <tbody></tbody>
  `;
  const tbody = table.querySelector('tbody');

  DATA.algoResults.forEach((a, i) => {
    const tr = document.createElement('tr');
    if (i === 0) tr.className = 'highlight';
    tr.innerHTML = `
      <td>${a.method}</td>
      <td>${a.iter}</td>
      <td>${a.runtime}</td>
      <td class="${a.pos ? 'delta-pos' : 'delta-neg'}">${a.opt}</td>
    `;
    tbody.appendChild(tr);
  });
}

/* ── Build Tags ─────────────────────────────────────────────── */
function buildTags() {
  const container = document.getElementById('tagRow');
  if (!container) return;
  DATA.tags.forEach(t => {
    const span = document.createElement('span');
    span.className = 'tag';
    span.textContent = t;
    container.appendChild(span);
  });
}

/* ── Build Flow Diagram ─────────────────────────────────────── */
function buildFlow() {
  const container = document.getElementById('flowDiagram');
  if (!container) return;

  DATA.flow.forEach(row => {
    const rowEl = document.createElement('div');
    rowEl.className = 'flow';

    row.forEach((node, i) => {
      const el = document.createElement('div');
      el.className = 'flow-node';
      if (node.active) el.classList.add('active');
      if (node.style === 'opt')  el.style.cssText = 'background:rgba(0,229,255,0.05);border-color:rgba(0,229,255,0.3);';
      if (node.style === 'done') el.style.cssText = 'background:rgba(168,255,62,0.08);border-color:rgba(168,255,62,0.3);color:var(--accent3);';
      el.textContent = node.label;
      rowEl.appendChild(el);

      if (i < row.length - 1) {
        const arrow = document.createElement('div');
        arrow.className = 'flow-arrow';
        arrow.textContent = '→';
        rowEl.appendChild(arrow);
      }
    });

    container.appendChild(rowEl);
  });
}

/* ── Scroll-triggered animations ───────────────────────────── */
function initScrollObserver() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        // Animate metric bars when section comes into view
        e.target.querySelectorAll('.metric-bar-fill').forEach(bar => {
          setTimeout(() => { bar.style.width = bar.dataset.target + '%'; }, 200);
        });
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('[data-animate]').forEach(el => observer.observe(el));
}

/* ── Nav scroll helper ──────────────────────────────────────── */
function scrollTo(id) {
  // Update active pill
  document.querySelectorAll('.nav-pill').forEach(p => p.classList.remove('active'));
  event.target.classList.add('active');

  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/* ── Init everything on DOM ready ───────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  buildProblemCards();
  buildFormulaGrid();
  buildAlgoTable();
  buildMetrics();
  buildRouteTable();
  buildAlgoResultTable();
  buildTags();
  buildFlow();
  renderBarChart();
  renderLineChart();
  initScrollObserver();
});
