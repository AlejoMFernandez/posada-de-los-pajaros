// Posada de los Pájaros · demo liviana
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const html = document.documentElement;
const celu = () => matchMedia('(max-width: 767px)').matches;
html.classList.add('con-js');

/* ---------- Datos (editables desde el panel en la versión completa) ---------- */
const WA = '59895904646';
const PROMOS = [
  { id: 'finde', nombre: 'Fin de semana', corto: 'el finde', total: 189, noches: 2, soloViernes: true,
    banner: 'Fin de semana · USD 189', sub: 'Habitación doble · desayuno incluido', frase: 'Fin de semana con desayuno: USD 189.', cta: 'Quiero el finde' },
  { id: '5n', nombre: '5 noches', corto: '5 noches', total: 750, noches: 5,
    banner: '5 noches · USD 750', sub: 'USD 150 la noche · desayuno incluido', frase: '5 noches frente al mar: USD 750.', cta: 'Quiero 5 noches' },
  { id: '10n', nombre: '10 noches', corto: '10 noches', total: 1200, noches: 10,
    banner: '10 noches · USD 1.200', sub: 'USD 120 la noche · desayuno incluido', frase: '10 noches de verano: USD 1.200.', cta: 'Quiero 10 noches' },
];
const HABS = [
  { id: 'vmc', nombre: 'Vista al mar con balcón', desc: 'Balcón privado al mar y a la Isla de Lobos.',
    fotos: ['vmc-vmc-2', 'vmc-vmc-4', 'vmc-vmc-5', 'vmc-vmc-3', 'vmc-vmc-6', 'vmc-vmc-8', 'vmc-vmc-9', 'vmc-bano-1'] },
  { id: 'vms', nombre: 'Vista al mar sin balcón', desc: 'Ventanal con banco frente al océano.',
    fotos: ['vms-vms-6', 'vms-vms-2', 'vms-vms-1', 'vms-vms-3', 'vms-vms-4', 'vms-vms-7', 'vms-bano-5'] },
  { id: 'js', nombre: 'Junior Suite Jardín', desc: 'Terraza propia con mesa y sillas, al jardín.',
    fotos: ['js-js-1', 'js-js-2', 'js-js-3', 'js-js-5', 'js-js-4'] },
  { id: 'vj', nombre: 'Vista al jardín', desc: 'Ventanal al jardín Feng Shui.',
    fotos: ['vj-vj-3', 'vj-vj-6', 'vj-vj-4', 'vj-vj-11', 'vj-vj-8', 'vj-vj-5', 'vj-vj-2', 'vj-bano-6'] },
];
const LUGARES = {
  terraza: { t: 'Tu terraza', d: 'en tu habitación', x: 'Las 16 habitaciones tienen terraza o balcón.', f: 'terraza' },
  pileta: { t: 'La pileta', d: 'en la posada', x: 'Con vista al mar, junto al jardín Feng Shui.', f: 'pileta' },
  desayuno: { t: 'El desayuno', d: 'en la posada', x: 'Buffet casero, todo incluido en las promos.', f: 'desayuno' },
  montoya: { t: 'Playa Montoya', d: 'enfrente', x: 'Cruzás y estás en la arena.', f: 'montoya' },
  puente: { t: 'El puente de La Barra', d: 'a unos 2 km', x: 'El puente ondulado sobre el arroyo Maldonado.', f: 'puente' },
  lobos: { t: 'Isla de Lobos', d: 'a unos 13 km', x: 'Se ve desde las habitaciones con vista al mar.', f: 'lobos' },
};
const usd = n => 'USD ' + n.toLocaleString('es-AR', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });

/* ---------- Pájaros: alas animables (inline en vez de <use>) ---------- */
const alas = $('#ave-alas');
$$('svg.ave').forEach(s => { s.innerHTML = alas.innerHTML; });
$$('svg:not(.ave) > use[href="#ave"]').forEach(u => { u.parentNode.innerHTML = alas.innerHTML; });

/* ---------- Estado compartido ---------- */
const est = { promo: 0, heroP: 0, hab: 'vmc', llega: null };
const oyentes = [];
const setPromo = (i, origen) => { est.heroP = i; if (origen !== 'auto') est.promo = i; oyentes.forEach(f => f(origen)); };

