const q = new URLSearchParams(location.search);
let lang = q.get('lang') || localStorage.getItem('lang') || 'bg';
if (!['bg', 'en'].includes(lang)) lang = 'bg';
const T = (bg, en) => (lang === 'en' ? en : bg);
const tx = o => o[lang];
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const MAPS = 'https://www.google.com/maps/search/?api=1&query=AMARA%20Restaurant%20Sveti%20Vlas';
const DIR = 'https://www.google.com/maps/dir/?api=1&destination=42.707266,27.767783';
const TEL = 'tel:+359878828555', VIBER = 'viber://chat?number=%2B359878828555', WA = 'https://wa.me/359878828555';
const fmt = n => (lang === 'bg' ? n.toFixed(2).replace('.', ',') : n.toFixed(2)) + ' €';
const price = n => (SHOW_PRICES ? fmt(n) : T('Цена при поръчка', 'Price on request'));
const g = n => n + ' ' + T('г', 'g');
const here = location.pathname.split('/').pop() || 'index.html';
const NAV = [['menu.html', 'Меню', 'Menu'], ['obed.html', 'Обяд', 'Lunch'], ['muzika.html', 'Музика', 'Music'], ['galeriya.html', 'Галерия', 'Gallery'], ['kontakti.html', 'Контакти', 'Contact']];
const HOURS = () => T('Понеделник почиваме. Часове: [за потвърждение]', 'Closed on Mondays. Hours: [to be confirmed]');
const icon = n => `<i data-lucide="${n}" aria-hidden="true"></i>`;
const dateTxt = d => new Date(d + 'T12:00').toLocaleDateString(lang === 'bg' ? 'bg-BG' : 'en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
const today = () => new Date().toISOString().slice(0, 10);

const header = () => `<a class="skip" href="#main">${T('Към съдържанието', 'Skip to content')}</a>
<header class="hdr"><div class="wrap hdr-in">
<a class="logo" href="index.html" aria-label="AMARA Restaurant"><b>AMARA</b><small>RESTAURANT</small></a>
<button class="burger" aria-expanded="false" aria-controls="nav">${icon('menu')}<span class="sr">${T('Навигация', 'Navigation')}</span></button>
<nav id="nav" class="nav" aria-label="${T('Основна', 'Main')}"><ul>${NAV.map(([h, b, e]) => `<li><a href="${h}"${h === here ? ' aria-current="page"' : ''}>${T(b, e)}</a></li>`).join('')}</ul>
<div class="lang" role="group" aria-label="Език / Language"><button data-l="bg" aria-pressed="${lang === 'bg'}" lang="bg">BG</button><span aria-hidden="true">|</span><button data-l="en" aria-pressed="${lang === 'en'}" lang="en">EN</button></div></nav>
<a class="btn hdr-cta" href="rezervatsiya.html">${T('Резервирай', 'Book')}<span class="hide-s">${T(' маса', ' a table')}</span></a>
</div></header>`;

const footer = () => `<footer class="ftr dark"><div class="wrap"><div class="fgrid">
<div><h2 class="fh">${T('Контакти', 'Contact')}</h2><p><a class="num" href="${TEL}">+359 87 882 8555</a></p><p><a href="${VIBER}">Viber</a> · <a href="${WA}">WhatsApp</a></p></div>
<div><h2 class="fh">${T('Адрес', 'Address')}</h2><p>Marina Dinevi Yacht Port<br>${T('8256 Свети Влас', '8256 Sveti Vlas, Bulgaria')}</p><p><a href="${MAPS}" target="_blank" rel="noopener">${T('Отвори в Google Maps', 'Open in Google Maps')}</a></p></div>
<div><h2 class="fh">${T('Работно време', 'Opening hours')}</h2><p>${HOURS()}</p></div>
<div><h2 class="fh">Instagram</h2><p><a href="https://www.instagram.com/amararestaurant_/" target="_blank" rel="noopener">@amararestaurant_</a></p></div>
</div><div class="fbot"><span>© 2026 AMARA Restaurant</span><a href="https://avellagency.online" target="_blank" rel="noopener">Izrada: Avella Agency</a></div></div></footer>
<nav class="mbar" aria-label="${T('Бърза връзка', 'Quick contact')}"><a href="${TEL}">${icon('phone')}${T('Обади се', 'Call')}</a><a href="${VIBER}">${icon('message-circle')}Viber</a><a href="${WA}">${icon('message-circle')}WhatsApp</a></nav>`;

/* ---------- renderers (elements with data-render) ---------- */
const R = {};
let plate = [null, null, null];
const allItems = () => MENU.flatMap(c => c.items);
const byId = id => allItems().find(i => i.id === id);

R.plate = el => {
  const mini = MENU[0].items;
  el.innerHTML = `<div class="plate-grid"><div>
<div class="plate" role="group" aria-label="${T('Тройна чиния', 'Triple plate')}">${[0, 1, 2].map(i => `<button class="well" data-w="${i}"><span class="bite"></span></button>`).join('')}</div>
<div class="plate-sum"><ol class="picked"></ol><p class="total num"></p>
<div class="row"><a class="btn" href="rezervatsiya.html">${T('Резервирай маса', 'Book a table')}</a><button class="lnk" data-waiter>${T('Покажи ми ги на сервитьора', 'Show them to the waiter')}</button></div></div></div>
<div><h3>${T('Изберете три хапки', 'Choose three bites')}</h3><div class="chips">${mini.map(it => `<button class="chip" data-add="${it.id}"><span class="dot" style="background:${it.color}" aria-hidden="true"></span><span><b>${tx(it.name)}</b><small>${tx(it.desc)} · <span class="num">${g(it.g)} · ${price(it.price)}</span></small></span></button>`).join('')}</div></div></div>
<p class="sr" aria-live="polite" data-live></p>
<dialog class="waiter" aria-label="${T('За сервитьора', 'For the waiter')}"><div class="waiter-in"><p class="muted">AMARA · ${T('Мини микс', 'Mini mix')}</p><ol></ol><div><button class="btn" data-close>${T('Затвори', 'Close')}</button></div></div></dialog>`;
  const live = el.querySelector('[data-live]'), dlg = el.querySelector('dialog');
  const n = () => plate.filter(Boolean).length;
  el.onclick = e => {
    const a = e.target.closest('[data-add]'), w = e.target.closest('[data-w]');
    if (a) {
      const i = plate.indexOf(null), it = byId(a.dataset.add);
      if (i < 0) live.textContent = T('Чинията е пълна. Натиснете вдлъбнатина, за да я изпразните.', 'The plate is full. Tap a well to empty it.');
      else { plate[i] = it.id; live.textContent = `${T('Добавено', 'Added')}: ${tx(it.name)}, ${n()} ${T('от', 'of')} 3`; }
    }
    if (w && plate[w.dataset.w]) {
      const it = byId(plate[w.dataset.w]); plate[w.dataset.w] = null;
      live.textContent = `${T('Премахнато', 'Removed')}: ${tx(it.name)}, ${n()} ${T('от', 'of')} 3`;
    }
    if (e.target.closest('[data-waiter]') && n()) { dlg.querySelector('ol').innerHTML = plate.filter(Boolean).map(id => `<li>${tx(byId(id).name)}</li>`).join(''); dlg.showModal(); }
    if (e.target.closest('[data-close]')) dlg.close();
    update();
  };
  const update = () => {
    el.querySelectorAll('.well').forEach((w, i) => {
      const it = plate[i] && byId(plate[i]), b = w.querySelector('.bite');
      w.classList.toggle('on', !!it);
      w.setAttribute('aria-disabled', !it);
      w.setAttribute('aria-label', it ? `${T('Махни', 'Remove')}: ${tx(it.name)}` : `${T('Празна вдлъбнатина', 'Empty well')} ${i + 1}`);
      if (it) { b.textContent = tx(it.name); b.style.setProperty('--c', it.color); }
    });
    const its = plate.filter(Boolean).map(byId);
    el.querySelector('.picked').innerHTML = its.length ? its.map(it => `<li><span>${tx(it.name)}</span><span class="num">${price(it.price)}</span></li>`).join('') : `<li class="muted">${T('Чинията е празна. Изберете до три хапки.', 'The plate is empty. Choose up to three bites.')}</li>`;
    el.querySelector('.total').innerHTML = its.length ? `<span>${T('Общо', 'Total')}</span><span>${SHOW_PRICES ? fmt(its.reduce((s, i) => s + i.price, 0)) : price()}</span>` : '';
    el.querySelector('[data-waiter]').disabled = !its.length;
  };
  update();
};

R.featured = el => {
  el.innerHTML = allItems().filter(i => i.featured).map(it => `<article class="dish">${it.img ? `<img class="ph" src="${it.img}" width="${it.w}" height="${it.h}" loading="lazy" alt="${tx(it.name)}">` : `<div class="noimg" aria-hidden="true">${tx(it.name)}</div>`}<h3>${tx(it.name)}</h3><p>${tx(it.desc)}</p><p class="num">${g(it.g)} · ${price(it.price)}</p></article>`).join('');
};

R.lunch3 = el => {
  const pick = [LUNCH[0].items[0], LUNCH[1].items[0], LUNCH[2].items[3]];
  el.innerHTML = `<h2>${T('Обедно меню от 11:30 до 17:00', 'Lunch menu from 11:30 to 17:00')}</h2>${pick.map(i => `<div class="it"><b>${tx(i)}</b><span class="num gold">${price(i.price)}</span></div>`).join('')}<a class="btn2" href="obed.html">${T('Обедно меню', 'Lunch menu')}</a>`;
};

R.lunch = el => {
  el.innerHTML = LUNCH.map(c => `<h2 style="font-size:26px;margin-top:32px">${tx(c.cat)}</h2><ul class="mlist">${c.items.map(i => `<li><div><h3 style="font-family:var(--sans);font-weight:500;font-size:18px">${tx(i)}</h3></div><div class="mp num"><strong>${price(i.price)}</strong></div></li>`).join('')}</ul>`).join('');
};

R.menu = el => {
  el.innerHTML = `<nav class="cats" aria-label="${T('Категории', 'Categories')}"><div class="wrap cats-in">${MENU.map(c => `<a href="#${c.id}">${tx(c.cat)}</a>`).join('')}</div></nav>
<div class="wrap menu-body">${MENU.map(c => `<section id="${c.id}" class="frame" aria-labelledby="h-${c.id}"><h2 id="h-${c.id}">${tx(c.cat)}</h2>${c.items.length
    ? `<ul class="mlist">${c.items.map(it => `<li><div><h3>${tx(it.name)}</h3><p>${tx(it.desc)}</p></div><div class="mp num"><span>${g(it.g)}</span><strong>${price(it.price)}</strong></div></li>`).join('')}</ul>`
    : `<p class="soon">${T('Списъкът се подготвя. Питайте ни на място за днешните предложения.', 'This list is being updated. Ask us on site for today’s options.')}</p>`}</section>`).join('')}</div>`;
  el.querySelectorAll('section').forEach(s => io2.observe(s));
};
const io2 = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) document.querySelectorAll('.cats a').forEach(a => a.classList.toggle('act', a.hash === '#' + e.target.id)); }), { rootMargin: '-40% 0px -55% 0px' });

