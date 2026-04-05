// ============================================================
// network.js — Hero animated network graph
// ============================================================

(function () {
  const canvas  = document.getElementById('heroCanvas');
  if (!canvas) return;
  const ctx     = canvas.getContext('2d');
  canvas.width  = 500;
  canvas.height = 320;

  const nodes   = DATA.heroNodes;
  const edges   = DATA.heroEdges;
  const optPath = DATA.heroOptPath;
  let animT     = 0;

  function isOptEdge(a, b) {
    return optPath.some((_, i) =>
      i < optPath.length - 1 &&
      ((optPath[i] === a && optPath[i + 1] === b) ||
       (optPath[i] === b && optPath[i + 1] === a))
    );
  }

  function drawFrame() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw edges
    edges.forEach(([a, b, w]) => {
      const na = nodes[a], nb = nodes[b];
      const opt = isOptEdge(a, b);

      ctx.beginPath();
      ctx.moveTo(na.x, na.y);
      ctx.lineTo(nb.x, nb.y);
      ctx.strokeStyle = opt ? 'rgba(0,229,255,0.7)' : 'rgba(30,42,56,0.9)';
      ctx.lineWidth   = opt ? 2.5 : 1.5;
      ctx.stroke();

      // Edge weight label
      ctx.fillStyle = opt ? '#00e5ff' : '#3a4a60';
      ctx.font = '10px Space Mono, monospace';
      ctx.textAlign = 'center';
      ctx.fillText(w, (na.x + nb.x) / 2, (na.y + nb.y) / 2 - 4);
    });

    // Animated dot travelling along opt path
    if (optPath.length > 1) {
      const seg = Math.floor(animT) % (optPath.length - 1);
      const t   = animT % 1;
      const na  = nodes[optPath[seg]];
      const nb  = nodes[optPath[seg + 1]];
      const dx  = nb.x - na.x;
      const dy  = nb.y - na.y;
      const px  = na.x + dx * t;
      const py  = na.y + dy * t;

      ctx.beginPath();
      ctx.arc(px, py, 5, 0, Math.PI * 2);
      ctx.fillStyle  = '#a8ff3e';
      ctx.shadowColor = '#a8ff3e';
      ctx.shadowBlur  = 12;
      ctx.fill();
      ctx.shadowBlur  = 0;
    }

    // Draw nodes
    nodes.forEach((n, i) => {
      const onOpt = optPath.includes(i);

      // Circle fill
      ctx.beginPath();
      ctx.arc(n.x, n.y, onOpt ? 10 : 8, 0, Math.PI * 2);
      ctx.fillStyle =
        n.type === 'source' ? 'rgba(168,255,62,0.15)' :
        n.type === 'dest'   ? 'rgba(255,107,53,0.15)' :
                              'rgba(0,229,255,0.08)';
      ctx.strokeStyle =
        onOpt
          ? (n.type === 'source' ? '#a8ff3e' : n.type === 'dest' ? '#ff6b35' : '#00e5ff')
          : '#1e2a38';
      ctx.lineWidth = 2;
      ctx.fill();
      ctx.stroke();

      // Label
      ctx.fillStyle     = onOpt ? '#e8f0fe' : '#6b7a99';
      ctx.font          = 'bold 9px Syne, sans-serif';
      ctx.textAlign     = 'center';
      ctx.textBaseline  = 'middle';
      ctx.fillText(n.label, n.x, n.y);
    });

    animT += 0.012;
    requestAnimationFrame(drawFrame);
  }

  drawFrame();
})();
