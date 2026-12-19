/* Карта знаний: граф тем в духе Obsidian. Примерные данные для демонстрации. */
(function () {
  var W = 1000, H = 640;
  var GROUPS = { hum: { name: 'Гуманитарные', c: '#E9F056' }, nat: { name: 'Естественные', c: '#FF5C34' }, exact: { name: 'Точные', c: '#D7EFFF' } };
  // статус: done — изучено, prog — в процессе, open — откроется следом, soon — скоро
  var N = [
    // предметы
    { id: 'hist', t: 'История', g: 'hum', s: 1, st: 'prog', d: 'Курс начинается с темы «Восстание декабристов».' },
    { id: 'lit', t: 'Литература', g: 'hum', s: 1, st: 'soon', d: 'Книги, которые все цитируют, и отсылки к ним.' },
    { id: 'rus', t: 'Русский язык', g: 'hum', s: 1, st: 'soon', d: 'Скоро.' },
    { id: 'eng', t: 'Английский', g: 'hum', s: 1, st: 'soon', d: 'Скоро.' },
    { id: 'geo', t: 'География', g: 'hum', s: 1, st: 'soon', d: 'Скоро.' },
    { id: 'art', t: 'Изо и искусство', g: 'hum', s: 1, st: 'soon', d: 'Как читать картины. Скоро.' },
    { id: 'phys', t: 'Физика', g: 'nat', s: 1, st: 'prog', d: 'Физика без формул на доске: законы природы на примерах из обычного дня.' },
    { id: 'bio', t: 'Биология', g: 'nat', s: 1, st: 'soon', d: 'Скоро.' },
    { id: 'chem', t: 'Химия', g: 'nat', s: 1, st: 'soon', d: 'Скоро.' },
    { id: 'math', t: 'Математика', g: 'exact', s: 1, st: 'soon', d: 'Скоро.' },
    { id: 'inf', t: 'Информатика', g: 'exact', s: 1, st: 'soon', d: 'Скоро.' },
    // темы
    { id: 'a1', t: 'Эпоха Александра I', g: 'hum', st: 'done', p: 'hist', d: 'Реформы, победа над Наполеоном и разочарования, которые подготовили почву для тайных обществ.' },
    { id: 'dec', t: 'Восстание декабристов', g: 'hum', st: 'prog', p: 'hist', d: 'Причины, тайные общества и Сенатская площадь 14 декабря 1825 года.', url: 'trial-history.html' },
    { id: 'w12', t: 'Война 1812 года', g: 'hum', st: 'open', p: 'hist', d: 'Отечественная война и Заграничный поход русской армии.' },
    { id: 'a2', t: 'Реформы Александра II', g: 'hum', st: 'open', p: 'hist', d: 'Отмена крепостного права 1861 года и великие реформы.' },
    { id: 'gore', t: '«Горе от ума»', g: 'hum', st: 'open', p: 'lit', d: 'Комедия Грибоедова о московском обществе той же эпохи.' },
    { id: 'push', t: 'Пушкин и декабристы', g: 'hum', st: 'open', p: 'lit', d: 'Дружба поэта с участниками тайных обществ.' },
    { id: 'otd', t: '«Отцы и дети»', g: 'hum', st: 'open', p: 'lit', d: 'Роман Тургенева 1862 года о споре поколений.' },
    { id: 'pic', t: 'Картины о восстании', g: 'hum', st: 'open', p: 'art', d: 'Как художники показали 14 декабря и что стоит за сюжетом.' },
    { id: 'clim', t: 'Климат', g: 'hum', st: 'open', p: 'geo', d: 'Почему зима в России бывает решающим фактором.' },
    { id: 'newt', t: 'Законы Ньютона', g: 'nat', st: 'done', p: 'phys', d: 'Инерция, масса и ускорение, действие и противодействие.', url: 'trial-physics.html' },
    { id: 'grav', t: 'Гравитация', g: 'nat', st: 'open', p: 'phys', d: 'Почему яблоко падает, а Луна нет.' },
    { id: 'en', t: 'Энергия', g: 'nat', st: 'open', p: 'phys', d: 'Из чего складывается энергия и как она переходит из вида в вид.' },
    { id: 'cell', t: 'Клетка', g: 'nat', st: 'open', p: 'bio', d: 'Из чего построены все живые организмы.' },
    { id: 'evo', t: 'Эволюция', g: 'nat', st: 'open', p: 'bio', d: 'Как виды меняются под влиянием среды.' },
    { id: 'atom', t: 'Строение атома', g: 'nat', st: 'open', p: 'chem', d: 'Из чего состоят вещества.' },
    { id: 'func', t: 'Функции и графики', g: 'exact', st: 'open', p: 'math', d: 'Как описать зависимость одной величины от другой.' },
    { id: 'prob', t: 'Вероятность', g: 'exact', st: 'open', p: 'math', d: 'Как считать шансы и не путаться в случайности.' }
  ];
  var CROSS = [['dec', 'a1'], ['dec', 'w12'], ['dec', 'gore'], ['dec', 'push'], ['dec', 'pic'], ['a2', 'otd'], ['newt', 'grav'], ['grav', 'en'],
    ['newt', 'func'], ['cell', 'evo'], ['evo', 'clim'], ['clim', 'w12'], ['atom', 'en'], ['prob', 'evo']];
  var ST = { done: 'Изучено', prog: 'В процессе', open: 'Откроется следом', soon: 'Скоро' };

  var byId = {}; N.forEach(function (n) { byId[n.id] = n; });
  var L = [];
  N.forEach(function (n) { if (n.p) L.push({ a: n.id, b: n.p, k: 'p' }); });
  CROSS.forEach(function (c) { L.push({ a: c[0], b: c[1], k: 'x' }); });
  var nb = {}; N.forEach(function (n) { nb[n.id] = []; });
  L.forEach(function (l) { nb[l.a].push(l.b); nb[l.b].push(l.a); });

  // стартовое положение: предметы по кругу, темы рядом
  var subs = N.filter(function (n) { return n.s; });
  subs.forEach(function (n, i) {
    var a = (i / subs.length) * Math.PI * 2 - Math.PI / 2;
    n.x = W / 2 + Math.cos(a) * 400; n.y = H / 2 + Math.sin(a) * 260; n.vx = n.vy = 0; n.r = 22;
  });
  N.forEach(function (n) {
    if (n.s) return;
    var p = byId[n.p], a = Math.random() * 6.28;
    n.x = p.x + Math.cos(a) * 60; n.y = p.y + Math.sin(a) * 60; n.vx = n.vy = 0; n.r = 13;
  });

  var alpha = 1, drag = null;
  function tick() {
    var i, j, a, b, dx, dy, d2, d, f;
    for (i = 0; i < N.length; i++) for (j = i + 1; j < N.length; j++) {
      a = N[i]; b = N[j]; dx = b.x - a.x; dy = b.y - a.y; d2 = dx * dx + dy * dy + 0.01; d = Math.sqrt(d2);
      if (d > 480) continue;
      f = 11000 / d2 * alpha; dx /= d; dy /= d;
      a.vx -= dx * f; a.vy -= dy * f; b.vx += dx * f; b.vy += dy * f;
    }
    L.forEach(function (l) {
      a = byId[l.a]; b = byId[l.b]; dx = b.x - a.x; dy = b.y - a.y; d = Math.sqrt(dx * dx + dy * dy) + 0.01;
      var len = l.k === 'p' ? 105 : 230; f = (d - len) * 0.04 * alpha; dx /= d; dy /= d;
      a.vx += dx * f; a.vy += dy * f; b.vx -= dx * f; b.vy -= dy * f;
    });
    N.forEach(function (n) {
      n.vx += (W / 2 - n.x) * 0.0012 * alpha; n.vy += (H / 2 - n.y) * 0.002 * alpha;
      if (n === drag) { n.vx = n.vy = 0; return; }
      n.vx *= 0.8; n.vy *= 0.8; n.x += n.vx; n.y += n.vy;
      n.x = Math.max(70, Math.min(W - 70, n.x)); n.y = Math.max(40, Math.min(H - 40, n.y));
    });
  }
  for (var k = 0; k < 400; k++) { tick(); alpha = Math.max(0.05, alpha * 0.99); }

  // отрисовка
  var NS = 'http://www.w3.org/2000/svg', svg = document.getElementById('map');
  svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
  function el(t, a, p) { var e = document.createElementNS(NS, t); for (var k in a) e.setAttribute(k, a[k]); (p || svg).appendChild(e); return e; }
  var gl = el('g', {}), gn = el('g', {});
  var lines = L.map(function (l) { return { l: l, e: el('line', { stroke: '#7A5A6A', 'stroke-width': l.k === 'p' ? 1.6 : 1.1, 'stroke-opacity': l.k === 'p' ? .75 : .55, 'stroke-dasharray': l.k === 'x' ? '5 5' : '' }, gl) }; });
  var hidden = {}, sel = null, hov = null;

  function fillFor(n) {
    var c = GROUPS[n.g].c;
    if (n.st === 'done') return { fill: c, stroke: c, op: 1, sw: 2 };
    if (n.st === 'prog') return { fill: c, stroke: c, op: .55, sw: 3 };
    if (n.st === 'open') return { fill: '#2B1822', stroke: c, op: 1, sw: 2 };
    return { fill: '#2B1822', stroke: '#8E7883', op: .7, sw: 1.5, dash: '4 4' };
  }
  var nodes = N.map(function (n) {
    var g = el('g', { 'class': 'node', tabindex: 0, role: 'button', 'aria-label': n.t + ': ' + ST[n.st] }, gn), s = fillFor(n);
    var c = el('circle', { r: n.r, fill: s.fill, 'fill-opacity': s.op, stroke: s.stroke, 'stroke-width': s.sw, 'stroke-dasharray': s.dash || '' }, g);
    var t = el('text', { 'text-anchor': 'middle', 'font-size': n.s ? 15 : 13, 'font-weight': n.s ? 700 : 500, dy: n.r + 17 }, g);
    t.textContent = n.t;
    if (n.st === 'done') { var ck = el('text', { 'text-anchor': 'middle', 'font-size': 14, 'font-weight': 700, dy: 5, style: 'fill:#351E28' }, g); ck.textContent = '✓'; }
    g.addEventListener('pointerdown', function (e) { drag = n; g.setPointerCapture(e.pointerId); select(n.id); alpha = 0.3; loop(); });
    g.addEventListener('pointerenter', function () { hov = n.id; paint(); });
    g.addEventListener('pointerleave', function () { hov = null; paint(); });
    g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); select(n.id); } });
    return { n: n, g: g, c: c };
  });
  svg.addEventListener('pointermove', function (e) {
    if (!drag) return;
    var p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY;
    var q = p.matrixTransform(svg.getScreenCTM().inverse()); drag.x = q.x; drag.y = q.y; alpha = 0.3;
  });
  function release() { drag = null; }
  svg.addEventListener('pointerup', release); svg.addEventListener('pointercancel', release);

  function paint() {
    var focus = hov || sel, set = {};
    if (focus) { set[focus] = 1; nb[focus].forEach(function (i) { set[i] = 1; }); }
    nodes.forEach(function (o) {
      var n = o.n, vis = !hidden[n.g], dimmed = focus && !set[n.id];
      o.g.style.display = vis ? '' : 'none';
      o.g.style.opacity = dimmed ? .22 : 1;
      o.c.setAttribute('stroke-width', n.id === sel ? 4 : fillFor(n).sw);
      o.g.setAttribute('transform', 'translate(' + n.x.toFixed(1) + ',' + n.y.toFixed(1) + ')');
    });
    lines.forEach(function (o) {
      var a = byId[o.l.a], b = byId[o.l.b], vis = !hidden[a.g] && !hidden[b.g];
      o.e.style.display = vis ? '' : 'none';
      o.e.setAttribute('x1', a.x); o.e.setAttribute('y1', a.y); o.e.setAttribute('x2', b.x); o.e.setAttribute('y2', b.y);
      var on = focus && (o.l.a === focus || o.l.b === focus);
      o.e.style.opacity = focus ? (on ? 1 : .12) : 1;
      o.e.setAttribute('stroke', on ? '#F4F2ED' : '#7A5A6A');
    });
  }
  var running = false;
  function loop() {
    if (running) return; running = true;
    (function f() {
      tick(); alpha = Math.max(0, alpha * 0.97); paint();
      if (alpha > 0.01 || drag) requestAnimationFrame(f); else running = false;
    })();
  }
  paint();

  // панель
  var panel = document.getElementById('panel');
  function select(id) {
    sel = id; var n = byId[id], h = '';
    var grp = GROUPS[n.g].name + (n.s ? ' · предмет' : ' · тема: ' + byId[n.p].t);
    h += '<span class="st" style="background:' + GROUPS[n.g].c + '">' + ST[n.st] + '</span><h3>' + n.t + '</h3><p>' + n.d + '</p>';
    h += '<p style="font-size:14px;color:#6A5560">' + grp + '</p>';
    var rel = nb[id].map(function (i) { return byId[i]; });
    if (rel.length) {
      h += '<b style="font-size:15px">Связано с</b><ul>';
      rel.forEach(function (r) { h += '<li><button type="button" data-id="' + r.id + '">' + r.t + '</button></li>'; });
      h += '</ul>';
    }
    if (n.url) h += '<a class="btn btn-dark" href="' + n.url + '" style="text-align:center">' + (n.st === 'done' ? 'Пересмотреть пробный урок' : 'Открыть пробный урок') + ' →</a>';
    else if (n.st === 'open') h += '<p style="font-size:14px;color:#6A5560">Откроется после прохождения связанных тем.</p>';
    panel.innerHTML = h;
    panel.querySelectorAll('button[data-id]').forEach(function (b) { b.addEventListener('click', function () { select(b.dataset.id); }); });
    paint();
  }
  select('dec');

  // фильтры
  document.querySelectorAll('.mchip').forEach(function (b) {
    b.addEventListener('click', function () { var g = b.dataset.g; hidden[g] = !hidden[g]; b.classList.toggle('off', !!hidden[g]); paint(); });
  });
  loop();
})();