const evCard = (e, past, cta) => `<article class="ev${past ? ' past' : ''}"><div class="ev-img"><img src="${e.image}" width="1254" height="1254" loading="lazy" alt="${tx(e.title)}"></div><div>
<span class="tag">${past ? T('Минало', 'Past') : 'Live'}</span><p class="ev-date num">${dateTxt(e.date)} · ${e.time}</p><h3 style="font-size:clamp(26px,3vw,38px)">${tx(e.title)}</h3>${e.note ? `<p class="muted">(${tx(e.note)})</p>` : ''}
${!past && cta ? `<a class="btn" href="rezervatsiya.html?date=${e.date}">${T('Резервирай за тази вечер', 'Book for this night')}</a>` : ''}</div></article>`;
const sorted = () => [...EVENTS].sort((a, b) => a.date.localeCompare(b.date));

R.next = el => {
  const e = sorted().find(e => e.date >= today());
  el.innerHTML = e ? evCard(e, false, true) : `<p class="lead">${T('Следете', 'Follow')} <a href="https://www.instagram.com/amararestaurant_/" target="_blank" rel="noopener">Instagram</a> ${T('за следващата вечер с музика.', 'for the next night of live music.')}</p>`;
};
R.events = el => {
  const all = sorted(), up = all.filter(e => e.date >= today()), past = all.filter(e => e.date < today()).reverse();
  el.innerHTML = (up.length ? '' : `<p class="lead">${T('В момента няма обявени вечери. Следете', 'No nights announced right now. Follow')} <a href="https://www.instagram.com/amararestaurant_/" target="_blank" rel="noopener">Instagram</a>.</p>`) + up.map(e => evCard(e, false, true)).join('') + past.map(e => evCard(e, true)).join('');
};

