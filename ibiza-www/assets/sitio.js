/* Comportamiento común de la web: menú del móvil, preguntas frecuentes y el movimiento al hacer scroll.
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

  /* ---------- Movimiento (13-dic-2026) ----------
     Todo con clases: la CSP prohíbe estilos y scripts en línea. Con reduced-motion no se mueve nada solo. */
  var quieto = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Aparecer al entrar en pantalla. Sin IntersectionObserver, todo visible. */
  var aparecen = document.querySelectorAll('.revela, .revela-grupo');
  if (!('IntersectionObserver' in window) || quieto) {
    Array.prototype.forEach.call(aparecen, function (el) { el.classList.add('visible'); });
  } else {
    var vista = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('visible'); vista.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.12 });
    Array.prototype.forEach.call(aparecen, function (el) { vista.observe(el); });
  }

  /* Frase que se ilumina palabra a palabra: cada palabra de los nodos de texto pasa a un <span>. */
  var frases = [];
  Array.prototype.forEach.call(document.querySelectorAll('[data-frase]'), function (el) {
    var palabras = [];
    (function partir(nodo) {
      Array.prototype.slice.call(nodo.childNodes).forEach(function (hijo) {
        if (hijo.nodeType === 3) {
          var trozos = hijo.textContent.split(/(\s+)/);
          var frag = document.createDocumentFragment();
          trozos.forEach(function (t) {
            if (!t) return;
            if (/^\s+$/.test(t)) { frag.appendChild(document.createTextNode(t)); return; }
            var span = document.createElement('span');
            span.className = 'palabra';
            span.textContent = t;
            palabras.push(span);
            frag.appendChild(span);
          });
          nodo.replaceChild(frag, hijo);
        } else if (hijo.nodeType === 1) partir(hijo);
      });
    })(el);
    frases.push({ el: el, palabras: palabras });
  });

  /* Barra de progreso de lectura, cabecera compacta y frases: un solo manejador de scroll por fotograma. */
  var progreso = document.createElement('div');
  progreso.className = 'progreso';
  progreso.setAttribute('aria-hidden', 'true');
  document.body.appendChild(progreso);
  var pendiente = false;
  function alHacerScroll() {
    pendiente = false;
    var alto = document.documentElement.scrollHeight - window.innerHeight;
    progreso.style.setProperty('--p', alto > 0 ? String(Math.min(window.scrollY / alto, 1)) : '0');
    if (barra) barra.classList.toggle('compacta', window.scrollY > 24);
    frases.forEach(function (f) {
      var r = f.el.getBoundingClientRect();
      var p = (window.innerHeight * 0.85 - r.top) / (r.height + window.innerHeight * 0.35);
      var n = Math.round(Math.max(0, Math.min(1, p)) * f.palabras.length);
      f.palabras.forEach(function (w, i) { w.classList.toggle('on', i < n); });
    });
  }
  window.addEventListener('scroll', function () { if (!pendiente) { pendiente = true; requestAnimationFrame(alHacerScroll); } }, { passive: true });
  window.addEventListener('resize', alHacerScroll);
  alHacerScroll();

  /* Botones de pausa (WCAG 2.2.2): alternan la clase .pausada en su objetivo. */
  function botonPausa(objetivo, alCambiar) {
    var b = document.querySelector('[data-pausa="' + objetivo.id + '"]');
    if (!b) return null;
    b.addEventListener('click', function () {
      var pausar = b.getAttribute('aria-pressed') !== 'true';
      b.setAttribute('aria-pressed', String(pausar));
      objetivo.classList.toggle('pausada', pausar);
      if (alCambiar) alCambiar(pausar);
    });
    if (quieto) b.hidden = true;
    return b;
  }

  /* Cinta de fotos: se duplica la lista (oculta a lectores) para que el bucle no tenga salto. */
  Array.prototype.forEach.call(document.querySelectorAll('.cinta'), function (cinta) {
    var pista = cinta.querySelector('.cinta-pista');
    if (!pista || quieto) return;
    Array.prototype.slice.call(pista.children).forEach(function (li) {
      var copia = li.cloneNode(true);
      copia.setAttribute('aria-hidden', 'true');
      Array.prototype.forEach.call(copia.querySelectorAll('img'), function (img) { img.alt = ''; });
      pista.appendChild(copia);
    });
    cinta.classList.add('lista');
    botonPausa(cinta);
  });

  /* Galería con fundido: empieza por una foto al azar en cada visita y cambia sola cada 5 s. */
  Array.prototype.forEach.call(document.querySelectorAll('.galeria'), function (g) {
    var fotos = g.querySelectorAll('.galeria-foto');
    if (fotos.length < 2) return;
    var puntos = g.querySelector('.galeria-puntos');
    var actual = Math.floor(Math.random() * fotos.length);
    var pausada = quieto;
    var reloj = null;
    var botones = [];
    function ver(i) {
      actual = (i + fotos.length) % fotos.length;
      Array.prototype.forEach.call(fotos, function (f, j) {
        f.classList.toggle('activa', j === actual);
        f.setAttribute('aria-hidden', String(j !== actual));
      });
      botones.forEach(function (b, j) { if (j === actual) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
    }
    function programar() {
      clearInterval(reloj);
      if (!pausada) reloj = setInterval(function () { ver(actual + 1); }, 5000);
    }
    if (puntos) Array.prototype.forEach.call(fotos, function (f, j) {
      var b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('aria-label', 'Ver foto ' + (j + 1) + ' de ' + fotos.length + ': ' + (f.querySelector('img').alt || ''));
      b.addEventListener('click', function () { ver(j); programar(); });
      botones.push(b);
      puntos.appendChild(b);
    });
    var anterior = g.querySelector('[data-galeria="anterior"]');
    var siguiente = g.querySelector('[data-galeria="siguiente"]');
    if (anterior) anterior.addEventListener('click', function () { ver(actual - 1); programar(); });
    if (siguiente) siguiente.addEventListener('click', function () { ver(actual + 1); programar(); });
    botonPausa(g, function (p) { pausada = p; programar(); });
    g.addEventListener('mouseenter', function () { clearInterval(reloj); });
    g.addEventListener('mouseleave', programar);
    g.addEventListener('focusin', function () { clearInterval(reloj); });
    g.addEventListener('focusout', programar);
    ver(actual);
    programar();
  });

  /* Fondo en movimiento: si la página trae clips (data-clips, rutas de la propia web), un vídeo en bucle y sin sonido. */
  Array.prototype.forEach.call(document.querySelectorAll('.fondo-vivo'), function (fondo) {
    var clips = (fondo.getAttribute('data-clips') || '').split(',').map(function (c) { return c.trim(); }).filter(function (c) { return /^[\w\/.-]+\.(mp4|webm)$/.test(c); });
    /* Con «ahorro de datos» no se descargan los clips: se quedan las fotos. */
    var ahorro = navigator.connection && navigator.connection.saveData;
    var pausadoAMano = false;
    var v = null;
    function reproducir() { if (v && !pausadoAMano) { var p = v.play(); if (p && p.catch) p.catch(function () {}); } }
    if (clips.length && !quieto && !ahorro) {
      v = document.createElement('video');
      v.muted = true; v.loop = clips.length === 1; v.playsInline = true; v.preload = 'auto';
      v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); v.setAttribute('aria-hidden', 'true'); v.setAttribute('tabindex', '-1');
      var n = 0;
      v.src = clips[0];
      v.addEventListener('playing', function () { fondo.classList.add('con-video'); });
      v.addEventListener('ended', function () { n = (n + 1) % clips.length; v.src = clips[n]; reproducir(); });
      v.addEventListener('error', function () { fondo.classList.remove('con-video'); if (v) { v.remove(); v = null; } });
      fondo.appendChild(v);
      reproducir();
      /* Fuera de pantalla no gasta batería: se para y vuelve al verlo. */
      if ('IntersectionObserver' in window) {
        new IntersectionObserver(function (e) {
          if (!v) return;
          if (e[0].isIntersecting) reproducir(); else v.pause();
        }).observe(fondo);
      }
    }
    botonPausa(fondo, function (p) {
      pausadoAMano = p;
      if (v) { if (p) v.pause(); else reproducir(); }
    });
  });

  /* Brillo que sigue al cursor (solo con ratón). */
  if (window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    Array.prototype.forEach.call(document.querySelectorAll('.tarjeta-enlace, .principio, .paso'), function (el) {
      el.addEventListener('pointermove', function (e) {
        var r = el.getBoundingClientRect();
        el.style.setProperty('--mx', (e.clientX - r.left) + 'px');
        el.style.setProperty('--my', (e.clientY - r.top) + 'px');
      });
    });
  }

  // «Esta semana en Ibiza»: recuentos de /api/semana. Si no hay datos, el bloque sigue oculto.
  var semana = document.querySelector('[data-semana]');
  if (semana && window.fetch) {
    fetch(semana.getAttribute('data-semana'), { credentials: 'omit', headers: { Accept: 'application/json' } })
      .then(function (r) { if (!r.ok) throw new Error(String(r.status)); return r.json(); })
      .then(function (j) {
        if (!j || j.ok !== true) return;
        var quieto = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        var miles = function (n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); };
        semana.hidden = false;
        var jug = semana.querySelector('.semana-jugadores');
        if (jug && j.jugadores && isFinite(j.jugadores.media) && isFinite(j.jugadores.pico) && j.jugadores.pico > 0) {
          jug.querySelector('[data-jugadores="media"]').textContent = miles(Math.round(j.jugadores.media));
          jug.querySelector('[data-jugadores="pico"]').textContent = miles(Math.round(j.jugadores.pico));
          jug.hidden = false;
        }
        Array.prototype.forEach.call(semana.querySelectorAll('[data-semana-dato]'), function (el) {
          var fin = Number(j[el.getAttribute('data-semana-dato')]);
          if (!isFinite(fin) || fin < 0) fin = 0;
          fin = Math.floor(fin);
          if (quieto || fin === 0 || !('IntersectionObserver' in window)) { el.textContent = miles(fin); return; }
          var vista = new IntersectionObserver(function (e) {
            if (!e[0].isIntersecting) return;
            vista.disconnect();
            var t0 = performance.now();
            (function paso(t) {
              var p = Math.min(1, (t - t0) / 900);
              el.textContent = miles(Math.round(fin * (1 - Math.pow(1 - p, 3))));
              if (p < 1) requestAnimationFrame(paso);
            })(t0);
          });
          vista.observe(el);
        });
      })
      .catch(function () {});
  }

  // Tráiler de la portada: arranca en silencio (los navegadores no dejan sonido sin un gesto) y el
  // botón «Activar sonido» lo enciende. Sin vídeo con ahorro de datos, red lenta o movimiento reducido.
  var trailer = document.querySelector('[data-trailer]');
  if (trailer) (function () {
    var v = trailer.querySelector('video');
    var mandos = document.querySelector('.hero-mandos');
    var bSonido = mandos && mandos.querySelector('.hero-sonido');
    var bPausa = mandos && mandos.querySelector('.hero-pausa');
    var con = navigator.connection || {};
    var quieto = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!v || !mandos || con.saveData || /(^|-)2g$/.test(con.effectiveType || '') || quieto) return;
    var movil = window.matchMedia('(max-width: 47.99rem)').matches;
    var src = trailer.getAttribute(movil ? 'data-trailer-movil' : 'data-trailer') || '';
    if (!/^[\w\/.-]+\.mp4$/.test(src)) return;
    var pausadoAMano = false;
    var visible = true;
    v.src = src;
    v.volume = 0.7;
    function jugar() { if (!pausadoAMano && visible) { var p = v.play(); if (p && p.catch) p.catch(function () {}); } }
    v.addEventListener('playing', function () { trailer.classList.add('con-video'); mandos.hidden = false; }, { once: true });
    bSonido.addEventListener('click', function () {
      var activar = v.muted;
      v.muted = !activar;
      bSonido.setAttribute('aria-pressed', String(activar));
      bSonido.querySelector('span').textContent = activar ? 'Silenciar' : 'Activar sonido';
      if (activar && v.paused) { pausadoAMano = false; bPausa.setAttribute('aria-pressed', 'false'); bPausa.setAttribute('aria-label', 'Pausar el tráiler'); jugar(); }
    });
    bPausa.addEventListener('click', function () {
      pausadoAMano = !v.paused ? true : false;
      if (pausadoAMano) v.pause(); else jugar();
      bPausa.setAttribute('aria-pressed', String(pausadoAMano));
      bPausa.setAttribute('aria-label', pausadoAMano ? 'Reanudar el tráiler' : 'Pausar el tráiler');
    });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (e) {
        visible = e[0].isIntersecting;
        if (visible) jugar(); else v.pause();
      }, { threshold: 0.15 }).observe(trailer);
    }
    document.addEventListener('visibilitychange', function () { if (document.hidden) v.pause(); else jugar(); });
    jugar();
  })();

  /* Normas: copiar enlace directo al pulsar «#» junto al título de una norma. */
  var anclasNormas = document.querySelectorAll('.norma-ancla');
  if (anclasNormas.length) {
    var copiarReserva = function (texto) {
      var area = document.createElement('textarea');
      area.value = texto;
      area.setAttribute('readonly', '');
      area.className = 'oculto';
      document.body.appendChild(area);
      area.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      area.remove();
      return ok;
    };
    var copiarUrlNorma = function (texto) {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        return navigator.clipboard.writeText(texto).then(function () { return true; }, function () { return copiarReserva(texto); });
      }
      return Promise.resolve(copiarReserva(texto));
    };
    Array.prototype.forEach.call(anclasNormas, function (ancla) {
      var reloj = null;
      ancla.addEventListener('click', function () {
        var hash = ancla.getAttribute('href') || '';
        if (hash.charAt(0) !== '#') return;
        copiarUrlNorma(location.origin + location.pathname + hash).then(function (ok) {
          if (!ok) return;
          clearTimeout(reloj);
          ancla.textContent = 'Copiado';
          ancla.classList.add('copiada');
          reloj = setTimeout(function () {
            ancla.textContent = '#';
            ancla.classList.remove('copiada');
          }, 1600);
        });
      });
    });
  }

  /* Normas: filtro de texto en vivo, sin distinguir tildes ni mayúsculas. Solo se activa si existe el campo. */
  var campoNormas = document.getElementById('normas-buscar');
  if (campoNormas) (function () {
    var sinTildes = function (s) {
      var t = String(s || '').toLowerCase();
      return t.normalize ? t.normalize('NFD').replace(/[\u0300-\u036f]/g, '') : t;
    };
    var vacioNormas = document.getElementById('normas-vacio');
    var zonasNormas = document.getElementById('zonas-seguras');
    var gruposNormas = Array.prototype.slice.call(document.querySelectorAll('.normas-grupo')).map(function (grupo) {
      var h2 = grupo.querySelector('h2');
      var intro = grupo.querySelector(':scope > p');
      var textoCab = sinTildes((h2 ? h2.textContent + ' ' + h2.id : '') + ' ' + (intro ? intro.textContent : ''));
      var items = Array.prototype.slice.call(grupo.querySelectorAll('.normas-lista > li')).map(function (li) {
        return { el: li, texto: sinTildes(li.textContent + ' ' + (li.id || '')) };
      });
      return { el: grupo, texto: textoCab, items: items };
    });
    var textoZonas = zonasNormas ? sinTildes(zonasNormas.textContent + ' zonas-seguras') : '';

    function contieneTodo(texto, palabras) {
      for (var i = 0; i < palabras.length; i++) {
        if (texto.indexOf(palabras[i]) === -1) return false;
      }
      return true;
    }

    function filtrarNormas() {
      var limpio = sinTildes(campoNormas.value).trim();
      var palabras = limpio ? limpio.split(/\s+/).filter(Boolean) : [];
      if (!palabras.length) {
        gruposNormas.forEach(function (g) {
          g.el.hidden = false;
          g.items.forEach(function (it) { it.el.hidden = false; });
        });
        if (zonasNormas) zonasNormas.hidden = false;
        if (vacioNormas) vacioNormas.hidden = true;
        return;
      }
      var encontradas = 0;
      gruposNormas.forEach(function (g) {
        var grupoCoincide = contieneTodo(g.texto, palabras);
        var visibles = 0;
        g.items.forEach(function (it) {
          var ok = grupoCoincide || contieneTodo(it.texto, palabras);
          it.el.hidden = !ok;
          if (ok) visibles += 1;
        });
        g.el.hidden = visibles === 0;
        encontradas += visibles;
      });
      var verZonas = zonasNormas ? contieneTodo(textoZonas, palabras) : false;
      if (zonasNormas) zonasNormas.hidden = !verZonas;
      if (vacioNormas) vacioNormas.hidden = (encontradas > 0 || verZonas);
    }

    campoNormas.addEventListener('input', filtrarNormas);
    campoNormas.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && campoNormas.value) {
        e.preventDefault();
        campoNormas.value = '';
        filtrarNormas();
      }
    });
    window.addEventListener('hashchange', function () {
      var id = decodeURIComponent(location.hash.slice(1));
      if (!id || !campoNormas.value) return;
      var destino = document.getElementById(id);
      if (destino && (destino.hidden || (destino.closest && destino.closest('[hidden]')))) {
        campoNormas.value = '';
        filtrarNormas();
        destino.scrollIntoView();
      }
    });
  })();
})();
