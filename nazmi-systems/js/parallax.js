// Parallax on hero background
window.addEventListener('scroll', () => {
  const bg = document.getElementById('hero-bg');
  if (bg) bg.style.transform = `scale(1.06) translateY(${window.scrollY * 0.12}px)`;
});

// Dynamic canvas arc network — city connection style
(function () {
  const canvas = document.getElementById('hero-network');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  function resize() {
    canvas.width  = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  // Node positions as % of canvas size, anchored near building tops like the image
  const nodeDefs = [
    { rx: 0.07, ry: 0.52 },
    { rx: 0.19, ry: 0.42 },
    { rx: 0.33, ry: 0.38 },
    { rx: 0.45, ry: 0.30 },
    { rx: 0.56, ry: 0.26 },
    { rx: 0.67, ry: 0.32 },
    { rx: 0.78, ry: 0.35 },
    { rx: 0.88, ry: 0.38 },
    { rx: 0.96, ry: 0.44 },
  ];

  // Arc connections (pairs of node indices)
  const arcDefs = [
    [0, 3], [0, 4], [1, 4], [1, 5],
    [2, 5], [2, 6], [3, 6], [3, 7],
    [4, 7], [4, 8], [5, 8], [0, 8],
    [1, 7], [2, 4],
  ];

  // Each arc gets an animated "progress" (0 → 1 → 0 cycling)
  const arcs = arcDefs.map((pair, i) => ({
    pair,
    progress: 0,
    speed: 0.003 + Math.random() * 0.003,
    delay: i * 0.4,
    phase: Math.random() * Math.PI * 2,
    active: false,
    activationTime: i * 60 + Math.random() * 60,
  }));

  // Glow pulse per node
  const nodePhases = nodeDefs.map(() => Math.random() * Math.PI * 2);

  let frame = 0;

  function drawGlowDot(x, y, radius, alpha) {
    // Outer glow
    const grd = ctx.createRadialGradient(x, y, 0, x, y, radius * 4);
    grd.addColorStop(0, `rgba(59,130,246,${alpha * 0.6})`);
    grd.addColorStop(0.4, `rgba(6,182,212,${alpha * 0.2})`);
    grd.addColorStop(1, 'rgba(59,130,246,0)');
    ctx.beginPath();
    ctx.arc(x, y, radius * 4, 0, Math.PI * 2);
    ctx.fillStyle = grd;
    ctx.fill();

    // Core dot
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(180,220,255,${alpha})`;
    ctx.shadowColor = '#06b6d4';
    ctx.shadowBlur = 12;
    ctx.fill();
    ctx.shadowBlur = 0;
  }

  function drawArc(x1, y1, x2, y2, progress, alpha) {
    // Control point arches upward (like in the image)
    const mx = (x1 + x2) / 2;
    const my = Math.min(y1, y2) - Math.abs(x2 - x1) * 0.35;

    // Approximate arc by sampling the bezier and drawing only up to `progress`
    const steps = 80;
    const cutoff = Math.floor(progress * steps);

    ctx.beginPath();
    let first = true;
    for (let i = 0; i <= cutoff; i++) {
      const t = i / steps;
      const bx = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * mx + t * t * x2;
      const by = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * my + t * t * y2;
      if (first) { ctx.moveTo(bx, by); first = false; }
      else ctx.lineTo(bx, by);
    }

    ctx.strokeStyle = `rgba(59,130,246,${alpha})`;
    ctx.lineWidth = 1.2;
    ctx.shadowColor = '#3b82f6';
    ctx.shadowBlur = 8;
    ctx.stroke();
    ctx.shadowBlur = 0;

    // Moving dot along the arc
    if (progress > 0 && progress < 1) {
      const t = progress;
      const bx = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * mx + t * t * x2;
      const by = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * my + t * t * y2;
      ctx.beginPath();
      ctx.arc(bx, by, 2.5, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(120,200,255,${alpha * 1.5})`;
      ctx.shadowColor = '#06b6d4';
      ctx.shadowBlur = 14;
      ctx.fill();
      ctx.shadowBlur = 0;
    }
  }

  function animate() {
    requestAnimationFrame(animate);
    frame++;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const W = canvas.width;
    const H = canvas.height;

    const nodes = nodeDefs.map(({ rx, ry }) => ({
      x: rx * W,
      y: ry * H,
    }));

    // Draw arcs
    arcs.forEach((arc, i) => {
      if (frame < arc.activationTime) return;

      arc.progress += arc.speed;
      if (arc.progress > 1.6) {
        arc.progress = 0;
        arc.activationTime = frame + 80 + Math.random() * 120;
      }

      const drawProgress = Math.min(arc.progress, 1);
      const fadeOut = arc.progress > 1 ? 1 - (arc.progress - 1) / 0.6 : 1;
      const alpha = drawProgress * fadeOut * 0.7;

      const [a, b] = arc.pair;
      drawArc(nodes[a].x, nodes[a].y, nodes[b].x, nodes[b].y, drawProgress, alpha);
    });

    // Draw nodes
    nodes.forEach((n, i) => {
      const pulse = 0.5 + 0.5 * Math.sin(frame * 0.03 + nodePhases[i]);
      drawGlowDot(n.x, n.y, 3 + pulse * 1.5, 0.6 + pulse * 0.4);
    });
  }

  animate();
})();
