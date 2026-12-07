{
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const store = {
  get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
};
let lang = store.get('lang') || ((navigator.language || 'tr').toLowerCase().startsWith('tr') ? 'tr' : 'en');
const t = k => UI[lang][k];
const L = o => (o && typeof o === 'object' && !Array.isArray(o)) ? (o[lang] ?? o.tr) : o;
const byslug = Object.fromEntries(PROJECTS.map(p => [p.slug, p]));
const catName = id => L(CATS.find(c => c.id === id));
const arrows = (w = 54, h = 18, id = 'arrows') => `<svg width="${w}" height="${h}" aria-hidden="true"><use href="#${id}"/></svg>`;

function img(id, alt = '', eager = false) {
  const s = SIZES[id] || [1200, 800];
  return `<img src="a/${id}.webp" width="${s[0]}" height="${s[1]}" alt="${esc(alt)}"${eager ? '' : ' loading="lazy" decoding="async"'}>`;
}

/* ---------- lightbox ---------- */
let lbList = [], lbIdx = 0;
function lbShow(i) {
  lbIdx = (i + lbList.length) % lbList.length;
  const id = lbList[lbIdx];
  $('#lbi').src = `a/${id}.webp`;
  $('#lbc').textContent = `${lbIdx + 1} / ${lbList.length}`;
}
function lbOpen(list, i) { lbList = list; $('#lb').hidden = false; lbShow(i); $('#lbx').focus(); document.body.style.overflow = 'hidden'; }
function lbClose() { $('#lb').hidden = true; document.body.style.overflow = ''; }
$('#lbx').onclick = lbClose;
$('#lbp').onclick = () => lbShow(lbIdx - 1);
$('#lbn').onclick = () => lbShow(lbIdx + 1);
$('#lb').addEventListener('click', e => { if (e.target.id === 'lb') lbClose(); });
document.addEventListener('keydown', e => {
  if (!$('#lb').hidden) {
    if (e.key === 'Escape') lbClose();
    if (e.key === 'ArrowLeft') lbShow(lbIdx - 1);
    if (e.key === 'ArrowRight') lbShow(lbIdx + 1);
  }
});

/* ---------- shared chrome ---------- */
function chrome() {
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-t]').forEach(el => { el.textContent = t(el.dataset.t); });
  document.querySelectorAll('[data-lang]').forEach(el => {
    el.innerHTML = ['tr', 'en'].map(l => `<button aria-pressed="${l === lang}" data-l="${l}">${l.toUpperCase()}</button>`).join('');
  });
  const n = t('nav');
  $('#nav').innerHTML = [['', n.home], ['isler', n.work], ['lokal', n.lokal], ['hakkimda', n.about], ['iletisim', n.contact]]
    .map(([h, l]) => `<a href="#${h}" data-h="${h}">${l}</a>`).join('');
  $('#contact').innerHTML = `<div><small>${t('email')}</small><a href="mailto:${LINKS.email}">${LINKS.email}</a></div><div><small>${t('phone')}</small><a href="tel:${LINKS.phone.replace(/\s/g, '')}">${LINKS.phone}</a></div>`;
  $('#socials').innerHTML = [['Behance', LINKS.behance], ['Instagram', LINKS.instagram], ['LinkedIn', LINKS.linkedin]]
    .map(([l, h]) => `<a href="${h}" target="_blank" rel="noopener">${l}</a>`).join('');
  $('#lbx').setAttribute('aria-label', t('close'));
  $('#lbp').setAttribute('aria-label', t('prev'));
  $('#lbn').setAttribute('aria-label', t('nextImg'));
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-l]');
  if (b) { lang = b.dataset.l; store.set('lang', lang); chrome(); route(true); }
  const z = e.target.closest('[data-zoom]');
  if (z) { const list = z.closest('[data-gal]').dataset.gal.split(','); lbOpen(list, list.indexOf(z.dataset.zoom)); }
});

