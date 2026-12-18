/* =========================================================
   Chasui Indonesia — Link in bio
   ========================================================= */

/* ---------------------------------------------------------
   1) GANTI SEMUA LINK DI SINI
   Nomor WhatsApp pakai format internasional tanpa "+" / "0"
   di depan, contoh: 6281234567890
   --------------------------------------------------------- */
const WA_NUMBER = '6285151221223';             // nomor admin: 0851-5122-1223
const WA_PARTNERSHIP_NUMBER = '6285177049460'; // nomor partnership: 0851-7704-9460

const wa = (text, number = WA_NUMBER) =>
  `https://wa.me/${number}?text=${encodeURIComponent(text)}`;

const LINKS = {
  // Sosial media
  instagram: 'https://www.instagram.com/chasui.id/',
  whatsapp:  `https://wa.me/${WA_NUMBER}`,
  facebook:  'https://www.facebook.com/share/1AomTUGj15/',
  tiktok:    'https://www.tiktok.com/@chasui.indonesia',
  threads:   'https://www.threads.com/@chasui.id',

  // Tombol utama
  fastOrder:     wa('Halo MinSui, saya mau pesan (Fast Order / Big Order).'),
  partnership:   wa('Halo MinSui, saya tertarik dengan program Partnership.', WA_PARTNERSHIP_NUMBER),

  // Lokasi store (Google Maps)
  dgTata:          'https://maps.app.goo.gl/QfZwnhtwASc6s4Fh7',
  tamalate:        'https://maps.app.goo.gl/Zed75F3jCdBm2men6',
  opuDaengRisadju: 'https://maps.app.goo.gl/oxQL4kfMrDxFpcmL8',
  agusSalim:       'https://maps.app.goo.gl/QjRjR3H8zmtJP6Sg6',
  pajjaiang:       'https://maps.app.goo.gl/ZxPSs1o5w7pE9po16',
  uripSumoharjo:   'https://maps.app.goo.gl/GGaWWrjU9SBz5Y648',
  goaRia:          'https://maps.app.goo.gl/T3vZ7Wt1WzQMRKWf6',
  bone:            'https://maps.app.goo.gl/AfzbVfasbUAQtT2VA',

  // Outlet di GrabFood
  grabDgTata:          'https://app.grab.com/s/cP4bWBph',
  grabTamalate:        'https://app.grab.com/s/XNcyNcld',
  grabOpuDaengRisadju: 'https://app.grab.com/s/ndHjU7cY',
  grabAgusSalim:       'https://app.grab.com/s/Uez48EzR',
  grabPajjaiang:       'https://app.grab.com/s/PmwoUlb6',
  grabUripSumoharjo:   'https://app.grab.com/s/7fofLz2S',
  grabGoaRia:          'https://app.grab.com/s/b9YOnYGQ',   // "Goaria Sudiang" di Grab
  grabBone:            'https://app.grab.com/s/ePk3516R',

  // Outlet di GoFood
  goDgTata:          'https://gofood.link/a/TLsDHbU',
  goTamalate:        'https://gofood.link/a/V7wZ44S',
  goOpuDaengRisadju: 'https://gofood.link/a/UpgiYCh',     // "Opu Dg Risadju" di GoFood
  goAgusSalim:       'https://gofood.link/a/Vj3m6GQ',
  goPajjaiang:       'https://gofood.link/a/UpgiYFf',
  goUripSumoharjo:   'https://gofood.link/a/Vis9Gd9',
  goGoaRia:          'https://gofood.link/a/V7xwVVb',     // "Goa Ria Sudiang" di GoFood

  // Outlet di ShopeeFood
  shopeeDgTata:          'https://shopee.co.id/universal-link/now-food/shop/23356383?deep_and_deferred=1',
  shopeeTamalate:        'https://shopee.co.id/universal-link/now-food/shop/23844359?deep_and_deferred=1',
  shopeeOpuDaengRisadju: 'https://shopee.co.id/universal-link/now-food/shop/23506959?deep_and_deferred=1',
  shopeeAgusSalim:       'https://shopee.co.id/universal-link/now-food/shop/24357638?deep_and_deferred=1',
  shopeePajjaiang:       'https://shopee.co.id/universal-link/now-food/shop/23506956?deep_and_deferred=1',
  shopeeUripSumoharjo:   'https://shopee.co.id/universal-link/now-food/shop/24282110?deep_and_deferred=1',
  shopeeGoaRia:          'https://shopee.co.id/universal-link/now-food/shop/24159520?deep_and_deferred=1',
  shopeeBone:            'https://shopee.co.id/universal-link/now-food/shop/24364057?deep_and_deferred=1',
};