const GAL = [
  ['101', 900, 1600, 'night', 'Светещият надпис AMARA нощем', 'The illuminated AMARA sign at night'],
  ['041', 1200, 1600, 'night', 'Осветените стълби към входа', 'The lit steps to the entrance'],
  ['001', 1600, 1200, 'night', 'Фасадата по здрач', 'The facade at dusk'],
  ['047', 1600, 1200, 'night', 'Цветя пред ресторанта нощем', 'Flowers in front of the restaurant at night'],
  ['042', 720, 1280, 'night', 'Входът под надписа', 'The entrance under the sign'],
  ['017', 1120, 1600, 'terrace', 'Маса на терасата с изглед към марината', 'A terrace table overlooking the marina'],
  ['012', 1200, 1600, 'terrace', 'Терасата с тюркоазени дивани', 'The terrace with teal sofas'],
  ['006', 1200, 1600, 'terrace', 'Тухлената арка над терасата', 'The brick arch over the terrace'],
  ['049', 1600, 900, 'terrace', 'Терасата и витрината с вина', 'The terrace and the wine cabinet'],
  ['044', 1117, 1600, 'terrace', 'Колони и маслинови дръвчета', 'Columns and olive trees'],
  ['063', 1600, 900, 'terrace', 'Залата към морето', 'The room facing the sea'],
  ['069', 1200, 1600, 'terrace', 'Зелената стена и полилеите', 'The green wall and chandeliers'],
  ['015', 1200, 1600, 'terrace', 'Чаша пенливо вино', 'A glass of sparkling wine'],
  ['051', 899, 1600, 'food', 'Риба и скариди до огъня', 'Fish and shrimp by the fire'],
  ['032', 900, 1600, 'food', 'Октопод и скариди', 'Octopus and shrimp'],
  ['043', 1200, 1600, 'food', 'Рибно филе с миди', 'Fish fillet with mussels'],
  ['019', 900, 1600, 'food', 'Риба тон със сусам', 'Tuna with sesame'],
  ['007', 1600, 1065, 'food', 'Калмари, поднесени на масата', 'Calamari served at the table'],
  ['046', 1200, 1600, 'food', 'Рибена супа с миди', 'Fish soup with mussels'],
  ['013', 1275, 1600, 'food', 'Печени зеленчуци с извара', 'Roasted vegetables with cottage cheese'],
  ['055', 737, 814, 'food', 'Камчатски рак върху лед', 'King crab on ice'],
  ['061', 911, 1600, 'food', 'Ястия на масата отгоре', 'Dishes on the table from above'],
  ['016', 960, 1280, 'food', 'Паста и ягодов коктейл', 'Pasta and a strawberry cocktail'],
  ['053', 900, 1600, 'food', 'Коктейл с лимон', 'A cocktail with lemon'],
  ['002', 900, 1600, 'music', 'Цигулка на живо пред ресторанта', 'Live violin in front of the restaurant'],
  ['068', 900, 1600, 'music', 'Певица на терасата', 'A singer on the terrace']
];
const GCATS = [['all', 'Всички', 'All'], ['night', 'Нощ', 'Night'], ['terrace', 'Тераса и марина', 'Terrace & marina'], ['food', 'Ястия', 'Dishes'], ['music', 'Музика', 'Music']];
let gcat = 'all';
R.gallery = el => {
  const list = () => GAL.filter(x => gcat === 'all' || x[3] === gcat);
  const draw = () => {
    el.innerHTML = `<div class="filters" role="group" aria-label="${T('Филтър', 'Filter')}">${GCATS.map(([k, b, e]) => `<button data-f="${k}" aria-pressed="${k === gcat}">${T(b, e)}</button>`).join('')}</div>
<div class="masonry">${list().map((x, i) => `<button data-i="${i}" aria-label="${T('Отвори', 'Open')}: ${T(x[4], x[5])}"><img src="img/${x[0]}.jpg" width="${x[1]}" height="${x[2]}" loading="lazy" alt="${T(x[4], x[5])}"></button>`).join('')}</div>
<dialog class="lb" aria-label="${T('Снимка', 'Photo')}"><div class="lb-in"><button data-p aria-label="${T('Предишна', 'Previous')}">${icon('chevron-left')}</button><img alt=""><button data-n aria-label="${T('Следваща', 'Next')}">${icon('chevron-right')}</button></div><p></p><button class="x" data-x aria-label="${T('Затвори', 'Close')}">${icon('x')}</button></dialog>`;
    window.lucide && lucide.createIcons();
  };
  let cur = 0, sx = 0;
  const show = () => { const x = list()[cur], d = el.querySelector('dialog'), im = d.querySelector('img'); im.src = 'img/' + x[0] + '.jpg'; im.alt = T(x[4], x[5]); d.querySelector('p').textContent = `${T(x[4], x[5])} · ${cur + 1}/${list().length}`; };
  const step = s => { cur = (cur + s + list().length) % list().length; show(); };
  el.onclick = e => {
    const f = e.target.closest('[data-f]'), it = e.target.closest('[data-i]');
    if (f) { gcat = f.dataset.f; draw(); el.querySelector(`[data-f="${gcat}"]`).focus(); }
    if (it) { cur = +it.dataset.i; show(); el.querySelector('dialog').showModal(); }
    if (e.target.closest('[data-p]')) step(-1);
    if (e.target.closest('[data-n]')) step(1);
    if (e.target.closest('[data-x]')) el.querySelector('dialog').close();
  };
  el.onkeydown = e => { if (!el.querySelector('dialog').open) return; if (e.key === 'ArrowLeft') step(-1); if (e.key === 'ArrowRight') step(1); };
  el.addEventListener('touchstart', e => (sx = e.touches[0].clientX), { passive: true });
  el.addEventListener('touchend', e => { if (!el.querySelector('dialog').open) return; const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1); });
  draw();
};

