// Hero dot grid animation
(function () {
  var canvas = document.getElementById('hero-dots');
  if (!canvas) return;
  var ctx = canvas.getContext('2d');
  var dots = [];

  function resize() {
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
    buildDots();
  }

  function buildDots() {
    dots = [];
    var spacing = 36;
    var cols = Math.ceil(canvas.width / spacing) + 1;
    var rows = Math.ceil(canvas.height / spacing) + 1;
    for (var r = 0; r < rows; r++) {
      for (var c = 0; c < cols; c++) {
        dots.push({
          x: c * spacing,
          y: r * spacing,
          alpha: Math.random() * 0.3,
          speed: 0.003 + Math.random() * 0.007,
          dir: Math.random() > 0.5 ? 1 : -1
        });
      }
    }
  }

  function tick() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (var i = 0; i < dots.length; i++) {
      var d = dots[i];
      d.alpha += d.speed * d.dir;
      if (d.alpha >= 0.32) { d.alpha = 0.32; d.dir = -1; }
      if (d.alpha <= 0.02) { d.alpha = 0.02; d.dir = 1; }
      ctx.beginPath();
      ctx.arc(d.x, d.y, 1.5, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(56,189,248,' + d.alpha.toFixed(3) + ')';
      ctx.fill();
    }
    requestAnimationFrame(tick);
  }

  resize();
  window.addEventListener('resize', resize);
  tick();
})();

// Hero staggered fade-up — fires on next frame so CSS transitions fire
(function () {
  var hero = document.getElementById('careers-hero');
  if (!hero) return;
  requestAnimationFrame(function () {
    requestAnimationFrame(function () {
      hero.classList.add('loaded');
    });
  });
})();

// Accordion — one position open at a time, plus icon rotates to ×
(function () {
  var rows = document.querySelectorAll('.position-row');

  rows.forEach(function (row) {
    var header = row.querySelector('.position-row-header');
    if (!header) return;

    header.addEventListener('click', function () {
      var isOpen = row.classList.contains('open');

      // Close every row
      rows.forEach(function (r) {
        r.classList.remove('open');
      });

      // Open the clicked one only if it was closed
      if (!isOpen) {
        row.classList.add('open');
      }
    });
  });
})();

// Apply CTA floating particles
(function () {
  var canvas = document.getElementById('apply-particles');
  if (!canvas) return;
  var ctx = canvas.getContext('2d');
  var particles = [];

  function resize() {
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  }

  function buildParticles() {
    particles = [];
    for (var i = 0; i < 45; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: 0.8 + Math.random() * 1.4,
        speed: 0.25 + Math.random() * 0.45,
        alpha: 0.04 + Math.random() * 0.18
      });
    }
  }

  function tick() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (var i = 0; i < particles.length; i++) {
      var p = particles[i];
      p.y -= p.speed;
      if (p.y < -6) {
        p.y = canvas.height + 6;
        p.x = Math.random() * canvas.width;
      }
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(56,189,248,' + p.alpha.toFixed(3) + ')';
      ctx.fill();
    }
    requestAnimationFrame(tick);
  }

  resize();
  buildParticles();
  window.addEventListener('resize', function () {
    resize();
    buildParticles();
  });
  tick();
})();
