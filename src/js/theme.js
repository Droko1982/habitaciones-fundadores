/* Aplica el tema antes de pintar (evita parpadeo). Preferencia guardada > sistema. */
(function () {
  var d = document.documentElement, t = null;
  try { t = localStorage.getItem('fundadores-theme'); } catch (e) { /* almacenamiento bloqueado */ }
  if (t !== 'light' && t !== 'dark') t = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  d.setAttribute('data-theme', t);
  d.classList.add('js');
  // El logo se dibuja solo en la primera página de la visita
  try { if (sessionStorage.getItem('fundadores-mark')) d.classList.add('mark-seen'); else sessionStorage.setItem('fundadores-mark', '1'); } catch (e) { /* sin almacenamiento */ }
})();