/* ---------- ornament frame (animation 2) ---------- */
const CORNER = '<path class="d" pathLength="1" d="M2 42V12C2 6 6 2 12 2h30M8 30c0-12 6-18 18-18M14 20c4 0 6 2 6 6 0 3-2 4-4 4s-3-2-2-3"/>';
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .15 });
function frames() {
  document.querySelectorAll('.frame').forEach(f => {
    if (f.querySelector(':scope>.fr')) return;
    f.insertAdjacentHTML('afterbegin', `<svg class="fr" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><rect class="d" pathLength="1" x="0" y="0" width="100" height="100"/></svg>` + ['tl', 'tr', 'bl', 'br'].map(c => `<svg class="cn ${c}" viewBox="0 0 44 44" aria-hidden="true">${CORNER}</svg>`).join(''));
    RM ? f.classList.add('in') : io.observe(f);
  });
}

/* ---------- static i18n ---------- */
const META = { title: document.title, desc: document.querySelector('meta[name=description]')?.content };
function render() {
  document.documentElement.lang = lang;
  document.getElementById('hdr').innerHTML = header();
  document.getElementById('ftr').innerHTML = footer();
  document.querySelectorAll('[data-en]').forEach(el => { el.dataset.bg ??= el.innerHTML; el.innerHTML = lang === 'en' ? el.dataset.en : el.dataset.bg; });
  document.querySelectorAll('[data-alt-en]').forEach(el => { el.dataset.altBg ??= el.alt; el.alt = lang === 'en' ? el.dataset.altEn : el.dataset.altBg; });
  const h = document.documentElement.dataset;
  document.title = lang === 'en' ? h.titleEn : META.title;
  document.querySelector('meta[name=description]').content = lang === 'en' ? h.descEn : META.desc;
  document.querySelectorAll('[data-render]').forEach(el => R[el.dataset.render](el));
  document.querySelectorAll('[data-hours]').forEach(el => (el.textContent = HOURS()));
  frames();
  window.lucide && lucide.createIcons();
  const b = document.querySelector('.burger'), n = document.getElementById('nav');
  b.onclick = () => { const o = n.classList.toggle('open'); b.setAttribute('aria-expanded', o); };
  document.querySelectorAll('[data-l]').forEach(x => (x.onclick = () => { lang = x.dataset.l; localStorage.setItem('lang', lang); render(); document.querySelector(`[data-l="${lang}"]`).focus(); }));
  if (window.formLang) formLang();
}

