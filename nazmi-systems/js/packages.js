function openPackageOverlay(id) {
  document.getElementById(id).classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closePackageOverlay(id) {
  document.getElementById(id).classList.remove('open');
  document.body.style.overflow = '';
}

document.querySelectorAll('.overlay-back-btn').forEach(function(btn) {
  btn.addEventListener('click', function() {
    var overlay = btn.closest('.pkg-overlay');
    if (overlay) {
      overlay.classList.remove('open');
      document.body.style.overflow = '';
    }
  });
});
