/* Panel «Tu personaje».
   Sin ?demo: pide /api/personaje (cookie de sesión del inicio de sesión con Discord) y pinta los datos de verdad,
   solo para leer: vender, comprar, pagar o transferir se hace con los comandos del Discord.
   Con ?demo: prototipo con datos de ejemplo; todo pasa en el navegador y nada se guarda. El concesionario y las
   viviendas salen del catálogo real (panel-catalogo.js).
   Los textos que escribe el usuario se pintan siempre con textContent (nunca innerHTML). */
(function () {
  'use strict';
  // Con ?demo: la demostración con datos de ejemplo. Sin él: el panel de verdad, con inicio de sesión con Discord.
  var DEMO = /(^|[?&])demo(=|&|$)/.test(location.search);
  // true cuando se pintan los datos de /api/personaje. Fase 1, solo lectura: las acciones se hacen en Discord.
  var REAL = false;
  var INVITACION = 'https://discord.gg/QFgEHgJyag';

  var ICONOS = {"arrow-left-right":"<path d=\"M8 3 4 7l4 4\" /><path d=\"M4 7h16\" /><path d=\"m16 21 4-4-4-4\" /><path d=\"M20 17H4\" />","arrow-right":"<path d=\"M5 12h14\" /><path d=\"m12 5 7 7-7 7\" />","banknote":"<rect width=\"20\" height=\"12\" x=\"2\" y=\"6\" rx=\"2\" /><circle cx=\"12\" cy=\"12\" r=\"2\" /><path d=\"M6 12h.01M18 12h.01\" />","briefcase-business":"<path d=\"M12 12h.01\" /><path d=\"M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2\" /><path d=\"M22 13a18.15 18.15 0 0 1-20 0\" /><rect width=\"20\" height=\"14\" x=\"2\" y=\"6\" rx=\"2\" />","building-2":"<path d=\"M10 12h4\" /><path d=\"M10 8h4\" /><path d=\"M14 21v-3a2 2 0 0 0-4 0v3\" /><path d=\"M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2\" /><path d=\"M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16\" />","car":"<path d=\"M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2\" /><circle cx=\"7\" cy=\"17\" r=\"2\" /><path d=\"M9 17h6\" /><circle cx=\"17\" cy=\"17\" r=\"2\" />","circle-check":"<circle cx=\"12\" cy=\"12\" r=\"10\" /><path d=\"m16 9-5.5 5.5L8 12\" />","history":"<path d=\"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8\" /><path d=\"M3 3v5h5\" /><path d=\"M12 7v5l4 2\" />","house":"<path d=\"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8\" /><path d=\"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\" />","id-card":"<path d=\"M13 19a4 4 0 0 0-8 0\" /><path d=\"M16 10h2\" /><path d=\"M16 14h2\" /><circle cx=\"9\" cy=\"12\" r=\"3\" /><rect x=\"2\" y=\"5\" width=\"20\" height=\"14\" rx=\"2\" />","info":"<circle cx=\"12\" cy=\"12\" r=\"10\" /><path d=\"M12 16v-4\" /><path d=\"M12 8h.01\" />","key-round":"<path d=\"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z\" /><circle cx=\"16.5\" cy=\"7.5\" r=\".5\" fill=\"currentColor\" />","landmark":"<path d=\"M10 18v-7\" /><path d=\"M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z\" /><path d=\"M14 18v-7\" /><path d=\"M18 18v-7\" /><path d=\"M3 22h18\" /><path d=\"M6 18v-7\" />","lock":"<rect width=\"18\" height=\"11\" x=\"3\" y=\"11\" rx=\"2\" ry=\"2\" /><path d=\"M7 11V7a5 5 0 0 1 10 0v4\" />","map-pin":"<path d=\"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0\" /><circle cx=\"12\" cy=\"10\" r=\"3\" />","plus":"<path d=\"M5 12h14\" /><path d=\"M12 5v14\" />","receipt":"<path d=\"M12 17V7\" /><path d=\"M16 8h-6a2 2 0 0 0 0 4h4a2 2 0 0 1 0 4H8\" /><path d=\"M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z\" />","search":"<path d=\"m21 21-4.34-4.34\" /><circle cx=\"11\" cy=\"11\" r=\"8\" />","shield-check":"<path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\" /><path d=\"m9 12 2 2 4-4\" />","shopping-cart":"<path d=\"m2.05 2.05 1.099-.028a1 1 0 0 1 1.008.815l2.69 14.347A1 1 0 0 0 7.83 18H18\" /><path d=\"M4.563 5h16.435a1 1 0 0 1 .981 1.204l-1.026 6.226A2 2 0 0 1 18.962 14H6.25\" /><circle cx=\"18\" cy=\"20\" r=\"2\" /><circle cx=\"8\" cy=\"20\" r=\"2\" />","sliders-horizontal":"<path d=\"M10 5H3\" /><path d=\"M12 19H3\" /><path d=\"M14 3v4\" /><path d=\"M16 17v4\" /><path d=\"M21 12h-9\" /><path d=\"M21 19h-5\" /><path d=\"M21 5h-7\" /><path d=\"M8 10v4\" /><path d=\"M8 12H3\" />","tag":"<path d=\"M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z\" /><circle cx=\"7.5\" cy=\"7.5\" r=\".5\" fill=\"currentColor\" />","trending-up":"<path d=\"M16 7h6v6\" /><path d=\"m22 7-8.5 8.5-5-5L2 17\" />","triangle-alert":"<path d=\"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3\" /><path d=\"M12 9v4\" /><path d=\"M12 17h.01\" />","users":"<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\" /><path d=\"M16 3.128a4 4 0 0 1 0 7.744\" /><path d=\"M22 21v-2a4 4 0 0 0-3-3.87\" /><circle cx=\"9\" cy=\"7\" r=\"4\" />","wallet":"<path d=\"M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1\" /><path d=\"M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4\" />","x":"<path d=\"M18 6 6 18\" /><path d=\"m6 6 12 12\" />"};
  var CAT = window.IBIZA_CATALOGO || { coches: [], casas: [] };
  var COMISION = 0.05; // [PLACEHOLDER] comisión de venta: el bot no la tiene todavía
  var TAM = { pequena: 'Casa pequeña', mediana: 'Casa mediana', grande: 'Casa grande' };

  /* ---------- Utilidades ---------- */
  function miles(n) { return String(Math.abs(Math.round(n))).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
  function euros(n, signo) { return (n < 0 ? '−' : signo && n > 0 ? '+' : '') + miles(n) + '\u00a0€'; }
  var fmtFecha = new Intl.DateTimeFormat('es-ES', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
  var fmtDia = new Intl.DateTimeFormat('es-ES', { day: 'numeric', month: 'long', year: 'numeric' });
  function fecha(d) { return fmtFecha.format(new Date(d)).replace('.', ''); }
  function dia(d) { return fmtDia.format(new Date(d)); }
  function placa(p) { return /^[A-Z]{3}\d{3}$/.test(p) ? p.slice(0, 3) + '-' + p.slice(3) : p; }

  function ico(nombre, clase) {
    var s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    s.setAttribute('class', 'ico' + (clase ? ' ' + clase : ''));
    s.setAttribute('viewBox', '0 0 24 24');
    s.setAttribute('aria-hidden', 'true');
    s.setAttribute('focusable', 'false');
    s.innerHTML = ICONOS[nombre] || ''; // constantes del propio archivo
    return s;
  }
  /* h('div.clase', {atributos}, hijos...) · los hijos de texto van como textContent. */
  function h(sel, attrs) {
    var p = sel.split('.');
    var el = document.createElement(p[0] || 'div');
    if (p.length > 1) el.className = p.slice(1).join(' ');
    if (attrs) Object.keys(attrs).forEach(function (k) {
      var v = attrs[k];
      if (v == null || v === false) return;
      if (k.slice(0, 2) === 'on') el.addEventListener(k.slice(2), v);
      else if (k === 'texto') el.textContent = v;
      else el.setAttribute(k, v === true ? '' : v);
    });
    for (var i = 2; i < arguments.length; i++) anadir(el, arguments[i]);
    return el;
  }
  function anadir(el, hijo) {
    if (hijo == null || hijo === false) return;
    if (Array.isArray(hijo)) { hijo.forEach(function (x) { anadir(el, x); }); return; }
    el.appendChild(typeof hijo === 'string' || typeof hijo === 'number' ? document.createTextNode(String(hijo)) : hijo);
  }
  /* Línea al lado de una acción desactivada en el panel de verdad: qué comando del Discord lo hace. */
  function soloDiscord(id, texto, comando) {
    return h('p.motivo.solo-discord', { id: id }, ico('info', 'ico-s'), h('span', null, texto, comando ? [' ', h('code', { texto: comando }), ' en el Discord.'] : null));
  }
  var NOMBRE_CUENTA = { efectivo: 'Efectivo', banco: 'Banco', empresa: 'Empresa', equipo: 'Equipo' };
  function documento(p) { return (p.tipoDocumento || 'DNI') + ' ' + p.dni; }
  function boton(texto, opts) {
    opts = opts || {};
    return h('button.boton' + (opts.clase ? '.' + opts.clase.split(' ').join('.') : ''), { type: opts.tipo || 'button', onclick: opts.click, disabled: opts.desactivado, 'aria-describedby': opts.describe }, opts.icono ? ico(opts.icono, 'ico-s') : null, texto);
  }

  /* ---------- Datos de ejemplo ---------- */
  var AHORA = new Date();
  function hace(dias, horas) { var d = new Date(AHORA); d.setDate(d.getDate() - dias); d.setHours(horas || 12, (dias * 17) % 60, 0, 0); return d.toISOString(); }
  function dentro(dias) { var d = new Date(AHORA); d.setDate(d.getDate() + dias); return d.toISOString(); }
  var siguienteOp = 104233;
  function nuevaOp() { siguienteOp += 1; return 'OP-' + siguienteOp; }

  function datosCompletos() {
    return {
      personaje: { nombre: 'Lucía Marí Torres', dni: '48213907L', ini: 'LM', nacionalidad: 'Española', roblox: true, trabajo: 'Dueña de un chiringuito' },
      efectivo: 1320,
      banco: 12450,
      vehiculos: [
        { id: 'v1', modelo: 'Vellfire Puremia XLE', gama: 'Gama Útil / Económica', matricula: 'JXK912', valor: 26500, desde: hace(64) },
        { id: 'v2', modelo: 'Falcon Advance 100', gama: 'Gama Media / Ciudadana', matricula: 'MRT405', valor: 38500, desde: hace(9), bloqueo: dentro(21), descuento: 10 },
      ],
      propiedades: [
        { id: 'p1', numero: 12, zona: 'Jesús', tam: 'mediana', modo: 'comprada', valor: 50000, semana: 1000, desde: hace(41) },
        { id: 'p2', numero: 52, zona: 'Santa Gertrudis', tam: 'pequena', modo: 'alquilada', valor: 17000, semana: 400, desde: hace(20), proximo: dentro(3) },
      ],
      empresa: {
        nombre: 'Chiringuito Ses Salines', tipo: 'Bar / Chiringuito', ingresos: 4180, gastos: 1640, caja: 9620,
        empleados: [
          { nombre: 'Marc Ribas Ferrer', puesto: 'Encargado', horas: 14.5, sueldo: 620 },
          { nombre: 'Aina Costa Prats', puesto: 'Camarera', horas: 11, sueldo: 480 },
          { nombre: 'Joan Serra Bonet', puesto: 'Camarero', horas: 6.5, sueldo: 480 },
        ],
        stock: [
          { producto: 'Bebidas', cantidad: 64, max: 100 },
          { producto: 'Comida', cantidad: 38, max: 60 },
          { producto: 'Hielo', cantidad: 8, max: 50 },
        ],
        contratos: [
          { con: 'Distribuciones Eivissa', objeto: 'Suministro semanal de bebidas', importe: -600, hasta: dentro(7) },
          { con: 'Hotel Cap Martinet', objeto: 'Servicio de catering los sábados', importe: 900, hasta: dentro(30) },
        ],
      },
      facturas: [
        { id: 'F-2291', emisor: 'Taller Can Bufí', concepto: 'Cambio de neumáticos', importe: 180, vence: dentro(3) },
        { id: 'M-0874', emisor: 'Guardia Civil', concepto: 'Multa por exceso de velocidad', importe: 250, vence: dentro(6) },
      ],
      actividad: [
        { tipo: 'cobro', concepto: 'Nómina semanal · Chiringuito Ses Salines', importe: 850, cuenta: 'banco', fecha: hace(0, 9) },
        { tipo: 'compra', concepto: 'Gasolinera Sant Jordi', importe: -64, cuenta: 'efectivo', fecha: hace(1, 21) },
        { tipo: 'alquiler', concepto: 'Alquiler vivienda n.º 52 · Santa Gertrudis', importe: -400, cuenta: 'banco', fecha: hace(4, 10) },
        { tipo: 'transferencia', concepto: 'Transferencia de Marc Ribas Ferrer · «Bote de la cena»', importe: 120, cuenta: 'banco', fecha: hace(5, 23) },
        { tipo: 'compra', concepto: 'Compra de Falcon Advance 100 (descuento de donador 10 %)', importe: -34650, cuenta: 'banco', fecha: hace(9, 18) },
        { tipo: 'cobro', concepto: 'Ingresos de la empresa · Chiringuito Ses Salines', importe: 3900, cuenta: 'banco', fecha: hace(10, 20) },
        { tipo: 'factura', concepto: 'Factura pagada · Supermercado Vara de Rey', importe: -86, cuenta: 'banco', fecha: hace(11, 13) },
        { tipo: 'alquiler', concepto: 'Alquiler vivienda n.º 52 · Santa Gertrudis', importe: -400, cuenta: 'banco', fecha: hace(11, 10) },
        { tipo: 'cobro', concepto: 'Nómina semanal · Chiringuito Ses Salines', importe: 850, cuenta: 'banco', fecha: hace(14, 9) },
        { tipo: 'transferencia', concepto: 'Transferencia a Aina Costa Prats · «Turno extra»', importe: -150, cuenta: 'banco', fecha: hace(15, 22) },
      ],
    };
  }
  function datosVacios() {
    return {
      personaje: { nombre: 'Lucía Marí Torres', dni: '48213907L', ini: 'LM', nacionalidad: 'Española', roblox: true, trabajo: 'Sin trabajo todavía' },
      efectivo: 500, banco: 0, vehiculos: [], propiedades: [], empresa: null, facturas: [],
      actividad: [{ tipo: 'cobro', concepto: 'Dinero inicial del personaje', importe: 500, cuenta: 'efectivo', fecha: hace(0, 9) }],
    };
  }
  /* Saldo tras cada movimiento y número de operación, calculados de más nuevo a más antiguo. */
  function prepararActividad(d) {
    var saldos = { banco: d.banco, efectivo: d.efectivo };
    d.actividad.forEach(function (m, i) {
      m.op = 'OP-' + (siguienteOp - i);
      m.saldoTras = saldos[m.cuenta];
      saldos[m.cuenta] -= m.importe;
    });
    return d;
  }

  var E = prepararActividad(datosCompletos());
  var vacio = false;

  function patrimonio() {
    return E.efectivo + E.banco +
      E.vehiculos.reduce(function (s, v) { return s + v.valor; }, 0) +
      E.propiedades.reduce(function (s, p) { return s + (p.modo === 'alquilada' ? 0 : p.valor); }, 0);
  }
  function registrar(tipo, concepto, importe, cuenta) {
    if (cuenta === 'banco') E.banco += importe; else if (cuenta === 'efectivo') E.efectivo += importe;
    E.actividad.unshift({ tipo: tipo, concepto: concepto, importe: importe, cuenta: cuenta || 'banco', fecha: new Date().toISOString(), op: nuevaOp(), saldoTras: cuenta === 'efectivo' ? E.efectivo : E.banco });
  }

  /* ---------- Avisos y modal ---------- */
  var avisos = document.getElementById('avisos');
  function avisar(texto) {
    var t = h('div.toast', null, ico('circle-check'), h('span', { texto: texto }));
    avisos.appendChild(t);
    setTimeout(function () { t.remove(); }, 5000);
  }

  var dlg = document.getElementById('modal');
  var volverFoco = null;
  function abrirModal(opts) {
    volverFoco = document.activeElement;
    dlg.className = 'modal' + (opts.ancho ? ' modal-ancho' : '');
    dlg.replaceChildren();
    var idT = 'modal-t', idD = 'modal-d';
    dlg.setAttribute('aria-labelledby', idT);
    if (opts.descripcion) dlg.setAttribute('aria-describedby', idD); else dlg.removeAttribute('aria-describedby');
    dlg.appendChild(h('div.modal-cab', null,
      h('div', null, h('h2', { id: idT, texto: opts.titulo }), opts.descripcion ? h('p', { id: idD, texto: opts.descripcion }) : null),
      h('button.cerrar', { type: 'button', 'aria-label': 'Cerrar', onclick: cerrarModal }, ico('x'))));
    dlg.appendChild(h('div.modal-cuerpo', null, opts.cuerpo));
    if (opts.pie) dlg.appendChild(h('div.modal-pie', null, opts.pie));
    dlg.showModal();
    var foco = dlg.querySelector('[data-foco]');
    if (foco) foco.focus();
  }
  function cerrarModal() { if (dlg.open) dlg.close(); }
  dlg.addEventListener('close', function () { if (volverFoco && document.contains(volverFoco)) volverFoco.focus(); });
  dlg.addEventListener('click', function (e) { if (e.target === dlg) cerrarModal(); }); // clic en el fondo

  function desglose(filas) {
    return h('dl.desglose', null, filas.map(function (f) { return h('div' + (f[2] ? '.total' : ''), null, h('dt', { texto: f[0] }), h('dd', { texto: f[1] })); }));
  }

  /* Venta: precio, comisión, lo que recibes y aviso de que no se puede deshacer. */
  function confirmarVenta(nombre, precio, alConfirmar) {
    var comision = Math.round(precio * COMISION);
    abrirModal({
      titulo: 'Vender ' + nombre,
      descripcion: 'Revisa las cifras antes de confirmar.',
      cuerpo: [
        desglose([['Precio de venta', euros(precio)], ['Comisión (' + Math.round(COMISION * 100) + ' %, dato de ejemplo)', euros(-comision)], ['Recibirás en el banco', euros(precio - comision), true]]),
        h('p.alerta', { role: 'note' }, ico('triangle-alert'), h('span', null, h('strong', { texto: 'Esta acción no se puede deshacer.' }), ' Si te arrepientes, tendrás que volver a comprarlo.')),
      ],
      pie: [h('button.boton.boton-fantasma', { type: 'button', 'data-foco': true, onclick: cerrarModal }, 'Cancelar'), h('button.boton.boton-peligro', { type: 'button', onclick: function () { cerrarModal(); alConfirmar(precio - comision); } }, 'Confirmar venta')],
    });
  }

  /* ---------- Navegación ---------- */
  var SECCIONES = {
    resumen: { titulo: 'Resumen', pintar: pintarResumen },
    vehiculos: { titulo: 'Vehículos', pintar: pintarVehiculos },
    propiedades: { titulo: 'Propiedades', pintar: pintarPropiedades },
    empresa: { titulo: 'Empresa', pintar: pintarEmpresa },
    banco: { titulo: 'Banco', pintar: pintarBanco },
  };
  var actual = 'resumen';
  var contenido = document.getElementById('contenido');
  var titulo = document.getElementById('seccion-titulo');
  var saldoChip = document.getElementById('saldo');

  function ir(seccion, enfocar) {
    if (!SECCIONES[seccion]) seccion = 'resumen';
    actual = seccion;
    Array.prototype.forEach.call(document.querySelectorAll('.secciones a'), function (a) {
      if (a.getAttribute('href') === '#' + seccion) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    titulo.textContent = SECCIONES[seccion].titulo;
    document.title = SECCIONES[seccion].titulo + ' · Tu personaje · Ibiza Roleplay';
    pintar();
    if (enfocar) { titulo.focus(); window.scrollTo(0, 0); }
  }
  function pintar() {
    var saldoPrevio = saldoChip.textContent;
    saldoChip.textContent = euros(E.banco);
    if (saldoPrevio && saldoPrevio !== saldoChip.textContent) {
      var chip = saldoChip.parentNode; chip.classList.add('cambio'); setTimeout(function () { chip.classList.remove('cambio'); }, 1200);
    }
    contenido.replaceChildren(SECCIONES[actual].pintar());
  }
  window.addEventListener('hashchange', function () { if (DEMO || REAL) ir(location.hash.slice(1), true); });

  /* ---------- Resumen ---------- */
  function metrica(icono, nombre, valor, nota, clase) {
    return h('div.metrica' + (clase ? '.' + clase : ''), null, h('span.metrica-nombre', null, ico(icono, 'ico-s'), nombre), h('strong', { texto: valor }), nota ? h('small', { texto: nota }) : null);
  }
  var ICONO_MOV = { cobro: 'banknote', compra: 'shopping-cart', alquiler: 'key-round', transferencia: 'arrow-left-right', venta: 'tag', factura: 'receipt' };
  function listaMovimientos(lista, conSaldo) {
    if (!lista.length) return estadoVacio('history', 'Sin movimientos', 'Cuando cobres, pagues o transfieras dinero aparecerá aquí, con su número de operación.', null);
    return h('ul.movs', null, lista.map(function (m) {
      return h('li.mov', null,
        h('span.mov-ico' + (m.importe > 0 ? '.entrada' : ''), null, ico(ICONO_MOV[m.tipo] || 'receipt')),
        h('div', null, h('div.mov-concepto', { texto: m.concepto }), h('div.mov-meta', null, h('time', { datetime: m.fecha, texto: fecha(m.fecha) }), h('span', { texto: NOMBRE_CUENTA[m.cuenta] || 'Banco' }), h('span.mov-id', { texto: m.op }))),
        h('div.mov-importe' + (m.importe > 0 ? '.mas' : m.importe < 0 ? '.menos' : ''), null, m.importe ? euros(m.importe, true) : '0 €', conSaldo && m.saldoTras != null ? h('span.mov-saldo', { texto: 'Saldo: ' + euros(m.saldoTras) }) : null));
    }));
  }
  function estadoVacio(icono, tituloV, texto, accion) {
    return h('div.estado-vacio', null, h('span.tarjeta-icono', null, ico(icono)), h('h3', { texto: tituloV }), h('p', { texto: texto }), accion);
  }

  function pintarResumen() {
    var p = E.personaje;
    var ingresos = E.empresa ? E.empresa.ingresos : 0;
    var raiz = h('div.contenido-in');
    raiz.appendChild(h('div.caja-p.ficha', null,
      h('span.avatar-ini', { 'aria-hidden': 'true', texto: p.ini }),
      h('div', null, h('h2', { texto: p.nombre }), h('div.ficha-datos', null,
        h('span', null, ico('id-card', 'ico-s'), h('span.mov-id', { texto: documento(p) })),
        h('span', null, ico('briefcase-business', 'ico-s'), p.trabajo || 'Sin trabajo con sueldo'),
        p.roblox ? h('span.ok', null, ico('shield-check', 'ico-s'), 'Roblox vinculado') : null))));
    raiz.appendChild(h('div.metricas', null,
      metrica('wallet', 'Efectivo', euros(E.efectivo)),
      metrica('landmark', 'Banco', euros(E.banco)),
      metrica('trending-up', 'Patrimonio total', euros(patrimonio()), 'Dinero + vehículos + casas en propiedad', 'metrica-total'),
      metrica('building-2', 'Ingresos de la empresa', E.empresa ? euros(ingresos) : 'Sin empresa', E.empresa ? 'Esta semana' : null)));
    raiz.appendChild(h('div.dos-col', null,
      h('section.bloque', { 'aria-labelledby': 'act-t' },
        h('div.bloque-cab', null, h('h2', { id: 'act-t', texto: 'Actividad reciente' }), h('a.enlace-flecha', { href: '#banco' }, 'Ver el registro completo', ico('arrow-right', 'ico-s'))),
        listaMovimientos(E.actividad.slice(0, 5), false)),
      h('section.bloque', { 'aria-labelledby': 'acc-t' },
        h('div.bloque-cab', null, h('h2', { id: 'acc-t', texto: 'Acciones rápidas' })),
        h('div.acciones-rapidas', null,
          h('button.accion', { type: 'button', onclick: abrirConcesionario }, ico('car'), 'Comprar vehículo'),
          h('button.accion', { type: 'button', onclick: abrirInmobiliaria }, ico('house'), 'Comprar vivienda'),
          h('button.accion', { type: 'button', onclick: function () { location.hash = 'empresa'; } }, ico('building-2'), E.empresa ? 'Gestionar empresa' : 'Crear empresa'),
          h('button.accion', { type: 'button', onclick: function () { location.hash = 'banco'; setTimeout(function () { var i = document.getElementById('tr-dni'); if (i) i.focus(); }, 50); } }, ico('arrow-left-right'), 'Transferir')))));
    return raiz.childNodes.length ? fragmento(raiz) : raiz;
  }
  function fragmento(raiz) { var f = document.createDocumentFragment(); while (raiz.firstChild) f.appendChild(raiz.firstChild); return f; }

  /* ---------- Vehículos ---------- */
  function placaEl(m) { return h('span.placa', { 'aria-label': 'Matrícula ' + placa(m) }, h('span.placa-ue', { 'aria-hidden': 'true', texto: 'E' }), h('span.placa-num', { 'aria-hidden': 'true', texto: placa(m) })); }
  function pintarVehiculos() {
    var f = document.createDocumentFragment();
    f.appendChild(h('div.bloque-cab', null,
      h('div', null, h('h2', { texto: E.vehiculos.length ? E.vehiculos.length + (E.vehiculos.length === 1 ? ' vehículo' : ' vehículos') : 'Tus vehículos' }), h('p', { texto: 'Valor total: ' + euros(E.vehiculos.reduce(function (s, v) { return s + v.valor; }, 0)) })),
      boton('Comprar vehículo', { clase: 'boton-principal', icono: 'shopping-cart', click: abrirConcesionario })));
    if (!E.vehiculos.length) {
      f.appendChild(estadoVacio('car', 'Todavía no tienes vehículo', 'En el concesionario hay ' + CAT.coches.length + ' modelos, desde ' + euros(Math.min.apply(null, CAT.coches.map(function (c) { return c.precio || c[2]; }))) + '. Filtra por precio, marca o gama y elige el tuyo.', boton('Abrir el concesionario', { clase: 'boton-principal', icono: 'car', click: abrirConcesionario })));
      return f;
    }
    f.appendChild(h('div.rejilla-p', null, E.vehiculos.map(function (v) {
      var bloqueado = v.bloqueo && new Date(v.bloqueo) > new Date();
      var idMotivo = 'motivo-' + v.id;
      return h('article.bien', { 'aria-labelledby': 'veh-' + v.id },
        h('div.bien-cab', null, placaEl(v.matricula), bloqueado ? h('span.estado-p.estado-aviso', null, ico('lock', 'ico-s'), 'Venta bloqueada') : h('span.estado-p.estado-ok', null, ico('circle-check', 'ico-s'), 'Al día')),
        h('div', null, h('h3', { id: 'veh-' + v.id, texto: v.modelo }), h('p.bien-sub', { texto: v.gama })),
        h('dl', null, h('div', null, h('dt', { texto: 'Valor' }), h('dd', { texto: euros(v.valor) })), h('div', null, h('dt', { texto: 'Tuyo desde' }), h('dd', { texto: dia(v.desde) }))),
        bloqueado ? h('p.motivo', { id: idMotivo }, ico('info', 'ico-s'), h('span', { texto: 'Lo compraste con un descuento de donador del ' + v.descuento + ' %: no se puede vender hasta el ' + dia(v.bloqueo) + '.' })) : null,
        REAL ? soloDiscord('dc-' + v.id, 'Se vende o se traspasa con', '/vender-coche') : null,
        h('div.bien-acciones', null,
          boton('Vender', { icono: 'tag', desactivado: bloqueado || REAL, describe: REAL ? 'dc-' + v.id : bloqueado ? idMotivo : null, click: function () {
            confirmarVenta(v.modelo + ' (' + placa(v.matricula) + ')', v.valor, function (recibes) {
              E.vehiculos = E.vehiculos.filter(function (x) { return x !== v; });
              registrar('venta', 'Venta de ' + v.modelo + ' (' + placa(v.matricula) + ')', recibes, 'banco');
              pintar(); avisar('Has vendido el ' + v.modelo + '. Te han entrado ' + euros(recibes) + ' en el banco.');
            });
          } }),
          boton('Transferir', { icono: 'arrow-left-right', desactivado: REAL, describe: REAL ? 'dc-' + v.id : null, click: function () { transferirBien('el ' + v.modelo + ' (' + placa(v.matricula) + ')', function (dni) {
            E.vehiculos = E.vehiculos.filter(function (x) { return x !== v; });
            registrar('transferencia', 'Traspaso de ' + v.modelo + ' (' + placa(v.matricula) + ') al DNI ' + dni, 0, 'banco');
            pintar(); avisar('Has traspasado el ' + v.modelo + ' al DNI ' + dni + '.');
          }); } })));
    })));
    return f;
  }

  function campoDni(id) {
    return h('label', null, 'DNI o NIE del otro personaje', h('input', { id: id, name: 'dni', required: true, maxlength: 9, autocomplete: 'off', placeholder: '12345678Z', 'aria-describedby': id + '-ayuda', 'data-foco': true }), h('small', { id: id + '-ayuda', texto: '8 números y una letra, o X/Y/Z, 7 números y una letra.' }), h('span.campo-error', { id: id + '-error', 'aria-live': 'polite' }));
  }
  function dniValido(v) { return /^(\d{8}|[XYZ]\d{7})[A-Z]$/.test(v); }
  function transferirBien(nombre, alConfirmar) {
    var form = h('form.form-p', { id: 'f-traspaso', novalidate: true }, campoDni('tb-dni'),
      h('p.alerta', { role: 'note' }, ico('triangle-alert'), h('span', null, h('strong', { texto: 'Esta acción no se puede deshacer.' }), ' El traspaso es gratis y queda en el registro.')));
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var i = form.querySelector('input'); var v = i.value.trim().toUpperCase(); var err = document.getElementById('tb-dni-error');
      if (!dniValido(v)) { i.setAttribute('aria-invalid', 'true'); err.textContent = 'Ese documento no tiene el formato correcto.'; i.focus(); return; }
      if (v === E.personaje.dni) { i.setAttribute('aria-invalid', 'true'); err.textContent = 'Ese DNI es el tuyo.'; i.focus(); return; }
      cerrarModal(); alConfirmar(v);
    });
    abrirModal({ titulo: 'Transferir ' + nombre, descripcion: 'El otro personaje lo recibe al momento.', cuerpo: form,
      pie: [boton('Cancelar', { click: cerrarModal, clase: 'boton-fantasma' }), h('button.boton.boton-principal', { type: 'submit', form: 'f-traspaso' }, 'Confirmar traspaso')] });
  }

  /* Concesionario: catálogo real con filtros por precio, marca y gama. */
  function abrirConcesionario() {
    var coches = CAT.coches.map(function (c) { return { gama: c[0], modelo: c[1], precio: c[2], marca: c[1].split(' ')[0] }; });
    var marcas = coches.map(function (c) { return c.marca; }).filter(function (m, i, a) { return a.indexOf(m) === i; }).sort();
    var gamas = coches.map(function (c) { return c.gama; }).filter(function (m, i, a) { return a.indexOf(m) === i; });
    var sPrecio = h('select', { id: 'f-precio' }, h('option', { value: '', texto: 'Cualquier precio' }), [20000, 40000, 80000, 150000].map(function (n) { return h('option', { value: n, texto: 'Hasta ' + euros(n) }); }), h('option', { value: 'saldo', texto: 'Lo que puedo pagar (' + euros(E.banco) + ')' }));
    var sMarca = h('select', { id: 'f-marca' }, h('option', { value: '', texto: 'Todas las marcas' }), marcas.map(function (m) { return h('option', { value: m, texto: m }); }));
    var sGama = h('select', { id: 'f-gama' }, h('option', { value: '', texto: 'Todas las gamas' }), gamas.map(function (g) { return h('option', { value: g, texto: g }); }));
    var contador = h('p.contador', { 'aria-live': 'polite' });
    var lista = h('ul.lista-tienda');
    function filtrar() {
      var max = sPrecio.value === 'saldo' ? E.banco : Number(sPrecio.value) || Infinity;
      var res = coches.filter(function (c) { return c.precio <= max && (!sMarca.value || c.marca === sMarca.value) && (!sGama.value || c.gama === sGama.value); }).sort(function (a, b) { return a.precio - b.precio; });
      contador.textContent = res.length === 1 ? '1 modelo' : res.length + ' modelos';
      lista.replaceChildren();
      if (!res.length) { lista.appendChild(h('li', null, estadoVacio('search', 'Ningún modelo con esos filtros', 'Prueba a subir el precio máximo o a quitar la marca.', boton('Quitar filtros', { click: function () { sPrecio.value = ''; sMarca.value = ''; sGama.value = ''; filtrar(); } })))); return; }
      res.forEach(function (c) {
        var falta = c.precio - E.banco;
        lista.appendChild(h('li.producto', null,
          h('div', null, h('div.producto-nombre', { texto: c.modelo }), h('div.producto-meta', { texto: c.gama + (falta > 0 ? ' · Te faltan ' + euros(falta) : '') })),
          h('div.producto-precio', { texto: euros(c.precio) }),
          boton('Comprar', { clase: 'boton-s', desactivado: REAL || falta > 0, click: function () { comprarCoche(c); } })));
      });
    }
    [sPrecio, sMarca, sGama].forEach(function (s) { s.addEventListener('change', filtrar); });
    filtrar();
    abrirModal({ ancho: true, titulo: 'Concesionario', descripcion: REAL ? 'Catálogo real del servidor. Desde aquí solo se mira: el coche se compra con /comprar-coche en el Discord.' : 'Catálogo real del servidor. Se paga desde tu cuenta del banco.', cuerpo: [
      h('div.filtros', null, h('label', { for: 'f-precio' }, 'Precio', sPrecio), h('label', { for: 'f-marca' }, 'Marca', sMarca), h('label', { for: 'f-gama' }, 'Gama', sGama)), contador, lista] });
    sPrecio.focus();
  }
  function comprarCoche(c) {
    abrirModal({ titulo: 'Comprar ' + c.modelo, descripcion: c.gama, cuerpo: desglose([['Precio', euros(c.precio)], ['Saldo en el banco', euros(E.banco)], ['Saldo tras la compra', euros(E.banco - c.precio), true]]),
      pie: [boton('Cancelar', { click: cerrarModal, clase: 'boton-fantasma' }), h('button.boton.boton-principal', { type: 'button', 'data-foco': true, onclick: function () {
        var letras = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', m = '';
        for (var i = 0; i < 3; i++) m += letras[Math.floor(Math.random() * 26)];
        m += String(Math.floor(Math.random() * 900) + 100);
        E.vehiculos.push({ id: 'v' + Date.now(), modelo: c.modelo, gama: c.gama, matricula: m, valor: c.precio, desde: new Date().toISOString() });
        registrar('compra', 'Compra de ' + c.modelo + ' (' + placa(m) + ')', -c.precio, 'banco');
        cerrarModal(); location.hash = 'vehiculos'; pintar(); avisar('¡Enhorabuena! Ya tienes tu ' + c.modelo + ' con matrícula ' + placa(m) + '.');
      } }, 'Confirmar compra')] });
  }

  /* ---------- Propiedades ---------- */
  function nombreCasa(p) { return 'Vivienda n.º ' + p.numero; }
  function pintarPropiedades() {
    var f = document.createDocumentFragment();
    var compradas = E.propiedades.filter(function (p) { return p.modo !== 'alquilada'; });
    f.appendChild(h('div.bloque-cab', null, h('div', null, h('h2', { texto: 'Tus propiedades' }), h('p', { texto: compradas.length ? 'En propiedad: ' + euros(compradas.reduce(function (s, p) { return s + p.valor; }, 0)) : 'Ninguna en propiedad todavía' }))));
    var rej = h('div.rejilla-p');
    E.propiedades.forEach(function (p) {
      var estado = p.modo === 'alquilada' ? h('span.estado-p.estado-info', null, ico('key-round', 'ico-s'), 'Alquilada') : p.modo === 'enAlquiler' ? h('span.estado-p.estado-aviso', null, ico('users', 'ico-s'), 'La alquilas tú') : h('span.estado-p.estado-ok', null, ico('circle-check', 'ico-s'), 'Comprada');
      var datos = p.modo === 'alquilada'
        ? [['Alquiler semanal', euros(p.semana)], ['Próximo pago', dia(p.proximo)]]
        : p.modo === 'enAlquiler' ? [['Valor', euros(p.valor)], ['Cobras cada semana', euros(p.precioAlquiler)]]
        : [['Valor', euros(p.valor)], ['Tuya desde', dia(p.desde)]];
      var acciones = p.modo === 'alquilada'
        ? [boton('Dejar el alquiler', { icono: 'x', desactivado: REAL, click: function () { dejarAlquiler(p); } })]
        : [boton('Vender', { icono: 'tag', desactivado: REAL, click: function () {
            confirmarVenta(nombreCasa(p) + ' de ' + p.zona, p.valor, function (recibes) {
              E.propiedades = E.propiedades.filter(function (x) { return x !== p; });
              registrar('venta', 'Venta de la ' + nombreCasa(p).toLowerCase() + ' · ' + p.zona, recibes, 'banco');
              pintar(); avisar('Has vendido la ' + nombreCasa(p).toLowerCase() + '. Te han entrado ' + euros(recibes) + ' en el banco.');
            });
          } }),
          p.modo === 'enAlquiler' ? boton('Quitar del alquiler', { icono: 'x', desactivado: REAL, click: function () { p.modo = 'comprada'; pintar(); avisar('La ' + nombreCasa(p).toLowerCase() + ' ya no está en alquiler.'); } }) : boton('Alquilar', { icono: 'key-round', desactivado: REAL, click: function () { ponerEnAlquiler(p); } })];
      rej.appendChild(h('article.bien', { 'aria-labelledby': 'casa-' + p.id },
        h('div.bien-cab', null, h('span.tarjeta-icono', null, ico('house')), estado),
        h('div', null, h('h3', { id: 'casa-' + p.id, texto: nombreCasa(p) }), h('p.bien-sub', null, ico('map-pin', 'ico-s'), ' ' + p.zona + ' · ' + TAM[p.tam])),
        h('dl', null, datos.map(function (d) { return h('div', null, h('dt', { texto: d[0] }), h('dd', { texto: d[1] })); })),
        REAL ? (p.modo === 'alquilada' ? soloDiscord('dc-' + p.id, 'El alquiler se cobra solo cada semana de tu cuenta del banco.', null) : soloDiscord('dc-' + p.id, 'Se pone a la venta o en alquiler con', '/gestionar-vivienda')) : null,
        h('div.bien-acciones', null, acciones)));
    });
    rej.appendChild(h('button.vacia', { type: 'button', onclick: abrirInmobiliaria }, h('span.tarjeta-icono', null, ico('plus')), h('strong', { texto: 'Comprar vivienda' }), h('span', { texto: CAT.casas.length + ' viviendas en 5 zonas de la isla, para comprar o alquilar.' })));
    f.appendChild(rej);
    return f;
  }
  function ponerEnAlquiler(p) {
    var form = h('form.form-p', { id: 'f-alquiler', novalidate: true },
      h('label', null, 'Precio por semana (€)', h('input', { id: 'al-precio', type: 'number', inputmode: 'numeric', min: 1, step: 1, value: p.semana, required: true, 'data-foco': true, 'aria-describedby': 'al-ayuda' }), h('small', { id: 'al-ayuda', texto: 'Referencia de CaixaBalear para esta casa: ' + euros(p.semana) + ' por semana.' }), h('span.campo-error', { id: 'al-error', 'aria-live': 'polite' })));
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var i = document.getElementById('al-precio'); var n = Math.round(Number(i.value));
      if (!(n > 0)) { i.setAttribute('aria-invalid', 'true'); document.getElementById('al-error').textContent = 'Pon un precio mayor que 0.'; i.focus(); return; }
      p.modo = 'enAlquiler'; p.precioAlquiler = n; cerrarModal(); pintar(); avisar('La ' + nombreCasa(p).toLowerCase() + ' ya está en alquiler por ' + euros(n) + ' a la semana.');
    });
    abrirModal({ titulo: 'Alquilar la ' + nombreCasa(p).toLowerCase(), descripcion: 'Otros jugadores podrán solicitarla. Sigue siendo tuya.', cuerpo: form,
      pie: [boton('Cancelar', { click: cerrarModal, clase: 'boton-fantasma' }), h('button.boton.boton-principal', { type: 'submit', form: 'f-alquiler' }, 'Poner en alquiler')] });
  }
  function dejarAlquiler(p) {
    abrirModal({ titulo: 'Dejar la ' + nombreCasa(p).toLowerCase(), descripcion: p.zona + ' · ' + TAM[p.tam],
      cuerpo: [desglose([['Alquiler semanal', euros(p.semana)], ['Pagos futuros', 'Se cancelan']]), h('p.alerta', { role: 'note' }, ico('triangle-alert'), h('span', null, h('strong', { texto: 'Esta acción no se puede deshacer.' }), ' La casa vuelve a estar libre para cualquiera.'))],
      pie: [h('button.boton.boton-fantasma', { type: 'button', 'data-foco': true, onclick: cerrarModal }, 'Cancelar'), h('button.boton.boton-peligro', { type: 'button', onclick: function () {
        E.propiedades = E.propiedades.filter(function (x) { return x !== p; });
        registrar('alquiler', 'Fin del alquiler de la ' + nombreCasa(p).toLowerCase() + ' · ' + p.zona, 0, 'banco');
        cerrarModal(); pintar(); avisar('Has dejado la ' + nombreCasa(p).toLowerCase() + '.');
      } }, 'Dejar el alquiler')] });
  }
  /* Inmobiliaria: viviendas reales del servidor que no son tuyas. */
  function abrirInmobiliaria() {
    var mias = E.propiedades.map(function (p) { return p.numero; });
    var casas = CAT.casas.filter(function (c) { return mias.indexOf(c[0]) === -1; }).map(function (c) { return { numero: c[0], zona: c[1], tam: c[2], precio: c[3], semana: c[4] }; });
    var zonas = casas.map(function (c) { return c.zona; }).filter(function (z, i, a) { return a.indexOf(z) === i; });
    var sZona = h('select', { id: 'f-zona' }, h('option', { value: '', texto: 'Todas las zonas' }), zonas.map(function (z) { return h('option', { value: z, texto: z }); }));
    var sTam = h('select', { id: 'f-tam' }, h('option', { value: '', texto: 'Cualquier tamaño' }), Object.keys(TAM).map(function (t) { return h('option', { value: t, texto: TAM[t] }); }));
    var contador = h('p.contador', { 'aria-live': 'polite' });
    var lista = h('ul.lista-tienda');
    function filtrar() {
      var res = casas.filter(function (c) { return (!sZona.value || c.zona === sZona.value) && (!sTam.value || c.tam === sTam.value); });
      contador.textContent = res.length + (res.length === 1 ? ' vivienda' : ' viviendas') + (REAL ? ' · la disponibilidad real se ve con /solicitar-vivienda' : ' · en el prototipo todas aparecen libres');
      lista.replaceChildren();
      res.forEach(function (c) {
        var falta = c.precio - E.banco;
        lista.appendChild(h('li.producto', null,
          h('div', null, h('div.producto-nombre', { texto: 'Vivienda n.º ' + c.numero + ' · ' + c.zona }), h('div.producto-meta', { texto: TAM[c.tam] + ' · Alquiler ' + euros(c.semana) + '/semana' + (falta > 0 ? ' · Para comprar te faltan ' + euros(falta) : '') })),
          h('div.producto-precio', { texto: euros(c.precio) }),
          h('div.bien-acciones', null,
            boton('Alquilar', { clase: 'boton-s', desactivado: REAL || c.semana > E.banco, click: function () { contratarCasa(c, 'alquilada'); } }),
            boton('Comprar', { clase: 'boton-s boton-principal', desactivado: REAL || falta > 0, click: function () { contratarCasa(c, 'comprada'); } }))));
      });
    }
    [sZona, sTam].forEach(function (s) { s.addEventListener('change', filtrar); });
    filtrar();
    abrirModal({ ancho: true, titulo: 'Viviendas', descripcion: REAL ? 'Precios oficiales de CaixaBalear. Desde aquí solo se mira: se compra o se alquila con /solicitar-vivienda en el Discord.' : 'Precios oficiales de CaixaBalear. Se paga desde tu cuenta del banco.', cuerpo: [h('div.filtros', null, h('label', { for: 'f-zona' }, 'Zona', sZona), h('label', { for: 'f-tam' }, 'Tamaño', sTam)), contador, lista] });
    sZona.focus();
  }
  function contratarCasa(c, modo) {
    var importe = modo === 'comprada' ? c.precio : c.semana;
    abrirModal({ titulo: (modo === 'comprada' ? 'Comprar' : 'Alquilar') + ' la vivienda n.º ' + c.numero, descripcion: c.zona + ' · ' + TAM[c.tam],
      cuerpo: desglose([[modo === 'comprada' ? 'Precio' : 'Primera semana', euros(importe)], ['Saldo en el banco', euros(E.banco)], ['Saldo después', euros(E.banco - importe), true]]),
      pie: [boton('Cancelar', { click: cerrarModal, clase: 'boton-fantasma' }), h('button.boton.boton-principal', { type: 'button', 'data-foco': true, onclick: function () {
        var d = new Date(); d.setDate(d.getDate() + 7);
        E.propiedades.push({ id: 'p' + Date.now(), numero: c.numero, zona: c.zona, tam: c.tam, modo: modo, valor: c.precio, semana: c.semana, desde: new Date().toISOString(), proximo: d.toISOString() });
        registrar(modo === 'comprada' ? 'compra' : 'alquiler', (modo === 'comprada' ? 'Compra' : 'Alquiler') + ' de la vivienda n.º ' + c.numero + ' · ' + c.zona, -importe, 'banco');
        cerrarModal(); location.hash = 'propiedades'; pintar(); avisar(modo === 'comprada' ? 'La vivienda n.º ' + c.numero + ' ya es tuya.' : 'Ya vives de alquiler en la vivienda n.º ' + c.numero + '.');
      } }, modo === 'comprada' ? 'Confirmar compra' : 'Confirmar alquiler')] });
  }

  /* ---------- Empresa ---------- */
  function sinDatos(id, tituloS, texto) {
    return h('section.bloque', { 'aria-labelledby': id }, h('div.bloque-cab', null, h('h2', { id: id, texto: tituloS })), h('p.bien-sub', { texto: texto }));
  }
  function pintarEmpresa() {
    var f = document.createDocumentFragment();
    var e = E.empresa;
    if (!e) {
      f.appendChild(estadoVacio('building-2', 'Todavía no tienes empresa', 'Monta tu negocio en la isla: un bar, un taller, una tienda… Con una empresa puedes contratar empleados, llevar stock y firmar contratos.', REAL ? soloDiscord('dc-empresa', 'Se crea con', '/crear-empresa') : boton('Crear empresa', { clase: 'boton-principal', icono: 'plus', click: function () { avisar('En el servidor se crea con /crear-empresa en Discord. Este botón la abrirá desde aquí.'); } })));
      return f;
    }
    f.appendChild(h('div.caja-p.empresa-cab', null, h('div', null, h('h2', { texto: e.nombre }), h('p.bien-sub', { texto: e.tipo + ' · ' + e.empleados.length + (e.empleados.length === 1 ? ' persona' : ' personas') + ' en plantilla' + (e.otras ? ' · tienes ' + e.otras + ' empresa' + (e.otras === 1 ? '' : 's') + ' más' : '') })), REAL ? soloDiscord('dc-empresa', 'Se gestiona con', '/empresa') : boton('Gestionar empresa', { clase: 'boton-principal', icono: 'sliders-horizontal', click: function () { avisar('En el prototipo no abre nada. En el servidor esto es /empresa en Discord.'); } })));
    f.appendChild(h('div.metricas', null,
      metrica('trending-up', 'Ingresos', euros(e.ingresos), 'Esta semana'),
      metrica('receipt', 'Gastos', euros(e.gastos), REAL ? 'Sueldos base de esta semana' : 'Sueldos y proveedores'),
      metrica('wallet', 'Caja de la empresa', euros(e.caja)),
      metrica('users', 'Empleados', String(e.empleados.length), e.empleados.reduce(function (s, x) { return s + x.horas; }, 0).toLocaleString('es-ES') + ' h fichadas esta semana')));
    f.appendChild(h('div.dos-col', null,
      h('section.bloque', { 'aria-labelledby': 'emp-t' }, h('div.bloque-cab', null, h('h2', { id: 'emp-t', texto: 'Empleados' })),
        h('div.tabla-envoltura', { tabindex: 0, role: 'region', 'aria-label': 'Tabla (desliza para ver más)' }, h('table.tabla', null, h('thead', null, h('tr', null, h('th', { scope: 'col', texto: 'Nombre' }), h('th', { scope: 'col', texto: 'Puesto' }), h('th.num', { scope: 'col', texto: 'Horas' }), h('th.num', { scope: 'col', texto: 'Sueldo/sem.' }))),
          h('tbody', null, e.empleados.map(function (x) { return h('tr', null, h('td', { texto: x.nombre }), h('td', { texto: x.puesto }), h('td.num', { texto: x.horas.toLocaleString('es-ES') + ' h' }), h('td.num', { texto: euros(x.sueldo) })); }))))),
      !e.stock.length ? sinDatos('stock-t', 'Stock', 'El bot todavía no lleva el stock de las empresas.') : h('section.bloque', { 'aria-labelledby': 'stock-t' }, h('div.bloque-cab', null, h('h2', { id: 'stock-t', texto: 'Stock' })),
        h('div.caja-p.stock', null, e.stock.map(function (s) {
          var id = 'st-' + s.producto;
          return h('div.stock-fila', null, h('div', null, h('span', { id: id, texto: s.producto }), h('span', { texto: s.cantidad + ' de ' + s.max + (s.cantidad / s.max < .25 ? ' · reponer' : '') })), h('meter', { min: 0, max: s.max, low: s.max * .25, high: s.max * .5, optimum: s.max, value: s.cantidad, 'aria-labelledby': id }));
        })))));
    f.appendChild(!e.contratos.length ? sinDatos('con-t', 'Contratos', 'El bot todavía no lleva contratos entre empresas.') : h('section.bloque', { 'aria-labelledby': 'con-t' }, h('div.bloque-cab', null, h('h2', { id: 'con-t', texto: 'Contratos' })),
      h('div.tabla-envoltura', { tabindex: 0, role: 'region', 'aria-label': 'Tabla (desliza para ver más)' }, h('table.tabla', null, h('thead', null, h('tr', null, h('th', { scope: 'col', texto: 'Con' }), h('th', { scope: 'col', texto: 'Qué' }), h('th.num', { scope: 'col', texto: 'Importe/sem.' }), h('th', { scope: 'col', texto: 'Hasta' }))),
        h('tbody', null, e.contratos.map(function (c) { return h('tr', null, h('td', { texto: c.con }), h('td', { texto: c.objeto }), h('td.num' + (c.importe > 0 ? '.mas' : '.menos'), { texto: euros(c.importe, true) }), h('td', { texto: dia(c.hasta) })); }))))));
    return f;
  }

  /* ---------- Banco ---------- */
  var filtroTipo = '', filtroTexto = '';
  function pintarBanco() {
    var f = document.createDocumentFragment();
    var form = h('form.form-p', { novalidate: true },
      campoTransferencia());
    form.addEventListener('submit', enviarTransferencia);
    f.appendChild(h('div.banco-grid', null,
      h('div.caja-p', null, h('div.saldo-grande', null, h('span', { texto: 'Saldo en CaixaBalear' }), h('strong', { texto: euros(E.banco) }), h('span', { texto: 'Efectivo encima: ' + euros(E.efectivo) })),
        facturasPendientes()),
      h('section.caja-p', { 'aria-labelledby': 'tr-t' }, h('h2', { id: 'tr-t', texto: 'Transferir dinero' }), REAL ? soloDiscord('dc-transferir', 'Se paga a otra persona, con tarjeta o en efectivo, con', '/pagar') : form)));
    f.appendChild(registroCompleto());
    return f;
  }
  function campoTransferencia() {
    return [
      h('label', null, 'DNI o NIE de quien recibe', h('input', { id: 'tr-dni', name: 'dni', required: true, maxlength: 9, autocomplete: 'off', placeholder: '12345678Z', 'aria-describedby': 'tr-dni-error' }), h('span.campo-error', { id: 'tr-dni-error', 'aria-live': 'polite' })),
      h('label', null, 'Importe (€)', h('input', { id: 'tr-importe', name: 'importe', type: 'number', inputmode: 'numeric', min: 1, step: 1, required: true, 'aria-describedby': 'tr-importe-ayuda tr-importe-error' }), h('small', { id: 'tr-importe-ayuda', texto: 'Disponible: ' + euros(E.banco) }), h('span.campo-error', { id: 'tr-importe-error', 'aria-live': 'polite' })),
      h('label', null, 'Concepto ', h('small', { texto: '(opcional, lo verá el otro jugador)' }), h('input', { id: 'tr-concepto', name: 'concepto', maxlength: 60, autocomplete: 'off', placeholder: 'Por ejemplo: la cena del sábado' })),
      h('button.boton.boton-principal', { type: 'submit' }, ico('arrow-left-right', 'ico-s'), 'Revisar transferencia'),
    ];
  }
  function enviarTransferencia(e) {
    e.preventDefault();
    var iDni = document.getElementById('tr-dni'), iImp = document.getElementById('tr-importe'), iCon = document.getElementById('tr-concepto');
    var dni = iDni.value.trim().toUpperCase(), imp = Math.round(Number(iImp.value)), concepto = iCon.value.trim();
    var eD = document.getElementById('tr-dni-error'), eI = document.getElementById('tr-importe-error');
    eD.textContent = ''; eI.textContent = ''; iDni.removeAttribute('aria-invalid'); iImp.removeAttribute('aria-invalid');
    var mal = null;
    if (!dniValido(dni) || dni === E.personaje.dni) { eD.textContent = dni === E.personaje.dni ? 'No puedes transferirte dinero a ti misma.' : 'Escribe un DNI (8 números y una letra) o un NIE (X, Y o Z, 7 números y una letra).'; iDni.setAttribute('aria-invalid', 'true'); mal = mal || iDni; }
    if (!(imp > 0)) { eI.textContent = 'Pon un importe mayor que 0.'; iImp.setAttribute('aria-invalid', 'true'); mal = mal || iImp; }
    else if (imp > E.banco) { eI.textContent = 'No tienes tanto en el banco: te faltan ' + euros(imp - E.banco) + '.'; iImp.setAttribute('aria-invalid', 'true'); mal = mal || iImp; }
    if (mal) { mal.focus(); return; }
    abrirModal({ titulo: 'Confirmar transferencia', descripcion: 'Para el DNI ' + dni + (concepto ? ' · «' + concepto + '»' : ''),
      cuerpo: [desglose([['Importe', euros(imp)], ['Comisión', '0 €'], ['Saldo después', euros(E.banco - imp), true]]), h('p.alerta', { role: 'note' }, ico('triangle-alert'), h('span', null, h('strong', { texto: 'Esta acción no se puede deshacer.' }), ' Comprueba bien el DNI.'))],
      pie: [boton('Cancelar', { click: cerrarModal, clase: 'boton-fantasma' }), h('button.boton.boton-principal', { type: 'button', 'data-foco': true, onclick: function () {
        registrar('transferencia', 'Transferencia al DNI ' + dni + (concepto ? ' · «' + concepto + '»' : ''), -imp, 'banco');
        cerrarModal(); pintar(); avisar('Has enviado ' + euros(imp) + ' al DNI ' + dni + '.');
      } }, 'Enviar ' + euros(imp))] });
  }
  function facturasPendientes() {
    var cont = h('div.facturas');
    cont.appendChild(h('div.bloque-cab', null, h('h2', { texto: 'Facturas pendientes' })));
    if (!E.facturas.length) { cont.appendChild(h('p.bien-sub', { texto: 'No tienes nada pendiente de pagar. Cuando te llegue una factura o una multa, la verás aquí.' })); return h('div.bloque', null, cont); }
    cont.appendChild(h('div.movs', null, E.facturas.map(function (fa) {
      return h('div.factura', null,
        h('div', null, h('div.mov-concepto', { texto: fa.concepto }), h('div.factura-meta', null, fa.emisor + (fa.vence ? ' · vence el ' + dia(fa.vence) : '') + ' · ', h('span.mov-id', { texto: fa.id }))),
        h('div.mov-importe', { texto: euros(fa.importe) }),
        h('div', null), boton('Pagar ' + euros(fa.importe), { clase: 'boton-s', desactivado: REAL || fa.importe > E.banco, describe: REAL ? 'dc-facturas' : null, click: function () {
          E.facturas = E.facturas.filter(function (x) { return x !== fa; });
          registrar('factura', 'Factura pagada · ' + fa.emisor + ' · ' + fa.concepto + ' (' + fa.id + ')', -fa.importe, 'banco');
          pintar(); avisar('Factura ' + fa.id + ' pagada.');
        } }));
    })));
    if (REAL) cont.appendChild(soloDiscord('dc-facturas', 'Las facturas se aceptan desde el mensaje privado del bot y las multas se pagan con', '/pagar-multa'));
    return h('div.bloque', null, cont);
  }
  function registroCompleto() {
    var sTipo = h('select', { id: 'r-tipo' }, h('option', { value: '', texto: 'Todos los tipos' }), [['cobro', 'Cobros'], ['compra', 'Compras'], ['venta', 'Ventas'], ['alquiler', 'Alquileres'], ['transferencia', 'Transferencias y traspasos'], ['factura', 'Facturas']].map(function (o) { return h('option', { value: o[0], texto: o[1], selected: filtroTipo === o[0] }); }));
    var iTexto = h('input', { id: 'r-texto', type: 'search', placeholder: 'Concepto, DNI o n.º de operación', value: filtroTexto, autocomplete: 'off' });
    var lista = h('div');
    var contador = h('p.contador', { 'aria-live': 'polite' });
    function filtrar() {
      filtroTipo = sTipo.value; filtroTexto = iTexto.value;
      var q = filtroTexto.trim().toLowerCase();
      var res = E.actividad.filter(function (m) { return (!filtroTipo || m.tipo === filtroTipo) && (!q || (m.concepto + ' ' + m.op).toLowerCase().indexOf(q) !== -1); });
      contador.textContent = res.length + (res.length === 1 ? ' movimiento' : ' movimientos');
      lista.replaceChildren(res.length || !E.actividad.length ? listaMovimientos(res, true) : estadoVacio('search', 'Nada con esos filtros', 'Prueba con otro tipo o borra la búsqueda.', null));
    }
    sTipo.addEventListener('change', filtrar);
    iTexto.addEventListener('input', filtrar);
    filtrar();
    return h('section.bloque', { 'aria-labelledby': 'reg-t' },
      h('div.bloque-cab', null, h('div', null, h('h2', { id: 'reg-t', texto: 'Registro de actividad' }), h('p', { texto: 'Todo lo que entra y sale, con fecha, hora y número de operación. Si tienes una disputa, dale al staff el número de operación.' }))),
      h('div.filtros', null, h('label', { for: 'r-tipo' }, 'Tipo', sTipo), h('label', { for: 'r-texto' }, 'Buscar', iTexto)),
      contador, lista);
  }

  /* ---------- Arranque ---------- */
  var botonVacio = document.getElementById('demo-vacio');
  botonVacio.addEventListener('click', function () {
    vacio = !vacio;
    botonVacio.setAttribute('aria-pressed', String(vacio));
    E = prepararActividad(vacio ? datosVacios() : datosCompletos());
    pintarPerfil(); pintar();
    avisar(vacio ? 'Mostrando un personaje recién creado, sin bienes.' : 'Mostrando el personaje de ejemplo completo.');
  });
  function pintarPerfil() {
    document.getElementById('perfil-ini').textContent = E.personaje.ini;
    document.getElementById('perfil-nombre').textContent = E.personaje.nombre;
    document.getElementById('perfil-dni').textContent = documento(E.personaje);
  }
  function mostrarPanel() {
    document.getElementById('acceso').hidden = true;
    document.querySelector('.shell').hidden = false;
    document.querySelector('.saltar').setAttribute('href', '#contenido');
    pintarPerfil();
    ir(location.hash.slice(1), false);
  }

  /* ---------- Inicio de sesión (panel de verdad) ---------- */
  function cerrarSesion() {
    var volver = function () { location.replace(location.pathname); };
    fetch('/auth/salir', { method: 'POST', credentials: 'same-origin' }).then(volver, volver);
  }
  function iniciarSesion() {
    var acceso = document.getElementById('acceso');
    var entrar = document.getElementById('entrar-discord');
    var nota = document.getElementById('acceso-nota');
    var notaTexto = document.getElementById('acceso-nota-texto');
    var fallo = /(^|[?&])error=login(&|$)/.test(location.search);
    if (fallo) history.replaceState(null, '', location.pathname + location.hash);
    function listo() { acceso.removeAttribute('aria-busy'); }
    function activar(href, nueva) {
      entrar.setAttribute('href', href);
      entrar.removeAttribute('aria-disabled');
      entrar.removeAttribute('role');
      if (nueva) { entrar.setAttribute('target', '_blank'); entrar.setAttribute('rel', 'noopener noreferrer'); }
    }
    function sinSesion() {
      activar('/auth/discord');
      if (fallo) { nota.classList.add('error'); notaTexto.textContent = 'No se ha podido iniciar sesión. Vuelve a intentarlo y, si sigue fallando, avisa al staff en el Discord.'; }
      else nota.hidden = true;
      listo();
    }
    function noDisponible() {
      notaTexto.textContent = 'El inicio de sesión no está disponible ahora mismo. Prueba en un rato; mientras tanto, tu personaje se consulta con los comandos del Discord.';
      listo();
    }
    function sinPersonaje() {
      document.getElementById('acceso-t').textContent = 'Aún no tienes personaje';
      document.getElementById('acceso-texto').textContent = 'Has iniciado sesión, pero todavía no tienes DNI. En el Discord, escribe /verificar para vincular tu cuenta de Roblox y después /crear-dni para crear tu personaje.';
      document.getElementById('entrar-texto').textContent = 'Ir al Discord';
      activar(INVITACION, true);
      nota.hidden = true;
      document.getElementById('acceso-demo').hidden = true;
      document.getElementById('acceso-salir').hidden = false;
      listo();
    }
    fetch('/api/personaje', { credentials: 'same-origin', headers: { Accept: 'application/json' } }).then(function (r) {
      if (r.status === 401) return sinSesion();
      if (!r.ok) return noDisponible();
      return r.json().then(function (d) {
        if (!d || !d.personaje) return sinPersonaje();
        REAL = true;
        E = d;
        ['cerrar-sesion', 'cerrar-sesion-movil'].forEach(function (id) { document.getElementById(id).hidden = false; });
        listo();
        mostrarPanel();
      });
    }).catch(noDisponible);
  }
  ['cerrar-sesion', 'cerrar-sesion-movil', 'acceso-salir'].forEach(function (id) { document.getElementById(id).addEventListener('click', cerrarSesion); });

  document.documentElement.classList.remove('sin-js');
  if (DEMO) {
    document.getElementById('acceso').removeAttribute('aria-busy');
    document.querySelector('.demo-aviso').hidden = false;
    mostrarPanel();
  } else iniciarSesion();
})();
