const $$ = (sel, el = document) => [...el.querySelectorAll(sel)];
const el = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
const stillMode = matchMedia('(prefers-reduced-motion: reduce)');

// ---------- Leaf cursor (computers only) ----------
const leafCursor = (fill) => 'url("data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32"><path d="M3 3C18 2 29 10 27 27C11 29 2 18 3 3Z" fill="${fill}" stroke="#0b0d0a" stroke-width="1.5"/><path d="M4 4L30 30" fill="none" stroke="#0b0d0a" stroke-width="1.5"/></svg>`) + '") 3 3';
document.documentElement.style.setProperty('--cursor', leafCursor('#a9c27a') + ', auto');
document.documentElement.style.setProperty('--cursor-link', leafCursor('#e08a5f') + ', pointer');

// ---------- Blurred garden behind the page ----------
const scene = document.body.dataset.scene;
document.body.prepend(el(`<div class="backdrop" aria-hidden="true"><canvas data-pane="${scene === 'home' ? 'plant' : scene}" data-scale=".3"></canvas></div>`));

// ---------- Plant line drawings on both sides ----------
(function () {
  const leaf = (x, y, a, k) => `<path transform="translate(${x} ${y}) rotate(${a}) scale(${k})" d="M0 0C12-18 36-18 52 0C36 18 12 18 0 0ZM0 0H42"/>`;
  let art = '<path d="M60 520C70 400 40 300 90 130"/>';
  [[62, 450, 1], [57, 380, .95], [58, 310, .85], [66, 240, .75], [78, 180, .6]].forEach(([x, y, k]) => { art += leaf(x, y, -35, k) + leaf(x, y - 25, -145, k); });
  art += leaf(90, 130, -75, .6) + '<path d="M130 520C140 440 160 380 230 320"/>';
  for (let i = 0; i < 7; i++) art += leaf(140 + i * 13, 455 - i * 21, -5, .7 - i * .07) + leaf(140 + i * 13, 455 - i * 21, -110, .7 - i * .07);
  art += '<path d="M100 520C105 470 120 430 135 405"/><circle cx="137" cy="390" r="6"/>';
  for (let i = 0; i < 6; i++) art += `<ellipse cx="137" cy="372" rx="7" ry="13" transform="rotate(${i * 60} 137 390)"/>`;
  ['left', 'right'].forEach((side) => document.body.append(el(`<svg class="plant ${side}" viewBox="0 0 280 520" aria-hidden="true">${art}</svg>`)));
})();

