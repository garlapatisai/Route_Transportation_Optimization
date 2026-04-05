// ============================================================
// data.js — All static project data
// ============================================================

const DATA = {

  // ── Problem cards ──────────────────────────────────────────
  problemCards: [
    {
      icon: '🎯',
      title: 'Objective Function',
      desc: 'Minimize total transportation cost Z = Σ cᵢⱼ · xᵢⱼ across all routes, where cᵢⱼ is unit cost and xᵢⱼ is flow on arc (i,j).',
    },
    {
      icon: '⚖️',
      title: 'Constraints',
      desc: 'Supply: Σ xᵢⱼ ≤ Sᵢ. Demand: Σ xᵢⱼ ≥ Dⱼ. Non-negativity: xᵢⱼ ≥ 0. Capacity: xᵢⱼ ≤ Uᵢⱼ.',
    },
    {
      icon: '🔢',
      title: 'Numerical Approach',
      desc: 'Applies iterative numerical methods, graph theory algorithms, and linear programming to find globally optimal or near-optimal solutions.',
    },
    {
      icon: '🗺️',
      title: 'Network Model',
      desc: 'G = (V, E) where V = {warehouses, hubs, destinations} and E = {feasible routes with cost/capacity attributes}.',
    },
    {
      icon: '📊',
      title: 'Cost Factors',
      desc: 'Distance, fuel consumption, vehicle capacity utilization, toll charges, delivery time penalties, and CO₂ emission costs.',
    },
    {
      icon: '✅',
      title: 'Deliverables',
      desc: 'Optimal route assignment, minimum cost matrix, convergence analysis, and sensitivity analysis of key parameters.',
    },
  ],

  // ── Formulas ───────────────────────────────────────────────
  formulas: [
    {
      label: 'Objective Function',
      expr: 'min Z = Σᵢ Σⱼ cᵢⱼ · xᵢⱼ\nsubject to all constraints',
      desc: 'Minimize total cost over all source-destination pairs. Linear programming formulation.',
    },
    {
      label: 'Dijkstra Relaxation',
      expr: 'd[v] = min(d[v], d[u] + w(u,v))\n∀ v ∈ adj(u)',
      desc: 'Edge relaxation in Dijkstra\'s shortest path — core numerical update step.',
    },
    {
      label: 'Transportation Tableau',
      expr: 'Σⱼ xᵢⱼ = aᵢ  (supply)\nΣᵢ xᵢⱼ = bⱼ  (demand)',
      desc: 'Balanced transportation problem. Solved via North-West Corner + MODI method.',
    },
    {
      label: 'Dynamic Programming',
      expr: 'f(i,S) = min_{j∈S}[c(i,j) +\n         f(j, S\\{j})]',
      desc: 'Held-Karp recurrence for TSP. Exponential state space, polynomial per state.',
    },
    {
      label: 'Gradient Descent Update',
      expr: 'θₙ₊₁ = θₙ − α · ∇C(θₙ)\nα = learning rate',
      desc: 'Continuous cost function minimization. Used for toll/fuel rate parameter tuning.',
    },
    {
      label: 'Bellman-Ford DP',
      expr: 'd[u][k] = min(d[u][k-1],\n min_{v}[d[v][k-1] + w(v,u)])',
      desc: 'Handles negative edge weights. k = number of edges. Iterates n-1 times.',
    },
  ],

  // ── Algorithm table ────────────────────────────────────────
  algorithms: [
    {
      name: 'Dijkstra\'s Algorithm',
      type: 'Graph / Greedy',
      complexity: 'O((V+E) log V)',
      application: 'Single-source shortest path with non-negative weights',
      convergence: 'Exact, one pass',
      badge: { text: 'PRIMARY', cls: 'badge-green' },
    },
    {
      name: 'Simplex Method',
      type: 'Linear Programming',
      complexity: 'O(m²n) per pivot',
      application: 'Transportation tableau — supply/demand balance',
      convergence: 'Exact, finite pivots',
      badge: { text: 'PRIMARY', cls: 'badge-green' },
    },
    {
      name: 'MODI / UV Method',
      type: 'Iterative / LP',
      complexity: 'O(mn)',
      application: 'Optimality test for transportation tables',
      convergence: 'Exact, iterative',
      badge: { text: 'SECONDARY', cls: 'badge-blue' },
    },
    {
      name: 'Bellman-Ford',
      type: 'Dynamic Programming',
      complexity: 'O(VE)',
      application: 'Shortest path with possible negative tolls/rebates',
      convergence: 'Exact, V-1 iterations',
      badge: { text: 'SECONDARY', cls: 'badge-blue' },
    },
    {
      name: 'Held-Karp (TSP-DP)',
      type: 'Dynamic Programming',
      complexity: 'O(2ⁿ · n²)',
      application: 'Vehicle routing — optimal tour for small n',
      convergence: 'Exact, exponential',
      badge: { text: 'HEURISTIC', cls: 'badge-orange' },
    },
    {
      name: 'Gradient Descent',
      type: 'Continuous Optimization',
      complexity: 'O(k · n)',
      application: 'Parameter tuning, fuel/cost model fitting',
      convergence: 'Local min, learning rate',
      badge: { text: 'SUPPORT', cls: 'badge-orange' },
    },
    {
      name: 'North-West Corner',
      type: 'Initial BFS',
      complexity: 'O(m+n)',
      application: 'Initial feasible solution for transportation LP',
      convergence: 'Feasible, not optimal',
      badge: { text: 'INIT', cls: 'badge-blue' },
    },
  ],

  // ── Metrics ────────────────────────────────────────────────
  metrics: [
    { name: 'Cost Reduction',       val: '37.2%', target: 37,  color: 'var(--accent3)' },
    { name: 'Route Efficiency',     val: '91.4%', target: 91,  color: 'var(--accent)'  },
    { name: 'Capacity Utilization', val: '78.6%', target: 79,  color: 'var(--accent2)' },
    { name: 'Fuel Savings',         val: '29.1%', target: 29,  color: '#a78bfa'        },
    { name: 'On-Time Delivery',     val: '96.3%', target: 96,  color: 'var(--accent3)' },
  ],

  // ── Bar chart data ─────────────────────────────────────────
  barData: [
    { label: 'R1', before: 85,  after: 57, color: 'var(--accent)'  },
    { label: 'R2', before: 119, after: 89, color: 'var(--accent3)' },
    { label: 'R3', before: 52,  after: 31, color: 'var(--accent2)' },
    { label: 'R4', before: 99,  after: 74, color: '#a78bfa'        },
    { label: 'R5', before: 126, after: 95, color: 'var(--accent)'  },
  ],

  // ── Convergence data ───────────────────────────────────────
  convergenceData: [100,82,68,59,53,49,45,42,40,38,37,36.5,36.2,36,35.8,35.6,35.5,35.4,35.3,35.2],

  // ── Route results ──────────────────────────────────────────
  routeResults: [
    { route: 'A → C → F',      dist: 142, base: '8,520',  opt: '5,680',  save: '-33.3%', highlight: true  },
    { route: 'A → B → D → F', dist: 198, base: '11,880', opt: '8,910',  save: '-25.0%', highlight: false },
    { route: 'B → E → G',     dist: 87,  base: '5,220',  opt: '3,132',  save: '-40.0%', highlight: true  },
    { route: 'C → D → H',     dist: 165, base: '9,900',  opt: '7,425',  save: '-25.0%', highlight: false },
    { route: 'D → F → H',     dist: 210, base: '12,600', opt: '9,450',  save: '-25.0%', highlight: false },
    { route: 'TOTAL',          dist: 802, base: '48,120', opt: '34,597', save: '-28.1%', highlight: false, bold: true },
  ],

  // ── Algorithm results ──────────────────────────────────────
  algoResults: [
    { method: 'Dijkstra',      iter: 47,   runtime: '2.3',  opt: 'Exact', pos: true  },
    { method: 'Simplex',       iter: 12,   runtime: '8.7',  opt: 'Exact', pos: true  },
    { method: 'Bellman-Ford',  iter: 63,   runtime: '5.1',  opt: 'Exact', pos: true  },
    { method: 'MODI Method',   iter: 8,    runtime: '3.2',  opt: 'Exact', pos: true  },
    { method: 'Held-Karp DP',  iter: 255,  runtime: '41.6', opt: 'Exact', pos: true  },
    { method: 'Grad. Descent', iter: 1200, runtime: '18.9', opt: '99.4%', pos: false },
  ],

  // ── Tags ───────────────────────────────────────────────────
  tags: ['Min Cost = ₹34,597', 'Nodes = 8', 'Edges = 14', 'Balanced TP'],

  // ── Methodology flow ───────────────────────────────────────
  flow: [
    [
      { label: 'Problem Definition', active: true },
      { label: 'Network Modeling' },
      { label: 'LP Formulation' },
      { label: 'Initial BFS' },
      { label: 'MODI Test' },
    ],
    [
      { label: 'Dijkstra SP',      style: 'opt' },
      { label: 'Simplex Pivot',    style: 'opt' },
      { label: 'Optimality Check', style: 'opt' },
      { label: 'Optimal Solution', style: 'done' },
    ],
  ],

  // ── Hero network ───────────────────────────────────────────
  heroNodes: [
    { x: 60,  y: 160, label: 'S1', type: 'source' },
    { x: 160, y: 60,  label: 'A',  type: 'hub'    },
    { x: 160, y: 260, label: 'B',  type: 'hub'    },
    { x: 260, y: 120, label: 'C',  type: 'hub'    },
    { x: 260, y: 220, label: 'D',  type: 'hub'    },
    { x: 360, y: 80,  label: 'E',  type: 'hub'    },
    { x: 360, y: 240, label: 'F',  type: 'hub'    },
    { x: 440, y: 160, label: 'T1', type: 'dest'   },
  ],
  heroEdges: [
    [0,1,12],[0,2,18],[1,3,8],[1,4,15],[2,3,11],[2,4,7],
    [3,5,9],[3,6,14],[4,5,16],[4,6,10],[5,7,6],[6,7,8],
  ],
  heroOptPath: [0, 1, 3, 5, 7],
};
