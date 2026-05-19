// Hero floating particles
(function () {
  var canvas = document.getElementById('contact-particles');
  if (!canvas) return;
  var ctx = canvas.getContext('2d');
  var particles = [];

  function resize() {
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  }

  function buildParticles() {
    particles = [];
    for (var i = 0; i < 55; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: 0.8 + Math.random() * 1.6,
        speed: 0.2 + Math.random() * 0.4,
        alpha: 0.04 + Math.random() * 0.2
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

// Hero staggered fade-up
(function () {
  var hero = document.getElementById('contact-hero');
  if (!hero) return;
  requestAnimationFrame(function () {
    requestAnimationFrame(function () {
      hero.classList.add('loaded');
    });
  });
})();

// FAQ accordion
(function () {
  var rows = document.querySelectorAll('.faq-row');

  rows.forEach(function (row) {
    var header = row.querySelector('.faq-row-header');
    if (!header) return;

    header.addEventListener('click', function () {
      var isOpen = row.classList.contains('open');
      rows.forEach(function (r) { r.classList.remove('open'); });
      if (!isOpen) row.classList.add('open');
    });
  });
})();

// Floating label logic
(function () {
  var groups = document.querySelectorAll('.form-group');

  groups.forEach(function (group) {
    var field = group.querySelector('input, textarea');
    if (!field) return;

    function syncState() {
      if (field.value.length > 0) {
        group.classList.add('has-value');
      } else {
        group.classList.remove('has-value');
      }
    }

    field.addEventListener('focus', function () {
      group.classList.add('has-focus');
    });

    field.addEventListener('blur', function () {
      group.classList.remove('has-focus');
      syncState();
    });

    field.addEventListener('input', syncState);

    // Handle browser-autofilled values
    syncState();
  });
})();

// Watch for Formspree showing the success element, then animate form out
(function () {
  var form = document.getElementById('contact-form');
  var successEl = document.getElementById('form-success');
  if (!form || !successEl) return;

  var observer = new MutationObserver(function (mutations) {
    mutations.forEach(function (m) {
      if (m.attributeName === 'style' && successEl.style.display !== 'none') {
        form.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
        form.style.opacity = '0';
        form.style.transform = 'translateY(-16px)';
        setTimeout(function () {
          form.style.display = 'none';
          requestAnimationFrame(function () {
            requestAnimationFrame(function () {
              successEl.classList.add('visible');
            });
          });
        }, 420);
        observer.disconnect();
      }
    });
  });

  observer.observe(successEl, { attributes: true, attributeFilter: ['style'] });
})();

// IntersectionObserver for .slide-from-right elements
(function () {
  var els = document.querySelectorAll('.slide-from-right');
  if (!els.length) return;

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  els.forEach(function (el) { observer.observe(el); });
})();