/* ---------- INTRO ---------- */
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
function arrancar() {
  if (!html.classList.contains('con-intro')) return iniciarHero();
  requestAnimationFrame(() => html.classList.add('intro-va'));
  const dur = celu() ? 1800 : 2500;
  setTimeout(() => { html.classList.remove('con-intro'); iniciarHero(); }, dur);
  // fin de la intro: se sacan sus reglas para que no demoren otras transiciones (la banda del logo)
  setTimeout(() => html.classList.remove('intro-va'), dur + 1400);
}
const fotoHero = $('.ha__foto.activa img');
Promise.race([
  Promise.all([document.fonts.ready, fotoHero.decode ? fotoHero.decode().catch(() => {}) : 0]),
  new Promise(r => setTimeout(r, 1400)),
]).then(arrancar);

/* ---------- HERO A ---------- */
let rotHero;
function iniciarHero() { heroA(); }
function heroA() {
  const txt = $('.banderola__txt');
  const avi = $('.avioneta');
  let primera = true;
  const pintar = () => {
    const p = PROMOS[est.heroP];
    const poner = () => { txt.innerHTML = `<b><span>${p.nombre}</span><i> · </i><em>${usd(p.total)}</em></b><small>${p.sub}</small>`; };
    if (reduce) { primera = false; poner(); }
    else {
      // el pájaro sale por la derecha y vuelve a entrar con la banderola nueva
      primera = false;
      avi.classList.remove('cruza'); void avi.offsetWidth; avi.classList.add('cruza');
      setTimeout(poner, 690);
    }
    $$('.ha__foto').forEach(f => f.classList.toggle('activa', +f.dataset.i === est.heroP));
    $$('.ha .promo-tab').forEach(b => { const on = +b.dataset.p === est.heroP; b.classList.toggle('activa', on); b.setAttribute('aria-selected', on); });
    
  };
  oyentes.push(o => { if (o !== 'cuenta') pintar(); });
  pintar();
  const ciclo = () => { clearInterval(rotHero); if (reduce) return; rotHero = setInterval(() => setPromo((est.heroP + 1) % 3, 'auto'), 5200); };
  $$('.ha .promo-tab').forEach(b => b.addEventListener('click', () => { setPromo(+b.dataset.p); ciclo(); }));
  ciclo();
  // la foto se carga perezosa: precargar las otras
  $$('.ha__foto img').forEach(i => { i.loading = 'eager'; });
}

// arrastrar con el mouse una fila deslizable
function arrastreMouse(el) {
  let x0, s0, mov = false;
  el.addEventListener('pointerdown', e => {
    if (e.pointerType !== 'mouse') return;
    x0 = e.clientX; s0 = el.scrollLeft; mov = false;
    el.style.scrollSnapType = 'none';
    const m = ev => { const dx = ev.clientX - x0; if (Math.abs(dx) > 4) mov = true; el.scrollLeft = s0 - dx; };
    const u = () => { el.style.scrollSnapType = ''; removeEventListener('pointermove', m); removeEventListener('pointerup', u); };
    addEventListener('pointermove', m); addEventListener('pointerup', u);
  });
  el.addEventListener('click', e => { if (mov) { e.stopPropagation(); e.preventDefault(); mov = false; } }, true);
}

/* ---------- Ir a la cuenta ---------- */
$$('[data-ir-cuenta]').forEach(a => a.addEventListener('click', e => {
  e.preventDefault();
  if (est.promo !== est.heroP) setPromo(est.heroP, 'cta');
  $('#cuenta').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
}));

/* ---------- Entradas VUELO ---------- */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('visto'); io.unobserve(e.target); }
}), { threshold: 0.18 });
$$('.vu').forEach((el, i) => { el.style.setProperty('--d', i % 3); io.observe(el); });
let yAnt = 0;
addEventListener('scroll', () => {
  const y = scrollY, b = document.body;
  b.classList.toggle('bajo', y > innerHeight * 0.7);
  if (Math.abs(y - yAnt) > 6) { b.classList.toggle('oculta', y > yAnt && y > innerHeight * 0.7); yAnt = y; }
}, { passive: true });

