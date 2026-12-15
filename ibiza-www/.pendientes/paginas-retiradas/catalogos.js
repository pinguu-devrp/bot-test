/* Concesionario, viviendas y locales: leen la API del bot (/api/concesionario, /api/viviendas, /api/locales) y pintan
   con textContent; nada de HTML que venga de fuera. */
(function () {
  'use strict';
  var raiz = document.querySelector('[data-catalogo]');
  if (!raiz) return;
  var tipo = raiz.getAttribute('data-catalogo');
  var lista = raiz.querySelector('.cat-lista');
  var resumen = raiz.querySelector('.cat-resumen');
  var buscar = raiz.querySelector('[name="buscar"]');
  var filtros = Array.prototype.slice.call(raiz.querySelectorAll('select, input[type="checkbox"]'));
  var fotos = (raiz.getAttribute('data-fotos') || '').split(',').map(function (s) { return s.trim(); }).filter(Boolean);
  var datos = null;

  function el(etiqueta, clase, texto) {
    var n = document.createElement(etiqueta);
    if (clase) n.className = clase;
    if (texto !== undefined && texto !== null) n.textContent = texto;
    return n;
  }
  function precio(n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ' €'; }
  function clave(s) { return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  function icono(ruta) {
    var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('class', 'ico');
    svg.setAttribute('aria-hidden', 'true');
    ruta.forEach(function (d) {
      var p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      p.setAttribute('d', d);
      svg.appendChild(p);
    });
    return svg;
  }
  var ICO_COCHE = ['M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2', 'M9 17h6', 'M7 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4z', 'M17 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4z'];
  var ICO_LOCAL = ['M2 7h20l-2-4H4z', 'M4 7v13h16V7', 'M10 20v-6h4v6', 'M2 7a3 3 0 0 0 5 2 3 3 0 0 0 5 0 3 3 0 0 0 5 0 3 3 0 0 0 5-2'];
  var TAMANO_LOCAL = { pequeno: 'Local pequeño', mediano: 'Local mediano', grande: 'Local grande' };
  var ICO_CASA = ['M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8', 'M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z'];

  function valor(nombre) {
    var c = raiz.querySelector('[name="' + nombre + '"]');
    if (!c) return '';
    return c.type === 'checkbox' ? c.checked : c.value;
  }
  function rellenar(nombre, opciones) {
    var s = raiz.querySelector('select[name="' + nombre + '"]');
    if (!s) return;
    opciones.forEach(function (o) { var op = el('option', null, o); op.value = o; s.appendChild(op); });
  }

  function tarjetaCoche(c) {
    var li = el('li', 'cat-tarjeta');
    var media = el('div', 'cat-media');
    var slug = clave(c.nombre);
    if (fotos.indexOf(slug) !== -1) {
      var img = el('img');
      img.src = '../img/coches/' + slug + '.webp';
      img.alt = c.nombre;
      img.loading = 'lazy';
      img.width = 480;
      img.height = 270;
      media.appendChild(img);
    } else {
      media.appendChild(icono(ICO_COCHE));
    }
    li.appendChild(media);
    var cuerpo = el('div', 'cat-cuerpo');
    cuerpo.appendChild(el('span', 'tarjeta-tag', c.gama));
    cuerpo.appendChild(el('h3', null, c.nombre));
    cuerpo.appendChild(el('p', 'cat-precio', precio(c.precio)));
    li.appendChild(cuerpo);
    return li;
  }

  var ESTADOS = { 'libre': 'Libre', 'en-venta': 'En venta', 'se-alquila': 'Se alquila', 'ocupada': 'Con dueño' };
  function tarjetaCasa(v) {
    var li = el('li', 'cat-tarjeta cat-casa');
    var media = el('div', 'cat-media');
    media.appendChild(icono(ICO_CASA));
    media.appendChild(el('span', 'cat-numero', 'Nº ' + v.numero));
    li.appendChild(media);
    var cuerpo = el('div', 'cat-cuerpo');
    cuerpo.appendChild(el('span', 'cat-estado cat-estado-' + v.estado, ESTADOS[v.estado] || v.estado));
    cuerpo.appendChild(el('h3', null, v.tamanoTexto));
    cuerpo.appendChild(el('p', 'cat-zona', v.zona));
    if (v.precio !== null) cuerpo.appendChild(el('p', 'cat-precio', precio(v.precio)));
    if (v.alquiler !== null) cuerpo.appendChild(el('p', 'cat-alquiler', precio(v.alquiler) + ' / semana'));
    if (v.precio === null && v.alquiler === null) cuerpo.appendChild(el('p', 'cat-alquiler', 'No está en el mercado'));
    li.appendChild(cuerpo);
    return li;
  }

  function tarjetaLocal(l) {
    var li = el('li', 'cat-tarjeta cat-casa');
    var media = el('div', 'cat-media');
    media.appendChild(icono(ICO_LOCAL));
    media.appendChild(el('span', 'cat-numero', TAMANO_LOCAL[l.tamano] || 'Local'));
    li.appendChild(media);
    var cuerpo = el('div', 'cat-cuerpo');
    cuerpo.appendChild(el('span', 'cat-estado cat-estado-' + (l.libre ? 'libre' : 'ocupada'), l.libre ? 'Libre' : 'Ocupado'));
    cuerpo.appendChild(el('h3', null, l.nombre));
    cuerpo.appendChild(el('p', 'cat-zona', l.zona + ' · ' + l.tipo));
    cuerpo.appendChild(el('p', 'cat-precio', precio(l.compra)));
    cuerpo.appendChild(el('p', 'cat-alquiler', 'o ' + precio(l.alquiler) + ' / semana de alquiler'));
    li.appendChild(cuerpo);
    return li;
  }

  function pintar() {
    if (!datos) return;
    var q = clave(buscar ? buscar.value : '');
    var grupos = [];
    var total = 0;
    if (tipo === 'concesionario') {
      var gama = valor('gama');
      var orden = valor('orden');
      var coches = datos.coches.filter(function (c) {
        return (!gama || c.gama === gama) && (!q || clave(c.nombre).indexOf(q) !== -1);
      });
      if (orden === 'precio-desc') coches.sort(function (a, b) { return b.precio - a.precio; });
      else if (orden === 'nombre') coches.sort(function (a, b) { return a.nombre.localeCompare(b.nombre, 'es'); });
      if (orden === 'gama') {
        datos.gamas.forEach(function (g) {
          var de = coches.filter(function (c) { return c.gama === g; });
          if (de.length) grupos.push({ titulo: g, filas: de.map(tarjetaCoche) });
        });
      } else {
        grupos.push({ titulo: null, filas: coches.map(tarjetaCoche) });
      }
      total = coches.length;
      resumen.textContent = total === datos.coches.length ? total + ' modelos a la venta' : total + ' de ' + datos.coches.length + ' modelos';
    } else if (tipo === 'locales') {
      var zonaL = valor('zona');
      var tipoL = valor('tipo');
      var soloLibresL = valor('libres');
      var locales = datos.locales.filter(function (l) {
        return (!zonaL || l.zona === zonaL) && (!tipoL || l.tipo === tipoL) && (!soloLibresL || l.libre) &&
          (!q || clave(l.nombre + ' ' + l.zona + ' ' + l.tipo).indexOf(q) !== -1);
      });
      datos.zonas.forEach(function (z) {
        var de = locales.filter(function (l) { return l.zona === z; });
        if (de.length) grupos.push({ titulo: z, filas: de.map(tarjetaLocal) });
      });
      total = locales.length;
      var libresL = datos.locales.filter(function (l) { return l.libre; }).length;
      resumen.textContent = total + ' de ' + datos.locales.length + ' locales · ' + libresL + ' libres';
    } else {
      var zona = valor('zona');
      var tam = valor('tamano');
      var soloLibres = valor('libres');
      var casas = datos.viviendas.filter(function (v) {
        return (!zona || v.zona === zona) && (!tam || v.tamano === tam) && (!soloLibres || v.estado !== 'ocupada') &&
          (!q || clave(v.zona + ' ' + v.numero).indexOf(q) !== -1);
      });
      datos.zonas.forEach(function (z) {
        var de = casas.filter(function (v) { return v.zona === z; });
        if (de.length) grupos.push({ titulo: z, filas: de.map(tarjetaCasa) });
      });
      total = casas.length;
      var libres = datos.viviendas.filter(function (v) { return v.estado === 'libre'; }).length;
      resumen.textContent = total + ' de ' + datos.viviendas.length + ' viviendas · ' + libres + ' libres de CaixaBalear';
    }
    lista.textContent = '';
    if (!total) { lista.appendChild(el('p', 'cat-vacio', 'No hay nada que coincida con la búsqueda.')); return; }
    grupos.forEach(function (g) {
      var sec = el('div', 'cat-grupo');
      if (g.titulo) sec.appendChild(el('h2', 'cat-grupo-titulo', g.titulo + ' · ' + g.filas.length));
      var ul = el('ul', 'cat-rejilla');
      g.filas.forEach(function (f) { ul.appendChild(f); });
      sec.appendChild(ul);
      lista.appendChild(sec);
    });
  }

  if (buscar) buscar.addEventListener('input', pintar);
  filtros.forEach(function (f) { f.addEventListener('change', pintar); });

  fetch(raiz.getAttribute('data-api'), { credentials: 'omit', headers: { Accept: 'application/json' } })
    .then(function (r) { if (!r.ok) throw new Error(String(r.status)); return r.json(); })
    .then(function (j) {
      if (!j || j.ok !== true) throw new Error('respuesta');
      datos = j;
      if (tipo === 'concesionario') rellenar('gama', j.gamas);
      else rellenar('zona', j.zonas);
      if (tipo === 'locales') {
        var tipos = [];
        j.locales.forEach(function (l) { if (tipos.indexOf(l.tipo) === -1) tipos.push(l.tipo); });
        rellenar('tipo', tipos.sort(function (a, b) { return a.localeCompare(b, 'es'); }));
      }
      raiz.classList.add('cargado');
      pintar();
    })
    .catch(function () {
      lista.textContent = '';
      lista.appendChild(el('p', 'cat-vacio', 'Ahora mismo no se puede cargar el catálogo. Prueba en un rato o pregunta en el Discord.'));
      resumen.textContent = '';
    });
})();