/* ---------- justified collage ---------- */
function justify() {
  const box = $('.collage'); if (!box) return;
  const W = box.clientWidth; if (!W) return;
  const gap = W < 560 ? 8 : 12, target = W < 560 ? 150 : W < 900 ? 190 : 230;
  const tiles = [...box.children], rows = []; let row = [];
  tiles.forEach(el => {
    row.push(el);
    const sum = row.reduce((s, x) => s + Number(x.dataset.ar), 0);
    if (sum * target + gap * (row.length - 1) >= W) { rows.push(row); row = []; }
  });
  if (row.length) { if (rows.length && row.length < 2) rows[rows.length - 1].push(...row); else rows.push(row); }
  rows.forEach(r => {
    const sum = r.reduce((s, x) => s + Number(x.dataset.ar), 0);
    const h = (W - gap * (r.length - 1)) / sum;
    let used = 0;
    r.forEach((x, i) => {
      const w = i === r.length - 1 ? W - gap * (r.length - 1) - used : Math.floor(Number(x.dataset.ar) * h);
      used += w; x.style.width = w + 'px'; x.style.height = Math.round(h) + 'px';
    });
  });
}
const jro = new ResizeObserver(() => justify());

/* ---------- views ---------- */
function home() {
  const H = HOME;
  const collage = H.collage.map(c => {
    const p = byslug[c.p];
    const s = SIZES[c.id] || [4, 3], ar = c.ar || s[0] / s[1];
    return `<a class="tile${c.fit ? ' fit' : ''}" data-ar="${ar}" href="#${p.slug}" style="${c.bg ? 'background:' + c.bg : ''}">${img(c.id, L(p.title))}<span class="cap">${esc(L(p.title))}<small>${p.cats.map(catName).join(' · ')}</small></span></a>`;
  }).join('');
  const shelf = H.shelf.map(([id, s]) => `<a href="#${s}" title="${esc(L(byslug[s].title))}">${img(id, L(byslug[s].title))}</a>`).join('');
  const rows = [H.strip.slice(0, 5), H.strip.slice(5)].map((r, i) => {
    const items = r.map(([id, s], k) => `<a href="#${s}" style="--rot:${(k % 2 ? 1.6 : -1.4) * (i ? -1 : 1)}deg" tabindex="-1">${img(id, L(byslug[s].title))}</a>`).join('');
    return `<div class="marq-row${i ? ' rev' : ''}">${items}${items}</div>`;
  }).join('');
  const lk = byslug.lokal, ek = byslug['el-kebair'];
  const cats = CATS.map(c => {
    const n = PROJECTS.filter(p => p.cats.includes(c.id)).length;
    return `<a href="#isler-${c.id}"><b>${esc(L(c))}</b><span>${t('count')(n)}</span>${arrows()}</a>`;
  }).join('');
  return `
  <section class="hero"><div class="wrap hero-in">
    <div>
      <span class="pill" style="background:var(--sun);color:var(--navy)">${t('role')}</span>
      <h1><span class="l1">Esra ${arrows(120, 40, 'arrows-n')}</span>Özaydınlı</h1>
      <p class="lead">${t('heroLead')}</p>
      <span class="note">${t('heroNote')}</span>
      <div class="hero-cta"><a class="btn" href="#isler">${t('nav').work} ${arrows(42, 14, 'arrows-g')}</a><a class="btn" href="#iletisim">${t('nav').contact}</a></div>
    </div>
    <div class="ringbox"><div class="dots" style="left:-30px;top:6%">${'<i></i>'.repeat(10)}</div><div class="ring"><div class="ring-in">${img('portrait', 'Esra Özaydınlı', true)}</div></div><div class="dots" style="right:-20px;bottom:4%">${'<i></i>'.repeat(10)}</div></div>
  </div></section>

  <section class="sec"><div class="wrap">
    <div class="sec-h"><h2>${t('selected')}</h2><p>${t('selectedSub')}</p></div>
    <div class="collage">${collage}</div>
  </div></section>

  <section class="lokal"><div class="wrap lokal-in">
    <div>
      <span class="lokal-logo">${img('lk-logo-wide', 'Lokal', true)}</span><br>
      <span class="kicker">${t('lokalKicker')}</span>
      <h2>${lang === 'tr' ? 'Senin Yerin Ayrı' : 'Your Seat Is Waiting'}</h2>
      <p class="lead">${t('lokalLead')}</p>
      <a class="btn" href="#lokal">${t('lokalCta')} ${arrows(42, 14)}</a>
    </div>
    <a class="lokal-art" href="#lokal" aria-label="Lokal">${img('lk-app-hero', 'Lokal')}</a>
  </div></section>

  <section class="sec shelfsec"><div class="wrap">
    <div class="sec-h"><h2>${t('shelf')}</h2><button class="bigarrow" data-shelf="1" aria-label="${t('nextImg')}"><svg viewBox="0 0 120 40" aria-hidden="true"><use href="#arrows"/></svg></button></div>
    <div class="shelf" id="shelf">${shelf}</div><div class="ledge"></div>
  </div></section>

  <section class="sec"><div class="wrap"><div class="sec-h"><h2>${t('strip')}</h2><p>${t('stripSub')}</p></div></div>
    <div class="marq">${rows}</div>
  </section>

  <section class="film">
    <video class="film-v" src="a/elkebair-loop.mp4" poster="a/ek-100.webp" autoplay muted loop playsinline aria-hidden="true"></video>
    <div class="wrap film-in">
      <span class="kicker">${t('filmKicker')}</span>
      <h2>el-Kebair</h2>
      <p>${esc(L(ek.summary))}</p>
      <a class="btn" href="#el-kebair">${t('filmCta')} ${arrows(42, 14, 'arrows-b')}</a>
    </div>
  </section>

  <section class="sec"><div class="wrap">
    <div class="sec-h"><h2>${t('logos')}</h2><p>${t('logosSub')}</p></div>
    <div class="logos">${byslug.logofolyo.blocks[0].items.map(id => `<a href="#logofolyo">${img(id, id.replace('logo-', ''))}</a>`).join('')}</div>
  </div></section>

  <section class="sec" style="padding-top:0"><div class="wrap">
    <div class="sec-h"><h2>${t('cats')}</h2></div>
    <nav class="cats">${cats}</nav>
  </div></section>`;
}