/* ---------- WOW · VISTA DE PÁJARO ---------- */
(function vista() {
  const mapa = $('#mapa'), ave = $('#mapaAve'), carta = $('#cartaLugar'), svg = $('.mapa__svg'), estela = $('#estela');
  const pines = $$('.pin', mapa);
  // los pines se ubican en coordenadas del dibujo (sirve para el recorte del celu)
  const VB_D = [0, 0, 1000, 640], VB_M = [96, 84, 680, 556];
  let vb = VB_D;
  const ubicarPines = () => {
    vb = celu() ? VB_M : VB_D;
    svg.setAttribute('viewBox', vb.join(' '));
    const r = svg.getBoundingClientRect(), m = mapa.getBoundingClientRect();
    pines.forEach(p => {
      const x = (r.left - m.left) + (+p.dataset.sx - vb[0]) * r.width / vb[2];
      const y = (r.top - m.top) + (+p.dataset.sy - vb[1]) * r.height / vb[3];
      p.style.left = x + 'px'; p.style.top = y + 'px';
    });
  };
  ubicarPines();
  let pos = null, volando = false, actual = null;
  const centro = pin => {
    const r = pin.getBoundingClientRect(), m = mapa.getBoundingClientRect();
    return { x: r.left - m.left + r.width / 2, y: r.top - m.top + r.height / 2 };
  };
  const aSvg = p => { const r = svg.getBoundingClientRect(), m = mapa.getBoundingClientRect(); return { x: vb[0] + (p.x - (r.left - m.left)) * vb[2] / r.width, y: vb[1] + (p.y - (r.top - m.top)) * vb[3] / r.height }; };
  let flip = 1;
  const ponerAve = (p, ang = 0) => {
    const w = parseFloat(getComputedStyle(ave).width) || 70;
    ave.style.transform = `translate(${p.x - w * 0.5}px, ${p.y - w * 0.78}px) rotate(${ang}deg) scaleX(${flip})`;
  };
  const mostrar = id => {
    const l = LUGARES[id];
    carta.classList.add('cambia');
    const img = $('#clFoto');
    img.classList.add('carga'); img.removeAttribute('src');
    const nuevo = new Image(); nuevo.src = `img/lugar/${l.f}.webp`;
    (nuevo.decode ? nuevo.decode() : Promise.resolve()).catch(() => {}).then(() => { img.src = nuevo.src; img.alt = l.t; img.classList.remove('carga'); });
    $('#clTit').textContent = l.t; $('#clDist').textContent = l.d; $('#clDesc').textContent = l.x;
    $('#clInv').textContent = 'Tocá otro punto del mapa';
    setTimeout(() => carta.classList.remove('cambia'), 260);
  };
  const volar = pin => {
    if (volando || pin === actual) { if (pin === actual) mostrar(pin.dataset.l); return; }
    const a = pos || centro(pines[0]), b = centro(pin);
    pines.forEach(p => p.classList.toggle('activo', p === pin));
    actual = pin;
    const dist = Math.hypot(b.x - a.x, b.y - a.y);
    const c = { x: (a.x + b.x) / 2, y: Math.min(a.y, b.y) - Math.max(50, dist * 0.45) };
    const dur = reduce ? 1 : Math.min(1400, 520 + dist * 1.3);
    const sa = aSvg(a), sb = aSvg(b), sc = aSvg(c);
    estela.setAttribute('d', `M${sa.x} ${sa.y} Q${sc.x} ${sc.y} ${sb.x} ${sb.y}`);
    volando = true; ave.classList.add('vuela');
    const t0 = performance.now();
    const paso = now => {
      const t = Math.min(1, (now - t0) / dur), e = t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      const x = (1 - e) ** 2 * a.x + 2 * (1 - e) * e * c.x + e * e * b.x;
      const y = (1 - e) ** 2 * a.y + 2 * (1 - e) * e * c.y + e * e * b.y;
      const dx = 2 * (1 - e) * (c.x - a.x) + 2 * e * (b.x - c.x), dy = 2 * (1 - e) * (c.y - a.y) + 2 * e * (b.y - c.y);
      const ang = Math.max(-24, Math.min(24, Math.atan2(dy, Math.abs(dx) + 1e-3) * 57.3 * 0.5));
      flip = dx < 0 ? -1 : 1;
      ponerAve({ x, y }, dx < 0 ? -ang : ang);
      if (t < 1) requestAnimationFrame(paso);
      else { volando = false; ave.classList.remove('vuela'); pos = b; ponerAve(b, 0); mostrar(pin.dataset.l); }
    };
    requestAnimationFrame(paso);
  };
  pines.forEach(p => p.addEventListener('click', () => volar(p)));
  const reubicar = () => { ubicarPines(); if (actual) { pos = centro(actual); ponerAve(pos); } else { pos = centro(pines[0]); ponerAve(pos); } };
  addEventListener('resize', reubicar);
  requestAnimationFrame(reubicar);
  // invitación: al entrar en pantalla vuela solo a la pileta
  const precarga = new IntersectionObserver(es => { if (es[0].isIntersecting) { precarga.disconnect(); Object.values(LUGARES).forEach(l => { const i = new Image(); i.src = `img/lugar/${l.f}.webp`; }); } }, { rootMargin: '600px' });
  precarga.observe(mapa);
  const ioM = new IntersectionObserver(es => { if (es[0].isIntersecting) { ioM.disconnect(); setTimeout(() => { reubicar(); actual = null; volar($('.pin[data-l="pileta"]')); }, 700); } }, { threshold: 0.5 });
  ioM.observe(mapa);
})();

