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
