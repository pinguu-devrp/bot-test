/* Propuesta: tráiler de la portada (en silencio hasta que se pide sonido) y la frase de la semana. */
(function () {
  'use strict';
  var fondo = document.querySelector('[data-trailer]');
  var boton = document.querySelector('.sonido');
  var con = navigator.connection || {};
  var quieto = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (fondo && boton && !con.saveData && !/(^|-)2g$/.test(con.effectiveType || '') && !quieto) {
    var v = fondo.querySelector('video');
    var movil = window.matchMedia('(max-width: 47.99rem)').matches;
    var src = fondo.getAttribute(movil ? 'data-trailer-movil' : 'data-trailer') || '';
    if (v && /^[\w\/.-]+\.mp4(\?v=\w+)?$/.test(src)) {
      var visible = true;
      var jugar = function () { if (visible && !document.hidden) { var p = v.play(); if (p && p.catch) p.catch(function () {}); } };
      v.src = src;
      v.volume = 0.7;
      v.addEventListener('playing', function () { fondo.classList.add('con-video'); boton.hidden = false; }, { once: true });
      boton.addEventListener('click', function () {
        v.muted = !v.muted;
        boton.setAttribute('aria-pressed', String(!v.muted));
        boton.textContent = v.muted ? 'Activar sonido' : 'Quitar sonido';
        jugar();
      });
      if ('IntersectionObserver' in window) {
        new IntersectionObserver(function (e) { visible = e[0].isIntersecting; if (visible) jugar(); else v.pause(); }, { threshold: 0.1 }).observe(fondo);
      }
      document.addEventListener('visibilitychange', function () { if (document.hidden) v.pause(); else jugar(); });
      jugar();
    }
  }

  var semana = document.querySelector('[data-semana]');
  if (semana && window.fetch) {
    fetch(semana.getAttribute('data-semana'), { credentials: 'omit', headers: { Accept: 'application/json' } })
      .then(function (r) { if (!r.ok) throw new Error(String(r.status)); return r.json(); })
      .then(function (j) {
        if (!j || j.ok !== true) return;
        Array.prototype.forEach.call(semana.querySelectorAll('[data-dato]'), function (el) {
          var n = Math.max(0, Math.floor(Number(j[el.getAttribute('data-dato')]) || 0));
          el.textContent = String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
        });
        semana.hidden = false;
        var jug = document.querySelector('.jugadores-semana');
        var j2 = j.jugadores;
        if (jug && j2 && Number(j2.pico) > 0) {
          Array.prototype.forEach.call(jug.querySelectorAll('[data-jugadores]'), function (el) {
            var n = Math.max(0, Math.floor(Number(j2[el.getAttribute('data-jugadores')]) || 0));
            el.textContent = String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
          });
          jug.hidden = false;
        }
      })
      .catch(function () {});
  }
  /* Estado del servidor: abierto con cuántos jugadores, o cerrado; si el bot no lo sabe, no se enseña nada. */
  /* «hoy a las 21:00», «mañana a las 18:30» o «el viernes 19 a las 21:00», siempre en hora de España. */
  function cuandoAbre(iso) {
    if (typeof iso !== 'string' || !window.Intl) return '';
    var t = Date.parse(iso);
    if (!isFinite(t) || t <= Date.now()) return '';
    try {
      var zona = { timeZone: 'Europe/Madrid' };
      var dia = function (ms) { return new Intl.DateTimeFormat('es-ES', { timeZone: 'Europe/Madrid', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date(ms)); };
      var hora = new Intl.DateTimeFormat('es-ES', { timeZone: zona.timeZone, hour: '2-digit', minute: '2-digit' }).format(new Date(t));
      if (dia(t) === dia(Date.now())) return 'hoy a las ' + hora;
      if (dia(t) === dia(Date.now() + 86400000)) return 'mañana a las ' + hora;
      return 'el ' + new Intl.DateTimeFormat('es-ES', { timeZone: zona.timeZone, weekday: 'long', day: 'numeric' }).format(new Date(t)) + ' a las ' + hora;
    } catch (e) { return ''; }
  }

  var vivo = document.querySelector('[data-estado]');
  if (vivo && window.fetch) {
    var miles = function (n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); };
    fetch(vivo.getAttribute('data-estado'), { credentials: 'omit', headers: { Accept: 'application/json' } })
      .then(function (r) { if (!r.ok) throw new Error(String(r.status)); return r.json(); })
      .then(function (j) {
        if (!j || j.ok !== true || !j.servidor || typeof j.servidor.abierto !== 'boolean') return;
        var s = j.servidor;
        var texto;
        if (s.abierto) {
          var n = Math.max(0, Math.floor(Number(s.jugadores) || 0));
          var max = Math.floor(Number(s.maximo) || 0);
          texto = 'Servidor abierto ahora: ' + miles(n) + (max > 0 ? ' de ' + miles(max) : '') + (n === 1 ? ' jugador' : ' jugadores') + ' en la isla.';
        } else {
          var cuando = cuandoAbre(j.proximaApertura);
          texto = cuando
            ? 'Servidor cerrado ahora mismo. Próxima apertura: ' + cuando + '.'
            : 'Servidor cerrado ahora mismo. Pronto abriremos para rolear; mientras, entra al Discord.';
        }
        var m = Math.floor(Number(j.miembros) || 0);
        if (m > 0) texto += ' Ya somos ' + miles(m) + ' en el Discord.';
        vivo.querySelector('.en-vivo-texto').textContent = texto;
        vivo.classList.add(s.abierto ? 'abierto' : 'cerrado');
        vivo.hidden = false;
      })
      .catch(function () {});
  }

  /* Leyenda del mapa: cada botón enseña u oculta su capa de puntos. Sin JS se ven todos. */
  var leyenda = document.querySelector('.mapa-leyenda');
  if (leyenda) {
    leyenda.hidden = false;
    leyenda.addEventListener('click', function (e) {
      var b = e.target.closest('[data-capa]');
      if (!b) return;
      var ver = b.getAttribute('aria-pressed') !== 'true';
      b.setAttribute('aria-pressed', String(ver));
      document.querySelectorAll('.pdi-' + b.getAttribute('data-capa')).forEach(function (p) { p.hidden = !ver; });
    });
  }
})();