function work(filter) {
  const list = PROJECTS.filter(p => !filter || p.cats.includes(filter));
  const chips = [['', t('all')], ...CATS.map(c => [c.id, L(c)])]
    .map(([id, l]) => `<button aria-pressed="${(filter || '') === id}" data-f="${id}">${esc(l)}</button>`).join('');
  const cards = list.map(p => `<a class="card" href="#${p.slug}"><div class="ph${p.logoCover ? ' fit' : ''}">${img(p.cover, L(p.title))}</div><div><h3>${esc(L(p.title))}</h3><p>${p.cats.map(catName).join(' · ')}</p></div></a>`).join('');
  return `<section class="phead"><div class="wrap phead-in"><span class="pill" style="background:var(--sun);color:var(--navy)">${t('nav').work}</span><h1>${t('workTitle')}</h1><p class="lead">${t('workSub')}</p><div class="chips">${chips}</div></div></section>
  <section class="sec"><div class="wrap"><div class="cards">${cards}</div></div></section>`;
}

function blocks(p) {
  let gal = 0;
  return p.blocks.map(b => {
    if (b.type === 'h') return `<h2>${arrows(60, 20)}${esc(L(b))}</h2>`;
    if (b.type === 'text') return `<p class="t">${esc(L(b))}</p>`;
    if (b.type === 'img') return `<div data-gal="${b.id}"><button class="zoom" data-zoom="${b.id}">${img(b.id, L(p.title))}</button></div>`;
    if (b.type === 'grid') return `<div class="g g${b.cols}" data-gal="${b.items}">${b.items.map(id => `<button class="zoom" data-zoom="${id}">${img(id, L(p.title))}</button>`).join('')}</div>`;
    if (b.type === 'phones') return `<div class="phones" data-gal="${b.items}">${b.items.map(id => `<button class="zoom" data-zoom="${id}">${img(id, L(p.title))}</button>`).join('')}</div>`;
    if (b.type === 'logos') return `<div class="logogrid">${b.items.map(id => `<div>${img(id, id.replace('logo-', ''))}</div>`).join('')}</div>`;
    if (b.type === 'qr') return `<div class="qr">${img(b.id, 'QR')}<p>${t('scanQr')}</p></div>`;
    if (b.type === 'video') return `<div class="video"><video controls playsinline preload="metadata" poster="a/${b.poster}.webp" src="${b.src}"></video></div>`;
    if (b.type === 'link') return `<p><a class="btn" href="${LINKS[b.href]}" target="_blank" rel="noopener">${t(b.label)} ${arrows(42, 14, 'arrows-b')}</a></p>`;
    if (b.type === 'credits') return `<div class="credits"><h3>${t('team')}</h3><dl>${b.rows.map(([r, n]) => `<dt>${esc(r)}</dt><dd${n === 'Esra Özaydınlı' ? ' class="me"' : ''}>${esc(n)}</dd>`).join('')}</dl><p class="spec">${t('specs')}: ${esc(b.specs)}</p></div>`;
    return '';
  }).join('');
}