// ---------- Falling leaves ----------
const LEAVES = {
  oval: `<path d="M30 50V59" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"></path><path d="M30 2C50 13 53 37 30 52C7 37 10 13 30 2Z" fill="currentColor"></path><path d="M30 2C50 13 53 37 30 52Z" fill="#04140a" opacity=".26"></path><path d="M30 6V51M30 20Q35 17 38 11M30 20Q25 17 22 11M30 28Q38 25 43 19M30 28Q22 25 17 19M30 36Q39 33 45 27M30 36Q21 33 15 27M30 43Q37 40 42 34M30 43Q23 40 18 34" fill="none" stroke="#fffbe6" stroke-linecap="round" opacity=".55" stroke-width="1.1"></path>`,
  long: `<path d="M30 54V59" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"></path><g transform="translate(30 55) rotate(0)"><path d="M0 0C11 -15.9 11 -37.1 0 -53C-11 -37.1 -11 -15.9 0 0Z" fill="currentColor"></path><path d="M0 0C11 -15.9 11 -37.1 0 -53Z" fill="#04140a" opacity=".26"></path><path d="M0 0V-48.8" fill="none" stroke="#fffbe6" stroke-linecap="round" opacity=".55" stroke-width=".9"></path></g>`,
  curry: `<path d="M30 59V16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"></path><g transform="translate(30 50) rotate(-58)"><path d="M0 0C6 -5.4 6 -12.6 0 -18C-6 -12.6 -6 -5.4 0 0Z" fill="currentColor"></path><path d="M0 0C6 -5.4 6 -12.6 0 -18Z" fill="#04140a" opacity=".26"></path><path d="M0 0V-16.6" fill="none" stroke="#fffbe6" stroke-linecap="round" opacity=".55" stroke-width=".9"></path></g><g transform="translate(30 50) rotate(58)"><path d="M0 0C6 -5.4 6 -12.6 0 -18C-6 -12.6 -6 -5.4 0 0Z" fill="currentColor"></path><path d="M0 0C6 -5.4 6 -12.6 0 -18Z" fill="#04140a" opacity=".26"></path><path d="M0 0V-16.6" fill="none" stroke="#fffbe6" stroke-linecap="round" opacity=".55" stroke-width=".9"></path></g><g transform="translate(30 41) rotate(-58)"><path d="M0 0C6 -6.0 6 -14.0 0 -20C-6 -14.0 -6 -6.0 0 0Z" fill="currentColor"></path><path d="M0 0C6 -6.0 6 -14.0 0 -20Z" fill="#04140a" opacity=".26"></path><path d="M0 0V-18.4" fill="none" stroke="#fffbe6" stroke-linecap="round" opacity=".55" stroke-width=".9"></path></g><g transform="translate(30 41) rotate(58)"><path d="M0 0C6 -6.0 6 -14.0 0 -20C-6 -14.0 -6 -6.0 0 0Z" fill="currentColor"></path><path d="M0 0C6 -6.0 6 -14.0 0 -20Z" fill="#04140a" opacity=".26"></path><path d="M0 0V-18.4" fill="none" stroke="#fffbe6" stroke-linecap="round" opacity=".55" stroke-width=".9"></path></g><g transform="translate(30 32) rotate(-58)"><path d="M0 0C6 -5.7 6 -13.3 0 -19C-6 -13.3 -6 -5.7 0 0Z" fill="currentColor"></path><path d="M0 0C6 -5.7 6 -13.3 0 -19Z" fill="#04140a" opacity=".26"></path><path d="M0 0V-17.5" fill="none" stroke="#fffbe6" stroke-linecap="round" opacity=".55" stroke-width=".9"></path></g><g transform="translate(30 32) rotate(58)"><path d="M0 0C6 -5.7 6 -13.3 0 -19C-6 -13.3 -6 -5.7 0 0Z" fill="currentColor"></path><path d="M0 0C6 -5.7 6 -13.3 0 -19Z" fill="#04140a" opacity=".26"></path><path d="M0 0V-17.5" fill="none" stroke="#fffbe6" stroke-linecap="round" opacity=".55" stroke-width=".9"></path></g><g transform="translate(30 23) rotate(-58)"><path d="M0 0C6 -4.8 6 -11.2 0 -16C-6 -11.2 -6 -4.8 0 0Z" fill="currentColor"></path><path d="M0 0C6 -4.8 6 -11.2 0 -16Z" fill="#04140a" opacity=".26"></path><path d="M0 0V-14.7" fill="none" stroke="#fffbe6" stroke-linecap="round" opacity=".55" stroke-width=".9"></path></g><g transform="translate(30 23) rotate(58)"><path d="M0 0C6 -4.8 6 -11.2 0 -16C-6 -11.2 -6 -4.8 0 0Z" fill="currentColor"></path><path d="M0 0C6 -4.8 6 -11.2 0 -16Z" fill="#04140a" opacity=".26"></path><path d="M0 0V-14.7" fill="none" stroke="#fffbe6" stroke-linecap="round" opacity=".55" stroke-width=".9"></path></g><g transform="translate(30 19) rotate(0)"><path d="M0 0C5.5 -5.1 5.5 -11.9 0 -17C-5.5 -11.9 -5.5 -5.1 0 0Z" fill="currentColor"></path><path d="M0 0C5.5 -5.1 5.5 -11.9 0 -17Z" fill="#04140a" opacity=".26"></path><path d="M0 0V-15.6" fill="none" stroke="#fffbe6" stroke-linecap="round" opacity=".55" stroke-width=".9"></path></g>`,
  monstera: `<path d="M30 46V59" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"></path><path d="M30 49C36 56 47 53 51 45L38 40L54 39C56 34 55 29 53 25L38 31L50 19C46 11 38 6 30 3C22 6 14 11 10 19L22 31L7 25C5 29 4 34 6 39L22 40L9 45C13 53 24 56 30 49Z" fill="currentColor"></path><path d="M30 49C36 56 47 53 51 45L38 40L54 39C56 34 55 29 53 25L38 31L50 19C46 11 38 6 30 3Z" fill="#04140a" opacity=".26"></path><path d="M30 7V48M30 46L45 47M30 46L15 47M30 39L49 34M30 39L11 34M30 29L43 17M30 29L17 17" fill="none" stroke="#fffbe6" stroke-linecap="round" opacity=".55" stroke-width="1.1"></path>`,
  petal: `<path d="M30 57C13 45 3 26 12 13C18 4 25 11 30 7C36 2 48 5 51 17C54 34 43 48 30 57Z" fill="currentColor"></path><path d="M30 57C36 44 42 26 51 17C54 34 43 48 30 57Z" fill="#5a1420" opacity=".22"></path><path d="M30 57C24 48 25 38 30 32C35 38 36 48 30 57Z" fill="#5a1420" opacity=".6"></path><path d="M30 50Q27 30 29 14M30 50Q20 34 16 19M30 50Q40 34 44 17" fill="none" stroke="#fffbe6" stroke-linecap="round" opacity=".55" stroke-width="1"></path>`,
};
(function () {
  const order = ['oval', 'petal', 'curry', 'long', 'monstera', 'oval', 'petal', 'long', 'curry', 'monstera', 'oval', 'petal', 'long', 'monstera', 'curry', 'oval'];
  const greens = ['#8fae5a', '#5f9a52', '#b3c46a', '#5b957a'], petals = ['#d8512f', '#e88c7a', '#e9a13b'];
  const box = el('<div class="leaves" aria-hidden="true"></div>');
  order.forEach((kind, i) => {
    const petal = kind === 'petal';
    const leaf = el(`<svg class="leaf" viewBox="0 0 60 60">${LEAVES[kind]}</svg>`);
    leaf.style.cssText = `left:${i * 6.2 + (i * 7) % 4}%;top:${(i * 37) % 97}%;width:${(petal ? 24 : 30) + (i * 5) % 16}px;color:${petal ? petals[Math.floor(i / 5) % 3] : greens[(i * 3 + Math.floor(i / 4)) % 4]};animation-duration:${11 + (i * 4) % 9}s;animation-delay:-${(i * 5) % 13}s`;
    box.append(leaf);
  });
  document.body.append(box);
})();