/* Jam operasional (WITA = UTC+8) */
const HOURS = { open: '08:00', close: '23:30', utcOffset: 8, zone: 'WITA' };

/* --------------------------------------------------------- */

document.addEventListener('DOMContentLoaded', () => {
  applyLinks();
  initReveal();
  initRipple();
  initViews();
  initLightbox();
  initStatus();
  initScene();

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
});

/* Pasang link dari LINKS ke setiap elemen [data-link] */
function applyLinks() {
  document.querySelectorAll('[data-link]').forEach((el) => {
    const url = LINKS[el.dataset.link];
    if (!url) return;
    el.href = url;
    el.target = '_blank';
    el.rel = 'noopener noreferrer';
  });
}

/* Animasi muncul berurutan */
function initReveal() {
  const items = document.querySelectorAll('.reveal');
  items.forEach((el, i) => el.style.setProperty('--i', i));
  requestAnimationFrame(() => {
    requestAnimationFrame(() => items.forEach((el) => el.classList.add('is-in')));
  });
}

/* Efek riak saat tombol ditekan */
function initRipple() {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) return;

  document.querySelectorAll('.btn').forEach((btn) => {
    btn.addEventListener('pointerdown', (e) => {
      const rect = btn.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height) * 2;
      const dot = document.createElement('span');
      dot.className = 'ripple';
      dot.style.width = dot.style.height = `${size}px`;
      dot.style.left = `${e.clientX - rect.left - size / 2}px`;
      dot.style.top = `${e.clientY - rect.top - size / 2}px`;
      btn.appendChild(dot);
      dot.addEventListener('animationend', () => dot.remove());
    });
  });
}

/* Tombol yang membuka daftar (Store Locations, GrabFood):
   klik = menu utama berganti dengan daftar tombol (bukan dropdown).
   Tombol ‹ di halaman & tombol "back" HP sama-sama kembali ke menu.
   Link langsung: .../#lokasi atau .../#grabfood membuka daftarnya. */
function initViews() {
  const views = document.querySelector('.views');
  if (!views) return;

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const sections = Array.from(views.querySelectorAll('.view'));
  const byName = (name) => sections.find((v) => v.dataset.view === name);
  let current = 'main';

  const nameFromHash = () => {
    const id = decodeURIComponent(location.hash.slice(1));
    const v = id && sections.find((s) => s.id === id && s.dataset.view !== 'main');
    return v ? v.dataset.view : 'main';
  };

  const show = (name, { focus = false } = {}) => {
    const previous = current;
    sections.forEach((v) => {
      const active = v.dataset.view === name;
      if (active && !v.classList.contains('is-active') && !reduce) {
        v.classList.add('is-entering');
        v.addEventListener('animationend', () => v.classList.remove('is-entering'), { once: true });
      }
      v.classList.toggle('is-active', active);
    });
    current = name;

    // pastikan bagian atas daftar terlihat di layar
    const top = views.getBoundingClientRect().top;
    if (top < 0 || top > window.innerHeight * 0.75) {
      window.scrollTo({ top: window.scrollY + top - 16, behavior: reduce ? 'auto' : 'smooth' });
    }

    if (focus) {
      const target = name === 'main'
        ? document.querySelector(`[data-view-open="${previous}"]`)
        : byName(name)?.querySelector('.view__title');
      if (target) target.focus({ preventScroll: true });
    }
  };

  document.querySelectorAll('[data-view-open]').forEach((el) => {
    el.addEventListener('click', (e) => {
      const target = byName(el.dataset.viewOpen);
      if (!target) return;
      e.preventDefault();
      history.pushState({ view: target.dataset.view }, '', `#${target.id}`);
      show(target.dataset.view, { focus: true });
    });
  });

  document.querySelectorAll('[data-view-back]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      if (history.state && history.state.view && history.state.view !== 'main') {
        history.back();            // sinkron dengan tombol back browser
      } else {
        history.replaceState(null, '', location.pathname + location.search);
        show('main', { focus: true });
      }
    });
  });

  window.addEventListener('popstate', () => show(nameFromHash(), { focus: true }));

  const initial = nameFromHash();
  if (initial !== 'main') show(initial);
}
/* Pop up gambar asli saat gambar / logo diklik.
   Tanpa JS (atau browser lama) link tetap membuka gambar langsung. */
