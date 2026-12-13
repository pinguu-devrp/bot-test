/* Comportamiento común de la web: menú del móvil y preguntas frecuentes.
   Sin este script todo sigue accesible: el menú se ve completo y las respuestas, abiertas. */
(function () {
  document.documentElement.classList.remove('sin-js');

  /* Menú del móvil: el mismo <nav> de escritorio, desplegado bajo la barra. */
  var barra = document.querySelector('.barra');
  var boton = barra && barra.querySelector('.boton-menu');
  if (barra && boton) {
    var cerrar = function () {
      barra.classList.remove('abierta');
      boton.setAttribute('aria-expanded', 'false');
      boton.setAttribute('aria-label', 'Abrir menú');
    };
    boton.addEventListener('click', function () {
      var abrir = boton.getAttribute('aria-expanded') !== 'true';
      barra.classList.toggle('abierta', abrir);
      boton.setAttribute('aria-expanded', String(abrir));
      boton.setAttribute('aria-label', abrir ? 'Cerrar menú' : 'Abrir menú');
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && boton.getAttribute('aria-expanded') === 'true') { cerrar(); boton.focus(); }
    });
    window.matchMedia('(min-width: 62rem)').addEventListener('change', function (m) { if (m.matches) cerrar(); });
  }

  /* Acordeón de preguntas: patrón de botón con aria-expanded y panel asociado. */
  Array.prototype.forEach.call(document.querySelectorAll('.faq-boton'), function (b) {
    var panel = document.getElementById(b.getAttribute('aria-controls'));
    if (!panel) return;
    b.setAttribute('aria-expanded', 'false');
    panel.hidden = true;
    b.addEventListener('click', function () {
      var abrir = b.getAttribute('aria-expanded') !== 'true';
      b.setAttribute('aria-expanded', String(abrir));
      panel.hidden = !abrir;
    });
  });
})();