// ---------- Misted glass, Garden / Dark switch and Mist slider ----------
(function () {
  const glass = document.querySelector('.glass');
  glass.prepend(...['sharp', 'mist', 'moss'].map((k) => el(`<canvas data-layer="${k}" aria-hidden="true"></canvas>`)));
  const bar = el(`<div class="controls"><span class="soft">Wipe the glass to see the garden</span><div>
    <div class="switch" role="group" aria-label="Background"><span>Background</span><div><button type="button" data-theme="garden">Garden</button><button type="button" data-theme="dark">Dark</button></div></div>
    <label>Mist <input type="range" min="0" max="100" value="92"><span class="number">92</span></label></div></div>`);
  glass.after(bar);

  const html = document.documentElement, buttons = $$('[data-theme]', bar);
  const mark = () => buttons.forEach((b) => b.setAttribute('aria-pressed', String((b.dataset.theme === 'dark') === html.classList.contains('dark'))));
  buttons.forEach((b) => b.onclick = () => {
    html.classList.toggle('dark', b.dataset.theme === 'dark');
    try { localStorage.setItem('botany-background', b.dataset.theme); } catch (e) {}
    mark();
  });
  mark();

  const range = bar.querySelector('input'), mist = glass.querySelector('[data-layer=mist]');
  const setMist = () => { mist.style.opacity = range.value / 100; bar.querySelector('.number').textContent = range.value; };
  range.oninput = setMist;
  setMist();
  garden.start();
  glass.onpointermove = (e) => garden.wipe && garden.wipe(e);
})();

