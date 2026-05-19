function openOverlay(id) {
  document.getElementById(id).classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeOverlay(id) {
  document.getElementById(id).classList.remove('open');
  document.body.style.overflow = '';
}

document.getElementById('card-1').addEventListener('click', () => openOverlay('overlay-home'));
document.getElementById('card-2').addEventListener('click', () => openOverlay('overlay-business'));
document.getElementById('card-3').addEventListener('click', () => openOverlay('overlay-outdoor'));

document.querySelectorAll('.overlay-back').forEach(btn => {
  btn.addEventListener('click', () => closeOverlay(btn.closest('.overlay').id));
});
