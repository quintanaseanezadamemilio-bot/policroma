(function () {
  'use strict';
  var D = window.DATOS;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  function h(tag, attrs, html) {
    var e = document.createElement(tag);
    if (attrs) for (var k in attrs) { if (k === 'class') e.className = attrs[k]; else if (k === 'style') e.style.cssText = attrs[k]; else e.setAttribute(k, attrs[k]); }
    if (html !== undefined) e.innerHTML = html;
    return e;
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var MAT = D.materiales;

  // ---------------------------------------------------------------- modal
  var modal = $('#modal'), cont = $('#contModal'), caja = $('#cajaModal');
  function abrirModal(html, ancha) { cont.innerHTML = html; caja.className = 'caja' + (ancha ? ' ancha' : ''); modal.classList.add('on'); }
  function cerrarModal() { modal.classList.remove('on'); cont.innerHTML = ''; }
  $('#cerrarModal').onclick = cerrarModal;
  modal.addEventListener('click', function (e) { if (e.target === modal) cerrarModal(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') cerrarModal(); });
  function irA(id) { var s = document.getElementById(id); if (s) s.scrollIntoView({ behavior: 'smooth', block: 'start' }); }

  // ---------------------------------------------------------------- portada y cifras
  // portada en movimiento: fundido entre vistas con zoom lento
  var reel = ['fachada', 'patio', 'comedor-a', 'estudio-a', 'dormitorio', 'habitacion'], reelEls = [], reelI = 0;
  reel.forEach(function (id, i) {
    var s = document.createElement('div'); s.className = 'hs' + (i === 0 ? ' on' : ''); s.style.backgroundImage = 'url(img/' + id + '.jpg)';
    s.style.setProperty('--dx', (i % 2 ? -1.6 : 1.6) + '%'); $('#hbg').appendChild(s); reelEls.push(s);
  });
  if (!window.matchMedia || !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    setInterval(function () { if (document.hidden) return; reelEls[reelI].classList.remove('on'); reelI = (reelI + 1) % reelEls.length; var n = reelEls[reelI]; n.style.animation = 'none'; void n.offsetWidth; n.style.animation = ''; n.classList.add('on'); }, 6500);
  }
  var P = D.proyecto;
  var cifras = [[P.huespedes, 'huéspedes'], [14, 'camas compartidas'], [3, 'habitaciones privadas'], [P.predio.superficie + ' m²', 'de predio (aprox.)'], [2, 'niveles y azotea'], [1, 'patio central']];
  $('#cifras').innerHTML = cifras.map(function (c) { return '<div class="cifra"><b>' + c[0] + '</b><span>' + c[1] + '</span></div>'; }).join('');
  $('#pieDir').textContent = P.direccion;

  // ---------------------------------------------------------------- uso de un material (en renders y en locales)
  function usosDe(id) {
    var r = [], l = [];
    D.renders.forEach(function (rd) { var n = rd.puntos.filter(function (p) { return p.material === id; }).length; if (n) r.push(rd); });
    D.locales.forEach(function (lc) { var d = []; if (lc.piso === id) d.push('piso'); if (lc.muro === id) d.push('muro'); if (lc.plafon === id) d.push('plafón'); if (d.length) l.push({ lc: lc, d: d.join(', ') }); });
    return { r: r, l: l };
  }
  function fichaMat(id, compacta) {
    var m = MAT[id]; if (!m) return '';
    var img = '<img src="' + m.textura + '" alt="' + esc(m.nombre) + '" onerror="this.outerHTML=\'<span class=sw style=background:' + m.color + '></span>\'">';
    var cod = m.codigo && m.codigo !== '—' ? '<span class="cod">Código ' + m.codigo + '</span>' : '';
    return '<div class="ficha"><div class="tex">' + img + '<div><h4>' + esc(m.nombre) + '</h4><small style="letter-spacing:.1em;text-transform:uppercase;color:var(--terra);font-size:12px">' + esc(m.tipo) + '</small><br>' + cod + '</div></div>' +
      '<ul>' + m.especificaciones.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul></div>';
  }
  function abrirMaterial(id) {
    var m = MAT[id], u = usosDe(id), html = fichaMat(id);
    html += '<div class="sep"></div><b style="font-size:13px;letter-spacing:.12em;text-transform:uppercase;color:var(--terra)">Dónde se ve</b><div style="margin-top:8px;display:flex;flex-wrap:wrap;gap:8px">';
    u.r.forEach(function (rd) { html += '<button class="chip" data-r="' + rd.id + '">Render · ' + esc(rd.titulo) + '</button>'; });
    u.l.forEach(function (x) { html += '<button class="chip" data-l="' + x.lc.id + '">' + esc(x.lc.nombre) + ' (' + x.d + ')</button>'; });
    if (!u.r.length && !u.l.length) html += '<span style="font-size:14px">En el conjunto del proyecto.</span>';
    html += '</div>';
    abrirModal(html);
    cont.querySelectorAll('[data-r]').forEach(function (b) { b.onclick = function () { cerrarModal(); mostrarRender(b.getAttribute('data-r')); irA('recorrido'); }; });
    cont.querySelectorAll('[data-l]').forEach(function (b) { b.onclick = function () { cerrarModal(); irALocal(b.getAttribute('data-l')); }; });
  }

  // ---------------------------------------------------------------- recorrido (renders con puntos)
  var marco = $('#marco'), img = $('#imgRender'), puntosBox = $('#puntos');
  var rel = h('div', { style: 'position:relative' }); marco.insertBefore(rel, marco.firstChild); rel.appendChild(img); rel.appendChild(puntosBox);
  puntosBox.style.cssText = 'position:absolute;left:0;top:0;right:0;bottom:0';
  var rActual = null, pActual = -1, puntosOn = true;
  function renderPorId(id) { for (var i = 0; i < D.renders.length; i++) if (D.renders[i].id === id) return D.renders[i]; return D.renders[0]; }
  // recorrido animado: pasa solo de vista en vista con zoom lento y descripción
  var cap = h('div', { class: 'cap' }, ''), prog = h('div', { class: 'prog' }, ''), tourT = null, enTour = false, auto = false, tourI = 0, tourVisto = false;
  rel.appendChild(cap); marco.appendChild(prog);
  var DIR = [[-2, -1], [2, -1], [-2, 1], [2, 1], [0, -2], [-1.5, 0]];
  function pasoTour(i) {
    tourI = i; var r = D.renders[i]; auto = true; mostrarRender(r.id); auto = false;
    var d = DIR[i % DIR.length]; img.style.setProperty('--tx', d[0] + '%'); img.style.setProperty('--ty', d[1] + '%');
    if (img.getAttribute('src') === r.archivo) { img.classList.remove('kbz'); void img.offsetWidth; img.classList.add('kbz'); }
    prog.classList.remove('run'); void prog.offsetWidth; prog.classList.add('run');
    cap.classList.remove('on'); cap.innerHTML = '<b>' + esc(r.titulo) + '</b><span>' + esc(r.descripcion) + '</span>';
    setTimeout(function () { cap.classList.add('on'); }, 500);
    tourT = setTimeout(function () { pasoTour((i + 1) % D.renders.length); }, 8000);
  }
  function iniciarTour(desde) { detenerTour(true); enTour = true; marco.classList.add('enTour'); $('#btnTour').textContent = '❚❚ Pausar recorrido'; pasoTour(desde || 0); }
  function detenerTour(silencio) {
    clearTimeout(tourT); enTour = false; marco.classList.remove('enTour'); img.classList.remove('kbz'); prog.classList.remove('run'); cap.classList.remove('on');
    var b = $('#btnTour'); if (b) b.textContent = '▶ Recorrido animado';
  }
  // transiciones entre renders: fundido, zoom, cortina, circulo y deslizamiento (rotan)
  var TRANS = ['fundido', 'zoom', 'cortina', 'circulo', 'deslizar'], trI = 0, trTok = 0;
  function cambiarImagen(src, alt) {
    var tok = ++trTok, pre = new Image();
    pre.onload = function () {
      if (tok !== trTok) return;
      limpiarTransiciones();
      var w = h('div', { class: 'capa tr-' + TRANS[trI++ % TRANS.length] }, ''), n = document.createElement('img');
      n.src = src; n.alt = alt || ''; n.id = 'imgRender'; n.style.cssText = img.style.cssText;
      if (enTour) n.classList.add('kbz');
      w.appendChild(n); rel.insertBefore(w, puntosBox);
      img.id = ''; var viejo = img; img = n;
      setTimeout(function () { if (tok !== trTok) return; var pv = viejo.parentNode; if (pv) { if (pv !== rel && pv.classList && pv.classList.contains('capa')) pv.parentNode.removeChild(pv); else pv.removeChild(viejo); } w.className = 'capa fija'; }, 1250);
    };
    pre.src = src;
  }
  function limpiarTransiciones() {   // si se cambia rapido: deja solo la imagen mas nueva
    var capas = rel.querySelectorAll('.capa'), imgs = rel.querySelectorAll('img');
    for (var i = 0; i < imgs.length; i++) if (imgs[i] !== img && imgs[i].parentNode) { var p = imgs[i].parentNode; if (p === rel) rel.removeChild(imgs[i]); else if (p.classList.contains('capa')) p.parentNode.removeChild(p); }
    var c = img.parentNode; if (c && c.classList && c.classList.contains('capa')) c.className = 'capa fija';
  }
  function mostrarRender(id, punto) {
    if (enTour && !auto) detenerTour();
    rActual = renderPorId(id); pActual = (punto === undefined) ? -1 : punto;
    if (img.getAttribute('src') !== rActual.archivo) cambiarImagen(rActual.archivo, rActual.titulo);
    img.alt = rActual.titulo; $('#tituloRender').textContent = rActual.titulo;
    puntosBox.innerHTML = '';
    rActual.puntos.forEach(function (p, i) {
      var b = h('button', { class: 'punto' + (i === pActual ? ' act' : ''), style: 'left:' + p.x + '%;top:' + p.y + '%', 'aria-label': p.titulo, 'data-t': p.titulo }, String(i + 1));
      b.onclick = function () { mostrarRender(rActual.id, i); };
      puntosBox.appendChild(b);
    });
    document.querySelectorAll('.tira').forEach(function (t) { t.classList.toggle('on', t.getAttribute('data-id') === rActual.id); });
    panelRender();
  }
  function panelRender() {
    var r = rActual, html = '<div class="kicker">' + esc(r.grupo) + '</div><h3>' + esc(r.titulo) + '</h3>';
    if (r.aforo) html += '<div class="badge"><b>' + r.aforo + '</b> ' + (r.grupo === 'Dormitorio' ? 'camas' : (r.grupo === 'Habitaciones' ? 'personas por habitación' : 'personas de aforo')) + '</div>';
    html += '<p>' + esc(r.descripcion) + '</p><div class="sep"></div>';
    if (pActual >= 0) {
      var p = r.puntos[pActual];
      html += '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px"><b style="font-size:13px;letter-spacing:.12em;text-transform:uppercase;color:var(--terra)">Punto ' + (pActual + 1) + '</b><button class="chip" id="btnTodos">Ver todos</button></div>';
      html += '<h3 style="font-size:22px">' + esc(p.titulo) + '</h3><p>' + esc(p.texto) + '</p>';
      if (p.material) { html += '<div class="sep"></div>' + fichaMat(p.material) + '<div style="margin-top:12px"><button class="chip" id="btnMat">Ver material completo</button></div>'; }
    } else {
      html += '<b style="font-size:13px;letter-spacing:.12em;text-transform:uppercase;color:var(--terra)">Elementos de esta vista</b><div class="lista-pts">' +
        r.puntos.map(function (p, i) { return '<button data-i="' + i + '"><em>' + (i + 1) + '</em>' + esc(p.titulo) + '</button>'; }).join('') + '</div>';
    }
    var pn = $('#panelRender'); pn.innerHTML = html;
    pn.querySelectorAll('[data-i]').forEach(function (b) { b.onclick = function () { mostrarRender(r.id, +b.getAttribute('data-i')); }; });
    var bt = $('#btnTodos', pn); if (bt) bt.onclick = function () { mostrarRender(r.id); };
    var bm = $('#btnMat', pn); if (bm) bm.onclick = function () { abrirMaterial(r.puntos[pActual].material); };
  }
  $('#tiras').innerHTML = '';
  D.renders.forEach(function (r) {
    var t = h('button', { class: 'tira', 'data-id': r.id }, '<img src="' + r.archivo + '" alt="" loading="lazy"><span>' + esc(r.titulo) + '</span>');
    t.onclick = function () { mostrarRender(r.id); }; $('#tiras').appendChild(t);
  });
  $('#btnTour').onclick = function () { if (enTour) detenerTour(); else iniciarTour(D.renders.indexOf(rActual)); };
  // el recorrido arranca solo al cargar la página
  setTimeout(function () { if (!tourVisto && !enTour) { tourVisto = true; iniciarTour(0); } }, 2200);
  $('#btnPuntos').onclick =function () { puntosOn = !puntosOn; puntosBox.style.display = puntosOn ? '' : 'none'; this.textContent = 'Puntos: ' + (puntosOn ? 'sí' : 'no'); this.classList.toggle('on', puntosOn); };
  $('#btnPantalla').onclick = function () { abrirModal('<div class="zoombox" style="background:#000;display:flex;align-items:center;justify-content:center"><img src="' + rActual.archivo + '" style="max-width:100%;max-height:100%"></div>', true); };

  // ---------------------------------------------------------------- plantas
  var nivel = 'pb', modo = 'zonas', localSel = null;
  var NIV = { pb: 'Planta baja', pa: 'Planta alta' };
  var MODOS = { zonas: 'Zonas', acabados: 'Acabados de piso', aforo: 'Aforo' };
  function localPorId(id) { for (var i = 0; i < D.locales.length; i++) if (D.locales[i].id === id) return D.locales[i]; return null; }
  function colorLocal(l) {
    if (modo === 'zonas') return [D.zonas[l.zona].color, .5];
    if (modo === 'acabados') { var m = MAT[l.piso]; return m ? [m.color, .6] : ['#CCCCCC', .25]; }
    return l.aforo ? ['#A0523A', Math.min(.28 + l.aforo * .04, .85)] : ['#999999', .12];
  }
  function dibujarPlantas() {
    var bar = $('#nivelBtns'); bar.innerHTML = '';
    ['pb', 'pa'].forEach(function (n) { var b = h('button', { class: 'chip' + (n === nivel ? ' on' : '') }, NIV[n]); b.onclick = function () { nivel = n; localSel = null; dibujarPlantas(); }; bar.appendChild(b); });
    bar.appendChild(h('span', { style: 'width:14px' }));
    Object.keys(MODOS).forEach(function (m) { var b = h('button', { class: 'chip' + (m === modo ? ' on' : ''), style: 'border-color:var(--terra)' }, MODOS[m]); b.onclick = function () { modo = m; dibujarPlantas(); }; bar.appendChild(b); });
    $('.lienzo').style.maxWidth = nivel === 'pb' ? '560px' : '780px';
    var base = $('#baseP'); base.innerHTML = '';
    base.appendChild(h('img', { src: D.plantas[nivel].imagen, alt: D.plantas[nivel].nombre }));
    D.locales.filter(function (l) { return l.nivel === nivel; }).forEach(function (l) {
      var c = colorLocal(l), r = l.rect;
      var d = h('button', { class: 'loc', 'data-id': l.id, title: l.nombre, style: 'position:absolute;left:' + r[0] + '%;top:' + r[1] + '%;width:' + (r[2] - r[0]) + '%;height:' + (r[3] - r[1]) + '%;background:' + c[0] + ';opacity:' + (l.id === localSel ? 1 : c[1] + .0) + ';border:' + (l.id === localSel ? '3px solid #8C2422' : '1px solid rgba(60,30,20,.35)') + ';border-radius:2px' });
      d.style.opacity = '1'; d.style.background = hexA(c[0], c[1]);
      d.onmouseenter = function () { d.style.background = hexA(c[0], Math.min(c[1] + .3, .95)); }; d.onmouseleave = function () { d.style.background = hexA(c[0], c[1]); };
      d.onclick = function () { localSel = l.id; dibujarPlantas(); };
      d.innerHTML = '<span class=n>' + esc(l.nombre) + (l.aforo ? ' · ' + l.aforo : '') + '</span>';
      if (modo === 'aforo' && l.aforo) d.innerHTML += '<span style="display:flex;align-items:center;justify-content:center;width:100%;height:100%"><b style="background:#8C2422;color:#fff;border-radius:50%;min-width:30px;height:30px;display:flex;align-items:center;justify-content:center;font-size:15px;box-shadow:0 2px 8px rgba(0,0,0,.4)">' + l.aforo + '</b></span>';
      base.appendChild(d);
    });
    panelPlanta();
  }
  function hexA(hex, a) { var n = parseInt(hex.slice(1), 16); return 'rgba(' + (n >> 16) + ',' + ((n >> 8) & 255) + ',' + (n & 255) + ',' + a + ')'; }
  function leyenda() {
    if (modo === 'zonas') return Object.keys(D.zonas).map(function (k) { return '<span><i style="background:' + D.zonas[k].color + '"></i>' + D.zonas[k].nombre + '</span>'; }).join('');
    if (modo === 'acabados') { var vistos = {}; return D.locales.filter(function (l) { return l.nivel === nivel && l.piso && !vistos[l.piso] && (vistos[l.piso] = 1); }).map(function (l) { var m = MAT[l.piso]; return '<span><i style="background:' + m.color + '"></i>' + esc(m.nombre) + '</span>'; }).join(''); }
    return '<span><i style="background:#A0523A"></i>Más personas = color más intenso</span><span><i style="background:#999;opacity:.4"></i>Sin aforo asignado</span>';
  }
  function panelPlanta() {
    var locs = D.locales.filter(function (l) { return l.nivel === nivel; });
    var totalNivel = locs.reduce(function (a, l) { return a + (l.aforo || 0); }, 0);
    var html = '<div class="kicker">' + NIV[nivel] + ' · ' + MODOS[modo] + '</div>';
    html += '<div class="leyenda">' + leyenda() + '</div>';
    html += '<div class="resumen"><div><b>' + totalNivel + '</b><span>aforo en ' + NIV[nivel].toLowerCase() + '</span></div><div><b>' + P.huespedes + '</b><span>huéspedes en el hostal</span></div></div>';
    html += '<div class="sep"></div>';
    var l = localSel ? localPorId(localSel) : null;
    if (l) {
      html += '<h3>' + esc(l.nombre) + '</h3><span class="chip on" style="margin:6px 0;background:' + D.zonas[l.zona].color + ';border-color:' + D.zonas[l.zona].color + ';color:#fff">' + D.zonas[l.zona].nombre + '</span>';
      html += '<table class="dato" style="margin-top:8px"><tr><td>Área</td><td>' + (l.area ? '≈ ' + l.area + ' m²' : '—') + '</td></tr><tr><td>Aforo</td><td>' + (l.aforo ? l.aforo + (l.id.indexOf('hab') === 0 ? ' personas' : (l.id === 'dormitorio' ? ' camas' : ' personas')) : '—') + '</td></tr></table>';
      html += '<p style="margin-top:10px">' + esc(l.texto) + '</p><div class="sep"></div><b style="font-size:13px;letter-spacing:.12em;text-transform:uppercase;color:var(--terra)">Acabados</b><div style="margin-top:8px;display:flex;flex-direction:column;gap:8px">';
      [['Piso', l.piso], ['Muros', l.muro], ['Plafón / cubierta', l.plafon]].forEach(function (x) {
        if (!x[1]) return; var m = MAT[x[1]];
        html += '<button class="lista-pts" style="margin:0" data-m="' + x[1] + '"><span style="display:flex;gap:10px;align-items:center;text-align:left;padding:8px 10px;border:1px solid var(--linea);border-radius:5px;width:100%"><img src="' + m.textura + '" style="width:38px;height:38px;border-radius:50%;object-fit:cover;border:2px solid var(--cafe)"><span><small style="display:block;font-size:11px;letter-spacing:.1em;text-transform:uppercase;color:var(--terra)">' + x[0] + (m.codigo !== '—' ? ' · ' + m.codigo : '') + '</small>' + esc(m.nombre) + '</span></span></button>';
      });
      html += '</div>';
      if (l.renders && l.renders.length) html += '<div class="sep"></div><b style="font-size:13px;letter-spacing:.12em;text-transform:uppercase;color:var(--terra)">Ver en render</b><div style="margin-top:8px;display:flex;flex-wrap:wrap;gap:8px">' + l.renders.map(function (id) { return '<button class="chip" data-r="' + id + '">' + esc(renderPorId(id).titulo) + '</button>'; }).join('') + '</div>';
    } else {
      html += '<b style="font-size:13px;letter-spacing:.12em;text-transform:uppercase;color:var(--terra)">Locales de este nivel</b><div class="lista-pts">' +
        locs.map(function (x) { return '<button data-l="' + x.id + '"><em style="background:' + D.zonas[x.zona].color + '"></em>' + esc(x.nombre) + (x.aforo ? ' · ' + x.aforo : '') + '</button>'; }).join('') + '</div>';
    }
    var pn = $('#panelPlanta'); pn.innerHTML = html;
    pn.querySelectorAll('[data-l]').forEach(function (b) { b.onclick = function () { localSel = b.getAttribute('data-l'); dibujarPlantas(); }; });
    pn.querySelectorAll('[data-m]').forEach(function (b) { b.onclick = function () { abrirMaterial(b.getAttribute('data-m')); }; });
    pn.querySelectorAll('[data-r]').forEach(function (b) { b.onclick = function () { mostrarRender(b.getAttribute('data-r')); irA('recorrido'); }; });
  }
  function irALocal(id) { var l = localPorId(id); if (!l) return; nivel = l.nivel; localSel = id; dibujarPlantas(); irA('plantas'); }

  // ---------------------------------------------------------------- materiales
  var tipos = ['Todos']; Object.keys(MAT).forEach(function (k) { if (tipos.indexOf(MAT[k].tipo) < 0) tipos.push(MAT[k].tipo); });
  var filtro = 'Todos';
  function dibujarMats() {
    var f = $('#filtrosMat'); f.innerHTML = '';
    tipos.forEach(function (t) { var b = h('button', { class: 'chip' + (t === filtro ? ' on' : '') }, t); b.onclick = function () { filtro = t; dibujarMats(); }; f.appendChild(b); });
    var g = $('#mats'); g.innerHTML = '';
    Object.keys(MAT).filter(function (k) { return filtro === 'Todos' || MAT[k].tipo === filtro; }).forEach(function (k) {
      var m = MAT[k], c = h('button', { class: 'mat' }, '<img src="' + m.textura + '" alt="" loading="lazy"><h4>' + esc(m.nombre) + '</h4><small>' + esc(m.tipo) + (m.codigo !== '—' ? ' · ' + m.codigo : '') + '</small>');
      c.onclick = function () { abrirMaterial(k); }; g.appendChild(c);
    });
  }

  // ---------------------------------------------------------------- cortes
  var cb = $('#cortesBox');
  D.cortes.forEach(function (c) {
    var d = h('div', { class: 'corte' }, '<h4>' + esc(c.titulo) + '</h4><div class="corte-fig"><img src="' + c.imagen + '" alt="' + esc(c.titulo) + '" loading="lazy" style="display:block"><div class="sol"></div></div>');
    d.onclick = function () {
      abrirModal('<div style="display:flex;justify-content:space-between;align-items:center;padding:4px 10px 10px"><b>' + esc(c.titulo) + '</b><label style="font-size:13px">Zoom <input type="range" id="zm" min="40" max="260" value="100"></label></div><div class="zoombox" id="zb"><img id="zi" src="' + c.imagen + '" style="width:100%;background:#FBF7EF"></div>', true);
      var zm = $('#zm'), zi = $('#zi'); zm.oninput = function () { zi.style.width = zm.value + '%'; };
    };
    cb.appendChild(d);
  });

  // ---------------------------------------------------------------- datos
  var pr = P.predio;
  var filas = [['Proyecto', 'Hostel Polícroma'], ['Ubicación', P.direccion], ['Frente (calle)', pr.frente.toFixed(2) + ' m'], ['Fondo', pr.fondo.toFixed(2) + ' m'], ['Lado derecho', pr.derecho.toFixed(2) + ' m'], ['Lado izquierdo', pr.izquierdo.toFixed(2) + ' m'],
    ['Superficie', '≈ ' + pr.superficie + ' m²'], ['Niveles', P.niveles], ['Capacidad', P.huespedes + ' huéspedes'], ['Habitaciones privadas', '3 dobles con baño (planta alta)'], ['Dormitorio compartido', '14 camas en 7 literas (planta baja)'],
    ['Aforo comedor', '12 personas'], ['Aforo estudio', '6 personas'], ['Cubierta', 'Teja de barro con caída hacia el patio'], ['Pérgola', 'Acero negro y nogal con policarbonato'], ['Escala de los dibujos', '1:75']];
  $('#tablaDatos').innerHTML = filas.map(function (f) { return '<tr><td>' + esc(f[0]) + '</td><td>' + esc(f[1]) + '</td></tr>'; }).join('');
  (function predioSVG() {
    var A = [0, 0], B = [pr.frente, 0], C = [pr.frente, pr.derecho];
    var dAC = Math.hypot(C[0], C[1]), a = (pr.izquierdo * pr.izquierdo - pr.fondo * pr.fondo + dAC * dAC) / (2 * dAC), hh = Math.sqrt(Math.max(pr.izquierdo * pr.izquierdo - a * a, 0));
    var ux = C[0] / dAC, uy = C[1] / dAC, nx = -uy, ny = ux, Dd = [a * ux + hh * nx, a * uy + hh * ny];
    if (Dd[0] > 0) Dd = [a * ux - hh * nx, a * uy - hh * ny];
    var pts = [A, B, C, Dd], xs = pts.map(function (p) { return p[0]; }), ys = pts.map(function (p) { return p[1]; });
    var minx = Math.min.apply(null, xs), maxx = Math.max.apply(null, xs), miny = Math.min.apply(null, ys), maxy = Math.max.apply(null, ys);
    var W = 360, H = 520, m = 70, s = Math.min((W - 2 * m) / (maxx - minx), (H - 2 * m) / (maxy - miny));
    function T(p) { return [m + (p[0] - minx) * s, H - m - (p[1] - miny) * s]; }
    var q = pts.map(T), d = 'M' + q.map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' L') + ' Z';
    function lab(p1, p2, t, dx, dy) { return '<text x="' + ((p1[0] + p2[0]) / 2 + dx) + '" y="' + ((p1[1] + p2[1]) / 2 + dy) + '" text-anchor="middle" font-size="16" font-weight="700" fill="#33241E">' + t + '</text>'; }
    $('#predioBox').innerHTML = '<div class="lienzo" style="max-width:420px"><svg viewBox="0 0 ' + W + ' ' + H + '" style="position:static;width:100%;height:auto"><path d="' + d + '" fill="rgba(214,140,120,.55)" stroke="#8C2422" stroke-width="3"/>' +
      lab(q[0], q[1], pr.frente.toFixed(2) + ' m', 0, 30) + lab(q[2], q[3], pr.fondo.toFixed(2) + ' m', 0, -16) + lab(q[1], q[2], pr.derecho.toFixed(2) + ' m', 40, 0) + lab(q[3], q[0], pr.izquierdo.toFixed(2) + ' m', -40, 0) +
      '<rect x="' + q[0][0] + '" y="' + (q[0][1] + 44) + '" width="' + (q[1][0] - q[0][0]) + '" height="12" fill="#6e6a64"/><text x="' + ((q[0][0] + q[1][0]) / 2) + '" y="' + (q[0][1] + 70) + '" text-anchor="middle" font-size="12" letter-spacing="2" fill="#33241E">CALLE</text>' +
      '<text x="' + W / 2 + '" y="' + H / 2 + '" text-anchor="middle" font-size="22" font-family="Constantia,serif" fill="#8C2422">≈ ' + pr.superficie + ' m²</text></svg></div><p style="font-size:13px;margin-top:8px;text-align:center">Croquis esquemático del predio con las medidas reales.</p>';
  })();
  $('#estrategias').innerHTML = D.estrategias.map(function (e, i) { return '<div class="est"><b>0' + (i + 1) + '</b><div><h5>' + esc(e[0]) + '</h5><p>' + esc(e[1]) + '</p></div></div>'; }).join('');


  // ---------------------------------------------------------------- diseno: flechas del visor, teclado, paleta, revelado, menu, compartir
  function vecino(d) { var i = D.renders.indexOf(rActual); mostrarRender(D.renders[(i + d + D.renders.length) % D.renders.length].id); }
  var ant = h('button', { class: 'nav-vis ant', 'aria-label': 'Anterior' }, '‹'), sig = h('button', { class: 'nav-vis sig', 'aria-label': 'Siguiente' }, '›');
  ant.onclick = function () { vecino(-1); }; sig.onclick = function () { vecino(1); }; rel.appendChild(ant); rel.appendChild(sig);
  document.addEventListener('keydown', function (e) {
    if (modal.classList.contains('on')) return;
    var r = document.getElementById('recorrido').getBoundingClientRect();
    if (r.top < window.innerHeight * .7 && r.bottom > window.innerHeight * .3) { if (e.key === 'ArrowRight') vecino(1); if (e.key === 'ArrowLeft') vecino(-1); }
  });
  var PAL = [['Café oscuro', '#33241E'], ['Terracota', '#A0523A'], ['Arena', '#AA8260'], ['Crema', '#F3E8D6'], ['Rojo Paquimé', '#8C2422']];
  function toast(t) { var e = $('#toast'); e.textContent = t; e.classList.add('on'); setTimeout(function () { e.classList.remove('on'); }, 2200); }
  $('#paleta').innerHTML = '';
  PAL.forEach(function (c) {
    var b = h('button', { style: 'background:' + c[1] + ';color:' + (c[0] === 'Crema' ? '#33241E' : '#fff'), title: 'Copiar ' + c[1] }, '<b>' + c[0] + '</b>' + c[1]);
    b.onclick = function () { if (navigator.clipboard) navigator.clipboard.writeText(c[1]); toast('Color ' + c[1] + ' copiado'); }; $('#paleta').appendChild(b);
  });
  $('#btnCompartir').onclick = function () {
    var url = location.href.split('#')[0];
    if (navigator.share) { navigator.share({ title: 'Polícroma · Hostel', text: 'Mira el hostel Polícroma', url: url }).catch(function () {}); }
    else if (navigator.clipboard) { navigator.clipboard.writeText(url).then(function () { toast('Enlace copiado'); }); } else { toast(url); }
  };
  // menu: sombra al bajar y seccion activa
  var nav = $('#nav'); window.addEventListener('scroll', function () { nav.classList.toggle('sc', window.scrollY > 40); }, { passive: true });
  var links = {}; document.querySelectorAll('.nav a').forEach(function (a) { links[a.getAttribute('href').slice(1)] = a; });
  if ('IntersectionObserver' in window) {
    var ioNav = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { for (var k in links) links[k].classList.remove('on'); if (links[e.target.id]) links[e.target.id].classList.add('on'); } }); }, { rootMargin: '-45% 0px -50% 0px' });
    document.querySelectorAll('section[id]').forEach(function (s) { ioNav.observe(s); });
    var ioRev = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('vis'); ioRev.unobserve(e.target); } }); }, { threshold: 0, rootMargin: '0px 0px -6% 0px' });
    document.querySelectorAll('.rev').forEach(function (r) { ioRev.observe(r); });
  } else { document.querySelectorAll('.rev').forEach(function (r) { r.classList.add('vis'); }); }
  // ---------------------------------------------------------------- extras de diseno y movimiento
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // barra de progreso de lectura
  var barra = h('div', { class: 'leer' }, ''); document.body.appendChild(barra);
  // cinta de materiales
  var cinta = h('div', { class: 'cinta' }, '<div class="pista">' + [1, 2].map(function () { return '<span>' + ['Estuco arena', 'Barro cocido', 'Caliza beige', 'Nogal', 'Acero negro', 'Teja de barro', 'Ladrillo en espiga', 'Grava de río', 'Celosía de rombos'].map(function (t) { return esc(t); }).join('<i></i>') + '<i></i></span>'; }).join('') + '</div>');
  var heroEl = document.getElementById('inicio'); heroEl.parentNode.insertBefore(cinta, heroEl.nextSibling);
  // parallax suave y numeros de seccion
  var nums = [].slice.call(document.querySelectorAll('.num')), hbgEl = $('#hbg'), ticking = false;
  function alScroll() {
    var y = window.scrollY, hgt = document.documentElement.scrollHeight - window.innerHeight;
    barra.style.width = (hgt > 0 ? (y / hgt * 100) : 0) + '%';
    if (!reduce) {
      if (y < window.innerHeight) hbgEl.style.transform = 'translateY(' + (y * .25) + 'px)';
      nums.forEach(function (n) { var r = n.parentNode.getBoundingClientRect(); n.style.transform = 'translateY(' + (-r.top * .12) + 'px)'; });
    }
    ticking = false;
  }
  window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(alScroll); } }, { passive: true }); alScroll();
  // cifras que cuentan
  function contar(el) {
    var tx = el.textContent, m = tx.match(/^(\d+)(.*)$/); if (!m || reduce) return;
    var fin = +m[1], suf = m[2], t0 = null;
    (function paso(t) { if (t0 === null) t0 = t; var k = Math.min(1, (t - t0) / 1300), e = 1 - Math.pow(1 - k, 3); el.textContent = Math.round(fin * e) + suf; if (k < 1) requestAnimationFrame(paso); })(performance.now());
  }
  if ('IntersectionObserver' in window) {
    var ioC = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.querySelectorAll('.cifra b').forEach(contar); ioC.unobserve(e.target); } }); }, { threshold: .4 });
    ioC.observe($('#cifras'));
    // aparicion escalonada de tarjetas
    var ioE = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { var hijos = e.target.children; for (var i = 0; i < hijos.length; i++) hijos[i].style.setProperty('--d', ((i % 6) * 80) + 'ms'); e.target.classList.add('esc'); ioE.unobserve(e.target); } }); }, { threshold: 0, rootMargin: '0px 0px -8% 0px' });
    ['mats', 'tiras', 'estrategias', 'cifras', 'cortesBox'].forEach(function (id) { var el = document.getElementById(id); if (el) { el.classList.add('escalon'); ioE.observe(el); } });
  }
  // inclinacion 3D en las tarjetas de materiales
  if (!reduce && window.matchMedia && window.matchMedia('(hover:hover)').matches) {
    document.addEventListener('mousemove', function (e) {
      var c = e.target.closest ? e.target.closest('.mat') : null;
      document.querySelectorAll('.mat.tilt').forEach(function (m) { if (m !== c) { m.classList.remove('tilt'); m.style.transform = ''; } });
      if (!c) return; var r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      c.classList.add('tilt'); c.style.transform = 'perspective(700px) rotateX(' + (-y * 7) + 'deg) rotateY(' + (x * 9) + 'deg) translateY(-5px)';
    }, { passive: true });
  }
  // telon de entrada
  var tel = h('div', { class: 'telon' }, '<div><div class="greca rojo"></div><b>Polícroma</b><span>Hostel inspirado en Paquimé</span></div>'); document.body.appendChild(tel);
  setTimeout(function () { tel.classList.add('fuera'); }, reduce ? 100 : 1500); setTimeout(function () { if (tel.parentNode) tel.parentNode.removeChild(tel); }, reduce ? 600 : 2600);

  // ---------------------------------------------------------------- arranque
  mostrarRender(D.renders[0].id); dibujarPlantas(); dibujarMats();
  // enlaces directos: index.html#plantas salta sin animacion
  if (location.hash) { var t0 = document.getElementById(location.hash.slice(1)); if (t0) { document.documentElement.style.scrollBehavior = 'auto'; t0.scrollIntoView(); setTimeout(function () { document.documentElement.style.scrollBehavior = ''; }, 50); } }
})();
