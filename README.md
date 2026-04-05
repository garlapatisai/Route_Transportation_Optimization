# Route & Transportation Cost Optimization
### Numerical Methods Project — B.Tech CSE / MATH 2024–25

---

## 📁 Project Structure

```
route-optimization/
│
├── index.html              ← Main HTML entry point
│
├── css/
│   └── style.css           ← All styles & CSS variables
│
├── js/
│   ├── data.js             ← All static data (nodes, edges, tables)
│   ├── charts.js           ← Bar chart & convergence line chart
│   ├── network.js          ← Hero animated network canvas
│   ├── demo.js             ← Interactive demo (Dijkstra + controls)
│   └── main.js             ← DOM building, scroll animations, nav
│
└── README.md               ← This file
```

---

## 🚀 How to Run

### Option 1 — Open directly (no server needed)
Just double-click `index.html` — it opens in any modern browser.

### Option 2 — VS Code Live Server (recommended)
1. Install the **Live Server** extension in VS Code
2. Right-click `index.html` → **Open with Live Server**
3. App opens at `http://127.0.0.1:5500`

---

## 📐 What's Inside

| Section | Description |
|---------|-------------|
| **Hero** | Animated live network graph with shortest-path highlight |
| **01 Problem Formulation** | Objective function, constraints, network model |
| **02 Mathematical Formulation** | 6 key formulae (Dijkstra, Simplex, DP, Bellman-Ford…) |
| **03 Numerical Algorithms** | Comparison table of 7 algorithms |
| **04 Interactive Demo** | Adjust nodes/fuel/capacity, select algorithm, run live |
| **05 Analysis & Visualizations** | Bar chart, convergence chart, metrics, tableau |
| **06 Optimization Results** | Route performance + algorithm runtime tables |
| **07 Methodology Pipeline** | Step-by-step processing flow |

---

## 🔢 Algorithms Covered

1. **Dijkstra's Algorithm** — O((V+E) log V)
2. **Simplex Method (LP)** — Transportation tableau solver
3. **MODI / UV Method** — Optimality test for LP tables
4. **Bellman-Ford** — Handles negative weights
5. **Held-Karp DP** — Exact TSP for small networks
6. **Gradient Descent** — Parameter tuning
7. **North-West Corner** — Initial BFS for transport LP

---

## 🎯 Key Results

- Minimum total cost: **₹34,597**
- Cost reduction achieved: **37.2%**
- Route efficiency: **91.4%**
- Best route: **A → C → F** (33.3% saving)

---

## 🛠 Technologies

- Pure **HTML5 / CSS3 / Vanilla JavaScript** — no frameworks, no build tools
- **Canvas API** for network graph and convergence chart
- **Google Fonts** — Syne + Space Mono
- **IntersectionObserver** for scroll animations

---