// ---------- Card decks: drag, flip, Previous / Next, numbers ----------
$$('.deck').forEach((deck, d) => {
  const cards = $$('.card', deck), count = cards.length;
  if (!count) return;
  let top = 0, busy = false, hold = null, moved = false;

  // Give every card a front (photo + name) and a back (name + details)
  cards.forEach((card) => {
    const photo = card.querySelector('.photo'), name = card.querySelector('h3'), details = [...card.children].filter((c) => c !== photo && c !== name);
    const front = el('<div class="face front"></div>'), back = el('<div class="face back"></div>'), info = el('<div class="info"></div>'), turn = el('<div class="turn"></div>');
    info.append(...details);
    back.append(name.cloneNode(true), info, el('<button type="button">Flip back</button>'));
    if (photo) front.append(photo);
    front.append(name, el('<button type="button">Flip for details</button>'));
    turn.append(front, back);
    card.append(turn);
  });

  const section = deck.parentElement, panel = el(`<div class="panel">
    <p class="count" aria-live="polite"></p>
    <p class="soft">Drag the top card aside to see the next one. Click a card to flip it.</p>
    <div class="numbers">${cards.map((_, i) => `<button type="button" aria-label="Show card ${i + 1}">${i + 1}</button>`).join('')}</div>
    <div class="steps"><button type="button" class="prev">Previous</button><button type="button" class="next">Next card</button></div></div>`);
  panel.prepend(section.querySelector('h2'));
  section.classList.add('deck-section');
  if (d % 2) section.classList.add('swap');
  section.prepend(panel);
  deck.classList.add('ready');
  const numbers = $$('.numbers button', panel);

  const draw = () => {
    panel.querySelector('.count').textContent = `${top + 1}/${count}`;
    cards.forEach((card, i) => {
      const o = (i - top + count) % count, p = Math.min(o, 3), flipped = card.classList.contains('flipped');
      card.style.transform = `translate(${p * 7}%, ${p * 2.4}%) rotate(${p * 3.4}deg) scale(${1 - p * .045})`;
      card.style.zIndex = count - o;
      card.style.opacity = o > 3 ? 0 : 1;
      card.setAttribute('aria-hidden', String(o > 0));
      $$('.face', card).forEach((face) => {
        const hidden = face.classList.contains('back') !== flipped;
        face.setAttribute('aria-hidden', String(hidden));
        $$('a, button', face).forEach((b) => b.tabIndex = o || hidden ? -1 : 0);
      });
      numbers[i].setAttribute('aria-current', String(!o));
    });
  };
  const show = (i) => { if (busy || i === top) return; cards[top].classList.remove('flipped'); top = i; draw(); };
  const next = (side) => {
    if (busy || count < 2) return draw();
    const to = (top + 1) % count;
    if (stillMode.matches) return show(to);
    busy = true;
    cards[top].style.transform = `translate(${side * 135}%, -3%) rotate(${side * 16}deg)`;
    setTimeout(() => { busy = false; show(to); }, 260);
  };
  panel.querySelector('.next').onclick = () => next(1);
  panel.querySelector('.prev').onclick = () => show((top - 1 + count) % count);
  numbers.forEach((b, i) => b.onclick = () => show(i));

  cards.forEach((card, i) => {
    card.onpointerdown = (e) => { moved = false; if (!busy && e.button === 0 && i === top) hold = { x: e.clientX, y: e.clientY, dx: 0 }; };
    card.onpointermove = (e) => {
      if (!hold || i !== top) return;
      hold.dx = e.clientX - hold.x;
      if (!moved && Math.abs(hold.dx) < 7) return;
      if (!moved) { moved = true; card.classList.add('held'); card.setPointerCapture(e.pointerId); }
      card.style.transform = `translate(${hold.dx}px, ${(e.clientY - hold.y) * .25}px) rotate(${hold.dx / 18}deg)`;
    };
    card.onpointerup = card.onpointercancel = (e) => {
      const h = hold; hold = null;
      if (!h || !moved) return;
      card.classList.remove('held');
      if (e.type !== 'pointercancel' && Math.abs(h.dx) > card.offsetWidth * .28) next(Math.sign(h.dx)); else draw();
    };
    card.ondragstart = (e) => e.preventDefault();
    card.onclick = (e) => {
      if (moved) { moved = false; return; }
      if (busy || e.target.closest('a')) return;
      if (i !== top) return show(i);
      const flipped = card.classList.toggle('flipped');
      draw();
      if (e.target.closest('button')) card.querySelector(flipped ? '.back > button' : '.front > button').focus({ preventScroll: true });
    };
  });
  draw();
});

// ---------- Fieldtrip photos: click to enlarge ----------
if (document.querySelector('figure')) {
  const popup = el('<dialog class="popup" aria-label="Fieldtrip photo"><div class="big"></div><div class="row"><span></span><button type="button">Close</button></div></dialog>');
  document.body.append(popup);
  popup.onclick = (e) => { if (e.target === popup || e.target.closest('button')) popup.close(); };
  $$('figure').forEach((fig) => {
    const cap = fig.querySelector('figcaption'), row = el('<div class="row"></div>');
    cap.replaceWith(row);
    row.append(cap, el('<button type="button">Enlarge</button>'));
    fig.onclick = () => {
      popup.querySelector('.big').replaceChildren(fig.querySelector('.photo').cloneNode(true));
      popup.querySelector('span').textContent = cap.textContent;
      popup.showModal();
    };
  });
}

// ---------- Dotted words: hover, tap or Tab key ----------
$$('.tip').forEach((t) => {
  t.tabIndex = 0;
  t.append(el(`<span class="tipbox" role="tooltip"></span>`));
  t.lastChild.textContent = t.dataset.tip;
});

// ---------- Back to top ----------
(function () {
  const up = el('<button type="button" class="up" aria-label="Back to top" hidden><svg aria-hidden="true" width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M11 19V3M4 10l7-7 7 7"/></svg></button>');
  document.body.append(up);
  up.onclick = () => scrollTo({ top: 0, behavior: stillMode.matches ? 'auto' : 'smooth' });
  const check = () => up.hidden = scrollY < 300;
  addEventListener('scroll', check, { passive: true });
  check();
})();
