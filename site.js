(function () {
  var t = document.querySelector('.nav-toggle'), n = document.getElementById('nav');
  if (!t || !n) return;
  function close(focus) { n.classList.remove('open'); t.setAttribute('aria-expanded', 'false'); if (focus) t.focus(); }
  t.addEventListener('click', function () {
    var open = n.classList.toggle('open');
    t.setAttribute('aria-expanded', open);
  });
  n.addEventListener('click', function (e) { if (e.target.closest('a')) close(false); });
  document.addEventListener('click', function (e) { if (n.classList.contains('open') && !e.target.closest('.bar')) close(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && n.classList.contains('open')) close(true); });
})();