/* ---------- LA CUENTA ---------- */
(function cuenta() {
  // habitaciones
  const cont = $('#habs');
  cont.innerHTML = HABS.map(h => `
    <article class="hab${h.id === est.hab ? ' elegida' : ''}" data-h="${h.id}">
      <div class="hab__fotos" data-i="0">
        <div class="hab__pista">${h.fotos.map((f, i) => `<img src="img/hab/${f}.webp" alt="${h.nombre}, foto ${i + 1}" width="605" height="465" loading="lazy" decoding="async">`).join('')}</div>
        <span class="hab__cont">1 / ${h.fotos.length}</span>
        <button class="hab__fl hab__fl--p" aria-label="Foto anterior">‹</button>
        <button class="hab__fl hab__fl--n" aria-label="Foto siguiente">›</button>
        <div class="hab__puntos">${h.fotos.map((_, i) => `<i${i ? '' : ' class="on"'}></i>`).join('')}</div>
      </div>
      <div class="hab__info">
        <h3>${h.nombre}</h3>
        <p>${h.desc}</p>
        <div class="hab__acc"><button class="hab__btn hab__btn--elegir">${h.id === est.hab ? 'Elegida' : 'Elegir'}</button><button class="hab__btn hab__btn--ver">Ver las ${h.fotos.length} fotos</button></div>
      </div>
    </article>`).join('');

  $$('.hab', cont).forEach(card => {
    const h = HABS.find(x => x.id === card.dataset.h);
    const box = $('.hab__fotos', card), pista = $('.hab__pista', box), n = h.fotos.length;
    let i = 0;
    const ir = k => { i = (k + n) % n; pista.style.transform = `translateX(${-i * 100}%)`; $('.hab__cont', box).textContent = `${i + 1} / ${n}`; $$('.hab__puntos i', box).forEach((d, j) => d.classList.toggle('on', j === i)); };
    $('.hab__fl--p', box).addEventListener('click', e => { e.stopPropagation(); ir(i - 1); });
    $('.hab__fl--n', box).addEventListener('click', e => { e.stopPropagation(); ir(i + 1); });
    // arrastre con dedo y mouse desde cualquier lugar de la foto
    let x0 = null, y0 = 0, dx = 0, w = 1, horiz = null;
    box.addEventListener('pointerdown', e => { if (e.target.closest('.hab__fl')) return; x0 = e.clientX; y0 = e.clientY; dx = 0; horiz = null; w = box.clientWidth; box.setPointerCapture(e.pointerId); });
    box.addEventListener('pointermove', e => {
      if (x0 === null) return;
      const mx = e.clientX - x0, my = e.clientY - y0;
      if (horiz === null && (Math.abs(mx) > 6 || Math.abs(my) > 6)) horiz = Math.abs(mx) > Math.abs(my);
      if (!horiz) return;
      dx = mx; box.classList.add('arrastra');
      pista.style.transform = `translateX(calc(${-i * 100}% + ${dx}px))`;
    });
    const fin = () => {
      if (x0 === null) return;
      box.classList.remove('arrastra');
      if (horiz && Math.abs(dx) > w * 0.18) ir(i + (dx < 0 ? 1 : -1)); else if (horiz) ir(i); else if (horiz === null) abrirVisor(h, i);
      x0 = null;
    };
    box.addEventListener('pointerup', fin); box.addEventListener('pointercancel', () => { x0 = null; box.classList.remove('arrastra'); ir(i); });
    $('.hab__btn--ver', card).addEventListener('click', () => abrirVisor(h, i));
    $('.hab__btn--elegir', card).addEventListener('click', () => { est.hab = h.id; pintarHabs(); render(); });
  });
  const pintarHabs = () => $$('.hab', cont).forEach(c => { const on = c.dataset.h === est.hab; c.classList.toggle('elegida', on); $('.hab__btn--elegir', c).textContent = on ? 'Elegida' : 'Elegir'; });

  // promo
  $$('.promos--cuenta .promo-tab').forEach(b => b.addEventListener('click', () => setPromo(+b.dataset.p, 'cuenta')));
  oyentes.push(origen => {
    if (origen === 'auto') return;
    $$('.promos--cuenta .promo-tab').forEach(b => { const on = +b.dataset.p === est.promo; b.classList.toggle('activa', on); b.setAttribute('aria-checked', on); });
    if (est.llega && PROMOS[est.promo].soloViernes && est.llega.getDay() !== 5) est.llega = null;
    pintarCal(); render();
  });

  // calendario
  const hoy = new Date(); hoy.setHours(0, 0, 0, 0);
  const min = new Date(hoy); min.setDate(min.getDate() + 1);
  let mes = new Date(hoy.getFullYear(), hoy.getMonth(), 1);
  const mesMax = new Date(hoy.getFullYear(), hoy.getMonth() + 4, 1);
  const fmtMes = d => { const s = d.toLocaleDateString('es-AR', { month: 'long', year: 'numeric' }).replace(' de ', ' '); return s[0].toUpperCase() + s.slice(1); };
  const fmtDia = d => d.toLocaleDateString('es-AR', { weekday: 'short', day: 'numeric', month: 'short' }).replace('.', '');
  const sumar = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
  function pintarCal() {
    const p = PROMOS[est.promo];
    $('#calMes').textContent = fmtMes(mes);
    $('#calPrev').disabled = mes <= new Date(hoy.getFullYear(), hoy.getMonth(), 1);
    $('#calNext').disabled = mes >= mesMax;
    $('#ayudaFecha').textContent = p.soloViernes ? 'El finde arranca un viernes: tocá el viernes que llegás.' : `Tocá el día que llegás: marcamos las ${p.noches} noches.`;
    const pri = (mes.getDay() + 6) % 7, dias = new Date(mes.getFullYear(), mes.getMonth() + 1, 0).getDate();
    const sale = est.llega ? sumar(est.llega, p.noches) : null;
    let h = '';
    for (let k = 0; k < 42; k++) {
      const n = k - pri + 1;
      if (n < 1 || n > dias) { h += '<span></span>'; continue; }
      const d = new Date(mes.getFullYear(), mes.getMonth(), n);
      const off = d < min || (p.soloViernes && d.getDay() !== 5);
      let cls = 'dia';
      if (est.llega && +d === +est.llega) cls += ' llega';
      else if (sale && +d === +sale) cls += ' sale';
      else if (est.llega && d > est.llega && d < sale) cls += ' estadia';
      h += `<button class="${cls}" data-t="${+d}" ${off ? 'disabled' : ''} aria-label="${fmtDia(d)}">${n}</button>`;
    }
    $('#calGrilla').innerHTML = h;
    const pie = $('#calPie');
    pie.textContent = sale && (sale.getMonth() !== mes.getMonth() || sale.getFullYear() !== mes.getFullYear()) ? `Te vas el ${fmtDia(sale)} →` : '';
  }
  $('#calGrilla').addEventListener('click', e => {
    const b = e.target.closest('.dia'); if (!b || b.disabled) return;
    est.llega = new Date(+b.dataset.t); pintarCal(); render();
    // en el celu el ticket queda abajo: lo acercamos
    if (celu()) setTimeout(() => $('.ticket').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' }), 250);
  });
  $('#calPrev').addEventListener('click', () => { mes = new Date(mes.getFullYear(), mes.getMonth() - 1, 1); pintarCal(); });
  $('#calNext').addEventListener('click', () => { mes = new Date(mes.getFullYear(), mes.getMonth() + 1, 1); pintarCal(); });

  function render() {
    const p = PROMOS[est.promo], h = HABS.find(x => x.id === est.hab);
    $('#tPromo').textContent = p.nombre;
    $('#tHab').textContent = h.nombre;
    $('#tNoches').textContent = p.noches;
    $('#tLlega').textContent = est.llega ? fmtDia(est.llega) : 'Elegí el día';
    $('#tSale').textContent = est.llega ? fmtDia(sumar(est.llega, p.noches)) : '—';
    $('#tNoche').textContent = usd(Math.round(p.total / p.noches * 100) / 100);
    $('#tTotal').textContent = usd(p.total);
    const fechas = est.llega ? `del ${fmtDia(est.llega)} al ${fmtDia(sumar(est.llega, p.noches))}` : '(todavía sin fecha)';
    const msg = `¡Hola! Vi la promo en la web y quiero pedirla:\n• ${p.nombre} (${usd(p.total)}, desayuno incluido)\n• Habitación: ${h.nombre}\n• Fechas: ${fechas}\n¿Tienen disponibilidad?`;
    $('#tWa').href = `https://wa.me/${WA}?text=${encodeURIComponent(msg)}`;
  }
  pintarCal(); render();
})();

/* ---------- Visor de fotos ---------- */
const visor = $('#visor'), vp = $('#visorPista');
let vHab = null, vScrollY = 0;
function abrirVisor(h, i = 0) {
  vHab = h;
  vp.innerHTML = h.fotos.map((f, k) => `<figure><img src="${f.includes('/') ? f : `img/hab/${f}.webp`}" alt="${h.nombre}, foto ${k + 1}"></figure>`).join('');
  $('#visorTit').textContent = h.nombre;
  visor.hidden = false;
  vScrollY = scrollY; document.body.style.cssText = `position:fixed;top:-${vScrollY}px;left:0;right:0;width:100%`;
  requestAnimationFrame(() => { vp.scrollLeft = i * vp.clientWidth; contar(); });
  $('#visorX').focus();
}
const contar = () => { if (!vHab) return; const i = Math.round(vp.scrollLeft / vp.clientWidth); $('#visorCont').textContent = `${i + 1} / ${vHab.fotos.length}`; };
vp.addEventListener('scroll', () => requestAnimationFrame(contar), { passive: true });
const cerrarVisor = () => { visor.hidden = true; document.body.style.cssText = ''; html.style.scrollBehavior = 'auto'; scrollTo({ top: vScrollY, behavior: 'instant' }); html.style.scrollBehavior = ''; vHab = null; };
$('#visorX').addEventListener('click', cerrarVisor);
visor.addEventListener('click', e => { if (e.target === visor || e.target.tagName === 'FIGURE') cerrarVisor(); });
$('#visorPrev').addEventListener('click', () => vp.scrollBy({ left: -vp.clientWidth, behavior: 'smooth' }));
$('#visorNext').addEventListener('click', () => vp.scrollBy({ left: vp.clientWidth, behavior: 'smooth' }));
addEventListener('keydown', e => {
  if (visor.hidden) return;
  if (e.key === 'Escape') cerrarVisor();
  if (e.key === 'ArrowRight') $('#visorNext').click();
  if (e.key === 'ArrowLeft') $('#visorPrev').click();
});
// arrastre del visor con el mouse: alcanza con ~60 px para pasar de foto
vp.addEventListener('pointerdown', e => {
  if (e.pointerType !== 'mouse') return;
  e.preventDefault();
  const x0 = e.clientX, s0 = vp.scrollLeft, w = vp.clientWidth, i0 = Math.round(s0 / w);
  vp.style.scrollSnapType = 'none'; vp.style.cursor = 'grabbing';
  let movio = false;
  const m = ev => { const dx = ev.clientX - x0; if (Math.abs(dx) > 4) movio = true; vp.scrollLeft = s0 - dx; };
  const u = ev => {
    removeEventListener('pointermove', m); removeEventListener('pointerup', u);
    const dx = ev.clientX - x0, n = vHab ? vHab.fotos.length : 1;
    const i = Math.max(0, Math.min(n - 1, i0 + (dx < -60 ? 1 : dx > 60 ? -1 : 0)));
    vp.scrollTo({ left: i * w, behavior: 'smooth' });
    setTimeout(() => { vp.style.scrollSnapType = ''; vp.style.cursor = ''; }, 420);
    if (movio) vp.addEventListener('click', ev2 => ev2.stopPropagation(), { capture: true, once: true });
  };
  addEventListener('pointermove', m); addEventListener('pointerup', u);
});


/* ---------- GALERÍA ---------- */
(function galeria() {
  const G = [
    { id: 'casa', nombre: 'La casa', fotos: 9 },
    { id: 'pileta', nombre: 'Pileta y jardín', fotos: 8 },
    { id: 'desayuno', nombre: 'Desayuno', fotos: 8 },
    { id: 'alrededores', nombre: 'Alrededores', fotos: 5 },
  ];
  const chips = $('#galChips'), mos = $('#galMosaico'), ver = $('#galVer');
  let act = 0;
  chips.innerHTML = G.map((g, i) => `<button class="promo-tab${i ? '' : ' activa'}" role="tab" aria-selected="${!i}" data-i="${i}"><b>${g.fotos} fotos</b><span>${g.nombre}</span></button>`).join('');
  const full = (g, k) => `img/casa/${g.id}-${k}.webp`;
  const pintar = () => {
    const g = G[act];
    const n = celu() ? g.fotos : Math.min(5, g.fotos);
    mos.innerHTML = Array.from({ length: n }, (_, k) => `<button class="gal__f" type="button" data-k="${k}" aria-label="${g.nombre}, foto ${k + 1}"><img src="img/casa/${g.id}-${k + 1}-t.webp" alt="" loading="lazy" decoding="async"></button>`).join('');
    $$('img', mos).forEach(im => { const ok = () => im.classList.add('ok'); im.complete && im.naturalWidth ? ok() : im.addEventListener('load', ok); });
    ver.textContent = `Ver las ${g.fotos} fotos`;
    mos.scrollLeft = 0;
    $$('.promo-tab', chips).forEach((b, i) => { b.classList.toggle('activa', i === act); b.setAttribute('aria-selected', i === act); });
  };
  const abrir = k => { const g = G[act]; abrirVisor({ nombre: g.nombre, fotos: Array.from({ length: g.fotos }, (_, i) => full(g, i + 1)) }, k); };
  chips.addEventListener('click', e => { const b = e.target.closest('.promo-tab'); if (!b) return; act = +b.dataset.i; pintar(); });
  mos.addEventListener('click', e => { const f = e.target.closest('.gal__f'); if (f) abrir(+f.dataset.k); });
  ver.addEventListener('click', () => abrir(0));
  arrastreMouse(mos);
  let ancho = celu();
  addEventListener('resize', () => { if (celu() !== ancho) { ancho = celu(); pintar(); } });
  pintar();
})();

/* ---------- CÓMO LLEGAR (mapa real con el pin del pájaro, anclado al lugar) ---------- */
(function llegar() {
  const caja = $('#mapaReal'); if (!caja) return;
  const POS = [-34.911133, -54.845196];
  const cargar = () => new Promise((ok, mal) => {
    const css = document.createElement('link'); css.rel = 'stylesheet'; css.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css'; document.head.appendChild(css);
    const sc = document.createElement('script'); sc.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js'; sc.onload = ok; sc.onerror = mal; document.head.appendChild(sc);
  });
  const armar = () => {
    const L = window.L; const tactil = matchMedia('(pointer: coarse)').matches;
    const mapa = L.map(caja, { center: [-34.9135, -54.8530], zoom: 14, scrollWheelZoom: false, dragging: !tactil, tap: false, zoomControl: true, attributionControl: true });
    L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', { maxZoom: 19, subdomains: 'abcd', attribution: '&copy; OpenStreetMap &copy; CARTO' }).addTo(mapa);
    const ave = $('#ave-alas').innerHTML;
    const icono = L.divIcon({ className: '', html: `<div class="pin-pajaro"><div class="pin-pajaro__c"><svg viewBox="96 88 390 352" aria-hidden="true">${ave}</svg></div></div>`, iconSize: [62, 72], iconAnchor: [31, 72] });
    L.marker(POS, { icon: icono, title: 'Posada de los Pájaros', keyboard: false }).addTo(mapa);
  };
  const io2 = new IntersectionObserver(es => { if (es[0].isIntersecting) { io2.disconnect(); cargar().then(armar).catch(() => { caja.innerHTML = '<iframe title="Mapa" style="border:0;width:100%;height:100%" loading="lazy" src="https://www.google.com/maps?q=-34.911133,-54.845196&z=14&output=embed"></iframe>'; }); } }, { rootMargin: '400px' });
  io2.observe(caja);
})();