function project(p) {
  const i = PROJECTS.indexOf(p), nx = PROJECTS[(i + 1) % PROJECTS.length];
  return `<section class="phead"><div class="wrap phead-in proj-top">
      <div>
        <span class="pill" style="background:var(--sun);color:var(--navy)">${p.cats.map(catName).join(' · ')}</span>
        <h1>${esc(L(p.title))}</h1>
        <p class="lead" style="color:#dfe5f7">${esc(L(p.kicker))}</p>
      </div>
      <div class="summary"><svg class="ar a1"><use href="#arrows"/></svg>${esc(L(p.summary))}<svg class="ar a2"><use href="#arrows-l"/></svg></div>
    </div></section>
    <div class="wrap blocks">${blocks(p)}
      <div class="nextp"><a href="#isler" class="btn ghost" style="color:var(--navy)">${arrows(42, 14, 'arrows-l')} ${t('back')}</a><a href="#${nx.slug}" style="text-align:right"><small>${t('next')}</small><b>${esc(L(nx.title))}</b></a></div>
    </div>`;
}

function about() {
  const A = ABOUT;
  return `<section class="sec"><div class="wrap about">
    <div class="ringbox"><div class="ring"><div class="ring-in">${img('portrait', 'Esra Özaydınlı', true)}</div></div></div>
    <div>
      <span class="pill" style="background:var(--sun);color:var(--navy)">${t('role')}</span>
      <h1 style="font-size:clamp(40px,5.6vw,72px);color:var(--navy);margin:16px 0">${t('aboutTitle')}</h1>
      ${A[lang].map(s => `<p>${esc(s)}</p>`).join('')}
      <div class="facts">
        <div><h3>${t('education')}</h3><div class="edu">${A.edu.map(e => `<div><b>${esc(e[lang][0])}</b>${esc(e[lang][1])}</div>`).join('')}</div></div>
        <div><h3>${t('focus')}</h3><ul>${A.focus[lang].map(f => `<li class="tag">${esc(f)}</li>`).join('')}</ul></div>
        <div><h3>${t('tools')}</h3><ul>${A.tools.map(f => `<li class="tag">${esc(f)}</li>`).join('')}</ul></div>
      </div>
    </div>
  </div></section>`;
}

/* ---------- router ---------- */
function route(keepScroll) {
  const h = location.hash.slice(1);
  let html, key = h, title = 'Esra Özaydınlı';
  if (h === 'iletisim') { if (!$('#view').innerHTML) { $('#view').innerHTML = home(); jro.observe($('.collage')); justify(); } $('#iletisim').scrollIntoView({ behavior: 'smooth' }); key = 'iletisim'; }
  else {
    if (!h) html = home();
    else if (h === 'isler' || h.startsWith('isler-')) { html = work(h.split('-')[1]); key = 'isler'; title = t('workTitle') + ' · ' + title; }
    else if (h === 'hakkimda') { html = about(); title = t('nav').about + ' · ' + title; }
    else if (byslug[h]) { html = project(byslug[h]); title = L(byslug[h].title) + ' · ' + title; key = h === 'lokal' ? 'lokal' : 'isler'; }
    else html = home();
    $('#view').innerHTML = html;
    document.title = title;
    jro.disconnect(); const col = $('.collage'); if (col) { justify(); jro.observe(col); }
    if (!keepScroll) window.scrollTo(0, 0);
  }
  document.querySelectorAll('#nav a').forEach(a => a.classList.toggle('on', a.dataset.h === key));
}
window.addEventListener('hashchange', () => route(false));
$('#view').addEventListener('click', e => {
  const f = e.target.closest('[data-f]');
  if (f) location.hash = f.dataset.f ? 'isler-' + f.dataset.f : 'isler';
  const s = e.target.closest('[data-shelf]');
  if (s) { const el = $('#shelf'); const end = el.scrollLeft + el.clientWidth >= el.scrollWidth - 8; el.scrollTo({ left: end ? 0 : el.scrollLeft + el.clientWidth * 0.7, behavior: 'smooth' }); }
});

