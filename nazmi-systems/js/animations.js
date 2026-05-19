const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.05 });

document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));

// Observe wwa paragraphs separately for left-slide animation
document.querySelectorAll('#who-we-are .wwa-text p').forEach(el => observer.observe(el));

window.addEventListener('scroll', () => {
  document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 40);
});

// Mobile nav overlay
(function() {
  var hamburger = document.querySelector('.nav-hamburger');
  var overlay = document.getElementById('mobile-nav');
  var closeBtn = document.getElementById('mobile-nav-close');
  if (!hamburger || !overlay) return;

  function openNav() {
    overlay.classList.add('open');
    hamburger.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeNav() {
    overlay.classList.remove('open');
    hamburger.classList.remove('active');
    document.body.style.overflow = '';
  }

  hamburger.addEventListener('click', function() {
    if (overlay.classList.contains('open')) {
      closeNav();
    } else {
      openNav();
    }
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', closeNav);
  }

  overlay.querySelectorAll('a').forEach(function(link) {
    link.addEventListener('click', closeNav);
  });
})();