function initLightbox() {
  const dlg = document.getElementById('lightbox');
  if (!dlg || typeof dlg.showModal !== 'function') return;

  const img = dlg.querySelector('.lightbox__img');
  const root = document.documentElement;

  img.addEventListener('load', () => img.classList.add('is-loaded'));

  document.querySelectorAll('[data-lightbox]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      img.classList.remove('is-loaded');
      img.alt = link.querySelector('img')?.alt || '';
      img.src = link.getAttribute('href');
      if (img.complete && img.naturalWidth) img.classList.add('is-loaded');
      dlg.showModal();
      root.classList.add('lightbox-open');
    });
  });

  const close = () => {
    root.classList.remove('lightbox-open');
    if (dlg.open) dlg.close();
  };

  // klik di mana saja selain gambar (latar / tombol X) = tutup
  dlg.addEventListener('click', (e) => {
    if (e.target !== img) close();
  });

  // tombol Esc / tombol kembali menutup lewat event 'close'
  dlg.addEventListener('close', () => root.classList.remove('lightbox-open'));
}

/* Teks selalu "Open Daily · 08.00 – 23.30 WITA".
   Titik hijau berdenyut = sedang buka, titik oranye = sedang tutup. */
function initStatus() {
  const box = document.getElementById('status');
  if (!box) return;
  const text = box.querySelector('.status__text');
  const state = box.querySelector('.status__state');   // hanya untuk pembaca layar

  const toMin = (hhmm) => {
    const [h, m] = hhmm.split(':').map(Number);
    return h * 60 + m;
  };
  const label = (hhmm) => hhmm.replace(':', '.');

  const openMin = toMin(HOURS.open);
  const closeMin = toMin(HOURS.close);
  const range = `${label(HOURS.open)} – ${label(HOURS.close)} ${HOURS.zone}`;

  const update = () => {
    const now = new Date();
    const mins =
      (now.getUTCHours() * 60 + now.getUTCMinutes() + HOURS.utcOffset * 60) % 1440;
    const isOpen = mins >= openMin && mins < closeMin;

    box.classList.toggle('is-open', isOpen);
    text.textContent = `Open Daily · ${range}`;
    if (state) state.textContent = isOpen ? 'Sedang buka. ' : 'Sedang tutup. ';
  };

  update();
  setInterval(update, 60 * 1000);
}

/* Pohon di gambar hero bergoyang tertiup angin, daun berjatuhan
   terbawa angin ke kiri, dan sesekali ada garis hembusan angin.
   Pohon bisa disentuh: tiap sentuhan pohon bergetar dan daun
   berjatuhan lebih banyak dari titik yang disentuh.
   Pohon = lapisan terpisah (assets/hero-tree.webp) di atas
   assets/hero-base.webp. Mati otomatis kalau pengguna memilih
   "kurangi gerakan", dan berhenti saat hero tidak terlihat. */