/* ---------- hero zoom (animation 1) ---------- */
const hero = document.querySelector('.hero>img');
if (hero && !RM) {
  let t = 0;
  addEventListener('scroll', () => { if (t) return; t = requestAnimationFrame(() => { hero.style.transform = `scale(${1 + Math.min(scrollY / innerHeight, 1) * 0.04})`; t = 0; }); }, { passive: true });
}

/* ---------- reservation form ---------- */
const form = document.getElementById('res');
if (form) {
  const ACCESS_KEY = 'OVDE_KLJUC';
  const times = []; for (let m = 11 * 60 + 30; m <= 23 * 60; m += 30) times.push(`${String(m / 60 | 0).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`);
  form.querySelector('.chips-r').innerHTML = times.map((t, i) => `<input type="radio" name="time" id="t${i}" value="${t}"><label for="t${i}" class="num">${t}</label>`).join('');
  const ppl = form.people; for (let i = 1; i <= 20; i++) ppl.add(new Option(i, i, false, i === 2));
  const date = form.date; date.min = today();
  if (/^\d{4}-\d{2}-\d{2}$/.test(q.get('date') || '')) date.value = q.get('date');
  if (q.get('povod') === '1') form.occasion.value = 'Рожден ден';
  const mon = form.querySelector('.note-mon');
  const isMon = v => v && new Date(v + 'T12:00').getDay() === 1;
  const chkDate = () => { mon.hidden = !isMon(date.value); };
  date.addEventListener('input', chkDate); chkDate();
  const setErr = (name, msg) => { const f = form.querySelector(`[data-f="${name}"]`); f.classList.toggle('bad', !!msg); f.querySelector('.err').textContent = msg || ''; return !!msg; };
  const validate = () => {
    const bad = [];
    if (setErr('name', form.name.value.trim().length < 2 && T('Въведете име.', 'Enter your name.'))) bad.push(form.name);
    if (setErr('phone', (form.phone.value.replace(/\D/g, '').length < 7) && T('Въведете телефон.', 'Enter a phone number.'))) bad.push(form.phone);
    if (setErr('email', form.email.value && !form.email.checkValidity() && T('Невалиден имейл.', 'Invalid email.'))) bad.push(form.email);
    const dm = !date.value ? T('Изберете дата.', 'Choose a date.') : date.value < today() ? T('Датата е минала.', 'This date has passed.') : isMon(date.value) ? T('В понеделник почиваме. Изберете друг ден.', 'We are closed on Mondays. Choose another day.') : '';
    if (setErr('date', dm)) bad.push(date);
    if (setErr('time', !form.time.value && T('Изберете час.', 'Choose a time.'))) bad.push(form.querySelector('[name=time]'));
    return bad;
  };
  window.formLang = () => { form.querySelectorAll('.bad').length && validate(); };
  const st = form.querySelector('.status');
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const bad = validate(); if (bad.length) { bad[0].focus(); return; }
    const btn = form.querySelector('[type=submit]'); btn.disabled = true; btn.textContent = T('Изпращане…', 'Sending…');
    const d = Object.fromEntries(new FormData(form));
    try {
      const r = await fetch('https://api.web3forms.com/submit', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ access_key: ACCESS_KEY, subject: `Резервация – AMARA – ${d.date} – ${d.people}`, from_name: 'AMARA website', ...d }) });
      const j = await r.json();
      if (!j.success) throw 0;
      st.className = 'status ok'; st.hidden = false; st.textContent = T('Благодарим! Ще се свържем с вас, за да потвърдим.', 'Thank you! We will contact you to confirm.');
      form.reset(); chkDate();
    } catch {
      st.className = 'status no'; st.hidden = false;
      st.innerHTML = `<strong>${T('Изпращането не успя. Обадете се: +359 87 882 8555', 'Sending failed. Call us: +359 87 882 8555')}</strong><span class="row" style="margin-top:12px"><a class="btn" href="${TEL}">${T('Обади се', 'Call')}</a><a class="btn2" href="${VIBER}">Viber</a><a class="btn2" href="${WA}">WhatsApp</a></span>`;
    }
    st.tabIndex = -1; st.focus();
    btn.disabled = false; btn.textContent = T('Изпрати запитване', 'Send request');
  });
}

render();