/* ---------- intro ---------- */
function buildMosaic() {
  const cols = ['#f9b70e', '#e4371d', '#0b84c6', '#129a4a', '#f3a39b', '#fbe8bd', '#224292', '#fff'];
  const shapes = ['t-q1', 't-q2', 't-q3', 't-q4', 't-c', 't-h1', 't-h2', 't-tr', 't-tl', 't-td', 't-pe', '', 't-st'];
  let s = 7; const rnd = () => (s = s * 16807 % 2147483647) / 2147483647;
  let out = '';
  for (let c = 0; c < 6; c++) {
    let col = '';
    for (let r = 0; r < 8; r++) {
      const fg = cols[Math.floor(rnd() * cols.length)], sh = shapes[Math.floor(rnd() * shapes.length)];
      const bgc = rnd() < .55 ? 'transparent' : cols[Math.floor(rnd() * 6)];
      col += `<span style="background:${bgc}"><i class="${sh}" style="background:${fg};width:100%;height:100%;animation-delay:${c * 60 + r * 40}ms"></i></span>`;
    }
    out += `<div class="mcol${c % 2 ? ' dn' : ''}" style="--d:${24 + Math.round(rnd() * 14)}s">${col}${col}</div>`;
  }
  $('#mosaic').innerHTML = out;
}
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
function portal(mode, mid) {
  const p = $('#portal');
  if (reduce) { mid && mid(); p.hidden = true; return; }
  p.hidden = false; p.className = 'portal ' + mode;
  setTimeout(() => { mid && mid(); p.classList.add('fade'); }, mode === 'in' ? 2400 : 1650);
  setTimeout(() => { p.hidden = true; p.className = 'portal'; }, mode === 'in' ? 3150 : 2400);
}
let mosaicTimer = null;
function liveMosaic() {
  clearInterval(mosaicTimer);
  if (reduce) return;
  const cols = ['#f9b70e', '#e4371d', '#0b84c6', '#129a4a', '#f3a39b', '#fbe8bd', '#fff'];
  mosaicTimer = setInterval(() => {
    if ($('#intro').hidden) { clearInterval(mosaicTimer); return; }
    const tiles = document.querySelectorAll('#mosaic i');
    for (let k = 0; k < 4; k++) {
      const el = tiles[Math.floor(Math.random() * tiles.length)];
      const r = (Number(el.dataset.r) || 0) + (Math.random() < .5 ? 90 : -90);
      el.dataset.r = r;
      el.style.transform = `rotate(${r}deg)`;
      if (Math.random() < .45) el.style.backgroundColor = cols[Math.floor(Math.random() * cols.length)];
    }
  }, 700);
}
function hideIntro() { clearInterval(mosaicTimer); $('#intro').hidden = true; $('#intro').classList.remove('play'); $('#view').focus({ preventScroll: true }); }
if (location.hash.length > 1) { hideIntro(); $('#portal').hidden = true; }
else { buildMosaic(); portal('in', () => { $('#intro').classList.add('play'); setTimeout(liveMosaic, 900); }); }
$('#enter').onclick = () => portal('go', hideIntro);
$('.brand').addEventListener('click', e => { if (!location.hash || location.hash === '#') { e.preventDefault(); $('#intro').hidden = false; $('#intro').classList.remove('play'); buildMosaic(); portal('in', () => { $('#intro').classList.add('play'); setTimeout(liveMosaic, 900); }); } });
document.addEventListener('keydown', e => { if (e.key === 'Enter' && !$('#intro').hidden && document.activeElement === document.body) $('#enter').click(); });

$('#yr').textContent = new Date().getFullYear();
chrome();
route(false);
}