function initScene() {
  const scene = document.querySelector('.scene');
  if (!scene || typeof scene.animate !== 'function') return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const treeBtn = scene.querySelector('.scene__tree');
  const shaker = scene.querySelector('.scene__shake');
  const tree = scene.querySelector('.scene__tree img');
  const leaves = scene.querySelector('.scene__leaves');
  const wind = scene.querySelector('.scene__wind');
  if (!treeBtn || !shaker || !tree || !leaves || !wind) return;

  const NS = 'http://www.w3.org/2000/svg';
  const LEAF_COLORS = ['#9C7B33', '#B09050', '#8C6B2C', '#C4A468'];
  const MAX_LEAVES = 18;       // daun dari angin
  const MAX_TAP_LEAVES = 45;   // batas total saat pohon disentuh berkali-kali
  const TAP_LEAVES = [8, 11];  // jumlah daun tiap 1x sentuh
  const rand = (a, b) => a + Math.random() * (b - a);
  const pick = (list) => list[Math.floor(Math.random() * list.length)];
  const clamp = (v, min, max) => Math.min(max, Math.max(min, v));

  let inView = true;
  const running = () => inView && !document.hidden;

  /* Satu daun: lepas dari tajuk pohon yang terlihat, terdorong angin
     ke kiri sambil berayun & berputar, lalu hilang di bawah.
     from = titik yang disentuh: daun lepas di sekitar titik itu
     dan sedikit terlempar ke atas karena guncangan. */
  function dropLeaf(force = 1, from = null) {
    if (leaves.childElementCount >= (from ? MAX_TAP_LEAVES : MAX_LEAVES)) return;
    const W = scene.clientWidth;
    const H = scene.clientHeight;
    if (!W || !H) return;

    const size = W * rand(0.024, 0.036);
    const cx = from ? clamp(from.x + W * rand(-0.1, 0.1), W * 0.52, W * 0.98) : W * rand(0.56, 0.96);
    const cy = from ? clamp(from.y + H * rand(-0.04, 0.04), H * 0.505, H * 0.65) : H * rand(0.52, 0.63);
    const x0 = cx - size / 2;
    const y0 = cy - size / 2;
    const hop = from ? H * rand(0.006, 0.016) : 0;
    const fadeIn = from ? 0 : 0.06;   // daun yang disentuh langsung terlihat
    const drift = -W * rand(0.22, 0.42) * force;   // ke kiri
    const fall = H * rand(0.94, 1.0) - y0;
    const sway = W * rand(0.015, 0.035);
    const swings = rand(1.2, 2.6);
    const flips = rand(1.5, 3.5);
    const spin = (Math.random() < 0.5 ? -1 : 1) * rand(160, 420);
    const r0 = rand(0, 360);
    const ph = rand(0, Math.PI * 2);

    const leaf = document.createElementNS(NS, 'svg');
    leaf.setAttribute('class', 'leaf');
    leaf.setAttribute('viewBox', '0 0 24 24');
    leaf.style.width = `${size}px`;
    leaf.style.height = `${size}px`;
    leaf.style.color = pick(LEAF_COLORS);
    const use = document.createElementNS(NS, 'use');
    use.setAttribute('href', '#i-leaf');
    leaf.appendChild(use);
    leaves.appendChild(leaf);

    const frames = [];
    const steps = 28;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const swing = Math.sin(t * Math.PI * 2 * swings + ph);
      const x = x0 + drift * (1 - Math.pow(1 - t, 1.8)) + sway * swing;
      const y = y0 + fall * Math.pow(t, 1.15) - sway * 0.3 * swing * swing -
        hop * Math.sin(Math.min(t / 0.14, 1) * Math.PI);
      const rot = r0 + spin * t + 28 * swing;
      let flip = Math.cos(t * Math.PI * flips + ph);       // daun terbalik-balik
      if (Math.abs(flip) < 0.18) flip = flip < 0 ? -0.18 : 0.18;
      const opacity = t < fadeIn ? t / fadeIn : t > 0.86 ? (1 - t) / 0.14 : 1;
      frames.push({
        transform: `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) rotate(${rot.toFixed(1)}deg) scale(1, ${flip.toFixed(3)})`,
        opacity: +opacity.toFixed(3),
      });
    }

    const duration = from ? rand(4500, 7000) : rand(5500, 8500);
    const anim = leaf.animate(frames, { duration, fill: 'both' });
    anim.onfinish = () => leaf.remove();
  }

  /* Satu garis angin bergelombang (kadang dengan ikal di ujung),
     meluncur dari kanan ke kiri. Satuan = viewBox 720x1280. */
  function windLine(delay) {
    const y = rand(655, 780);          // langit di atas gerai
    const x0 = rand(700, 780);
    const seg = rand(90, 150);
    const a = rand(8, 18) * (Math.random() < 0.5 ? -1 : 1);
    let d =
      `M${x0.toFixed(0)} ${y.toFixed(0)}` +
      ` c${-seg * 0.35} ${-a} ${-seg * 0.65} ${-a} ${-seg} 0` +
      ` s${-seg * 0.65} ${a} ${-seg} 0` +
      ` s${-seg * 0.65} ${-a} ${-seg} 0`;
    if (Math.random() < 0.5) {
      const k = rand(0.8, 1.3);          // ikal ke atas
      const c = (dx, dy) => `${(dx * Math.abs(k)).toFixed(1)} ${(dy * k).toFixed(1)}`;
      d += ` c${c(-12, 0)} ${c(-22, -6)} ${c(-22, -14)}` +
           ` c${c(0, -7)} ${c(6, -11)} ${c(11, -10)}` +
           ` c${c(6, 1)} ${c(7, 9)} ${c(1, 11)}`;
    }

    const path = document.createElementNS(NS, 'path');
    path.setAttribute('d', d);
    path.setAttribute('pathLength', '100');
    wind.appendChild(path);

    const anim = path.animate(
      [
        { strokeDashoffset: '24', opacity: 0 },
        { strokeDashoffset: '-0.8', opacity: 1, offset: 0.2 },
        { strokeDashoffset: '-62.8', opacity: 1, offset: 0.7 },
        { strokeDashoffset: '-100', opacity: 0 },
      ],
      { duration: rand(1600, 2200), delay, easing: 'cubic-bezier(.35, .1, .45, 1)', fill: 'both' }
    );
    anim.onfinish = () => path.remove();
  }

  /* Hembusan angin: pohon terdorong lalu memantul kembali,
     2–3 garis angin, dan beberapa daun ikut lepas. */
  function gust() {
    const p = rand(0.8, 1.25);
    const deg = (v) => `rotate(${(v * p).toFixed(2)}deg)`;
    tree.animate(
      [
        { transform: 'rotate(0deg)' },
        { transform: deg(-1.5), offset: 0.22 },
        { transform: deg(-0.8), offset: 0.4 },
        { transform: deg(-1.3), offset: 0.55 },
        { transform: deg(0.45), offset: 0.78 },
        { transform: 'rotate(0deg)' },
      ],
      { duration: 3400, easing: 'ease-in-out' }
    );

    const lines = 2 + (Math.random() < 0.5 ? 1 : 0);
    for (let i = 0; i < lines; i++) windLine(i * rand(250, 450));

    const count = 4 + Math.floor(Math.random() * 3);   // 4–6 daun
    for (let i = 0; i < count; i++) {
      setTimeout(() => running() && dropLeaf(rand(1, 1.3)), 200 + i * rand(200, 400));
    }
  }

  /* Getaran cepat tiap kali pohon disentuh. composite 'add' =
     sentuhan beruntun saling menumpuk, tidak memotong getaran sebelumnya. */
  function shakeTree() {
    const p = rand(0.9, 1.15);
    const keys = [0, -2.2, 1.9, -1.5, 1.1, -0.7, 0.4, -0.15, 0];
    shaker.animate(
      keys.map((v) => ({ transform: `rotate(${(v * p).toFixed(2)}deg)` })),
      { duration: 650, easing: 'ease-out', composite: 'add' }
    );
  }

  // pohon bisa disentuh (juga lewat keyboard: Tab lalu Enter / Spasi)
  treeBtn.removeAttribute('aria-hidden');
  treeBtn.removeAttribute('tabindex');
  scene.classList.add('is-interactive');

  treeBtn.addEventListener('click', (e) => {
    const r = scene.getBoundingClientRect();
    const from = e.detail > 0
      ? { x: e.clientX - r.left, y: e.clientY - r.top }               // titik yang disentuh
      : { x: r.width * rand(0.62, 0.9), y: r.height * rand(0.53, 0.6) }; // keyboard
    shakeTree();
    const count = TAP_LEAVES[0] + Math.floor(Math.random() * (TAP_LEAVES[1] - TAP_LEAVES[0] + 1));
    for (let i = 0; i < count; i++) {
      setTimeout(() => dropLeaf(rand(0.4, 0.8), from), i * rand(30, 70));
    }
  });

  // jadwal: hembusan tiap 6,5–10 detik, di sela-selanya sesekali satu daun jatuh
  let nextGust = performance.now() + 1500;
  const tick = () => {
    if (running()) {
      const now = performance.now();
      if (now >= nextGust) {
        gust();
        nextGust = now + rand(6500, 10000);
      } else if (Math.random() < 0.62) {
        dropLeaf(rand(0.6, 0.85));
      }
    }
    setTimeout(tick, rand(1400, 2600));
  };
  setTimeout(tick, 600);

  // berhenti saat hero tidak terlihat (hemat baterai)
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      scene.classList.toggle('is-paused', !inView);
    }).observe(scene.closest('.hero') || scene);
  }
}
