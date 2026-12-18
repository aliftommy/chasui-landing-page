# Chasui Indonesia — Link in Bio

Situs link-in-bio Chasui Indonesia (https://chasui.info).
Dibuat dengan **Next.js 16** (App Router), **React 19**, **TypeScript**, dan **Tailwind CSS 4**.

## Menjalankan di komputer

```bash
npm install      # sekali saja
npm run dev      # buka http://localhost:3000 (berubah otomatis saat file disimpan)
npm run build    # cek sebelum push: memeriksa data & kode
```

**Mencoba di HP saat `npm run dev`:** sambungkan HP ke Wi-Fi yang sama, lalu buka alamat
**Network** yang muncul di terminal (mis. `http://192.168.110.135:3000`). Alamat jaringan lokal
`192.168.*.*` dan `10.*.*.*` sudah diizinkan di `next.config.ts` (`allowedDevOrigins`). Kalau
jaringanmu memakai alamat lain dan pohon/menu tidak berfungsi, tambahkan alamatnya di sana.

Deploy: push ke branch `main` → Vercel otomatis build & menayangkan.

---

## Mengubah isi situs (tanpa menyentuh kode)

Semua teks & link ada di folder **`data/`**. Ubah file JSON-nya, simpan, lalu push.

Kalau ada yang salah ketik, `npm run build` (dan Vercel) berhenti dengan pesan yang
menunjuk lokasinya, contoh:

```
data/links.json → menu[5] → list: "lokasi" tidak dikenal. Pilihan: maps, grabfood, gofood, shopeefood
```

> Aturan JSON: teks diapit tanda kutip `"..."`, antar-item dipisah koma, **tidak boleh**
> ada koma setelah item terakhir.

### `data/site.json` — info toko

| Bagian | Isi |
| --- | --- |
| `site.url` | alamat situs (dipakai untuk gambar preview link) |
| `site.title`, `site.description` | judul tab browser & deskripsi untuk Google |
| `site.shareTitle`, `site.shareDescription`, `site.shareImage` | tampilan saat link dibagikan (WhatsApp, Facebook) |
| `brand.name`, `brand.tagline` | judul & tagline di bawah logo |
| `brand.highlights` | teks kecil berjajar, mis. `["Fresh Brew", "Authentic Taste"]` |
| `brand.logo`, `brand.logoFull` | logo bulat & logo ukuran penuh (pop up) |
| `hours` | jam buka: `"open": "08:00"`, `"close": "23:30"`, `"utcOffset": 8` (WITA), `"zone": "WITA"` |
| `whatsapp` | daftar nomor WhatsApp, format internasional tanpa `+`/`0`: `"admin": "6285151221223"` |
| `footer.copyright` | nama setelah © tahun |

Menambah nomor WhatsApp baru: tambahkan baris, mis. `"reseller": "6281234567890"`,
lalu pakai namanya (`"reseller"`) di `data/links.json`.

### `data/links.json` — sosial media & tombol menu

Setiap item berisi `label`, `icon`, dan **tepat satu** tujuan:

| Tujuan | Contoh |
| --- | --- |
| link web | `{ "label": "Instagram", "icon": "instagram", "url": "https://www.instagram.com/chasui.id/" }` |
| chat WhatsApp | `{ "label": "Fast Order", "icon": "whatsapp", "whatsapp": "admin", "message": "Halo MinSui, ..." }` |
| buka daftar outlet | `{ "label": "GrabFood", "icon": "grab", "list": "grabfood" }` |

- `socials` = ikon kecil di bawah tagline; `menu` = tombol besar. Urutan di file = urutan di halaman.
- `message` (opsional) = pesan pembuka yang otomatis terisi di WhatsApp.
- Semua link (di sini dan di `data/outlets.json`) wajib diawali `https://`; link `http://` ditolak saat build.
- Ikon yang tersedia: `instagram`, `whatsapp`, `facebook`, `tiktok`, `threads`, `handshake`,
  `grab`, `gofood`, `shopee`, `pin`, `store`.

### `data/outlets.json` — daftar outlet

`lists` = daftar yang bisa dibuka dari menu:

| `id` | Judul | Alamat langsung |
| --- | --- | --- |
| `maps` | Store Locations | chasui.info/#lokasi |
| `grabfood` | GrabFood | chasui.info/#grabfood |
| `gofood` | GoFood | chasui.info/#gofood |
| `shopeefood` | ShopeeFood | chasui.info/#shopeefood |

`outlets` = setiap outlet **ditulis sekali** beserta link-nya di tiap daftar:

```json
{
  "name": "Dg Tata",
  "maps": "https://maps.app.goo.gl/...",
  "grabfood": "https://app.grab.com/s/...",
  "gofood": "https://gofood.link/a/...",
  "shopeefood": "https://shopee.co.id/universal-link/now-food/shop/...",
  "note": "catatan bebas, tidak ditampilkan"
}
```

- **Tambah outlet**: salin satu blok `{ ... }`, ganti nama & link-nya.
- **Outlet belum ada di satu platform**: hapus baris platform itu (contoh: Bone tidak punya `gofood`),
  maka outlet tersebut tidak muncul di daftar GoFood.
- Urutan outlet di file = urutan di setiap daftar.

### `data/scene.json` — animasi pohon & daun

| Bagian | Arti |
| --- | --- |
| `leafColors` | warna daun yang jatuh |
| `leafSize` | ukuran daun, relatif terhadap lebar gambar (`[0.024, 0.036]` ≈ 9–14 px di HP) |
| `maxLeaves` | batas daun di layar dari angin |
| `startLeaves` | jumlah daun yang sudah melayang begitu halaman dibuka |
| `idleLeafEverySeconds` | jarak antar daun yang jatuh di sela hembusan, dalam detik (makin kecil = makin rapat) |
| `gust.everySeconds` | jarak antar hembusan angin, dalam detik |
| `gust.leaves`, `gust.windLines` | jumlah daun & garis angin tiap hembusan |
| `tap.leaves` | jumlah daun yang jatuh tiap 1x pohon disentuh |
| `tap.maxLeaves` | batas total daun saat pohon disentuh berkali-kali |

Rentang ditulis `[dari, sampai]`, nilainya dipilih acak di antara keduanya.

### Gambar

- `public/assets/` = gambar yang tampil di situs (alamatnya `/assets/nama-file`).
- `foto/` = foto sumber/desain, tidak dipakai langsung oleh situs.
- Gambar hero terdiri dari 2 lapisan: `hero-base.webp` (gerai tanpa pohon) dan
  `hero-tree.webp` (pohon). Posisi pohon diatur di `src/components/hero/HeroScene.tsx`.

---

## Keamanan

Diatur di `next.config.ts`:

- **HTTPS wajib**: Vercel mengalihkan `http://` ke `https://`, dan header HSTS membuat browser
  selalu memakai HTTPS untuk situs ini (termasuk subdomain).
- **Content-Security-Policy** (hanya di build produksi): script, gambar, font & koneksi hanya dari situs
  sendiri; tidak bisa dipasang di iframe situs lain; plugin & pengiriman form ke luar diblokir.
- Header lain: `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`
  (kamera, mikrofon, lokasi, pembayaran, USB dimatikan), `Cross-Origin-Opener-Policy`.
- Header `X-Powered-By` dimatikan; source map tidak dipublikasikan.

Kalau nanti menambah layanan luar (mis. Google Analytics, Meta Pixel, embed video), domain layanan
itu perlu ditambahkan ke `contentSecurityPolicy` di `next.config.ts`, kalau tidak akan diblokir.

---

## Struktur kode

```
data/                     isi situs (JSON) — lihat di atas
public/assets/            gambar
src/app/
  layout.tsx              font, metadata (judul, preview link, ikon)
  page.tsx                susunan halaman
  globals.css             tema Tailwind: warna, font, bayangan, animasi
src/components/           komponen React (tampilan, ditulis dengan Tailwind)
  hero/HeroScene.tsx      gambar hero + pohon interaktif
  profile/LogoBadge.tsx   logo bulat + pop up
  links/                  ikon sosial media, tombol, menu & daftar outlet
  footer/                 status buka/tutup, tahun, pita motif
  ui/Icon.tsx             semua ikon SVG
src/lib/                  logika (class / OOP)
  content/                membaca & memeriksa data JSON
  scene/                  mesin animasi pohon
  ui/                     navigasi daftar & efek tombol
```

Class utama:

| Class | Tugas |
| --- | --- |
| `SiteContent` | membaca semua file `data/`, memeriksanya, dan menyediakan isinya ke halaman |
| `JsonReader`, `ContentError` | memeriksa tipe setiap nilai & membuat pesan error yang jelas |
| `MenuLink` → `UrlLink`, `WhatsAppLink`, `ListLink` | jenis-jenis tombol; `LinkFactory` memilih jenis yang tepat dari JSON |
| `WhatsAppContact`, `WhatsAppDirectory` | nomor WhatsApp & pembuat link `wa.me` |
| `OutletList`, `Outlet`, `OutletDirectory` | daftar platform & outlet beserta link-nya |
| `OpeningHours` | jam buka & cek sedang buka/tutup menurut zona waktu toko |
| `TreeScene` | mengatur animasi hero: hembusan angin, daun jatuh, pohon disentuh |
| `FallingLeaf`, `WindLine` | satu daun jatuh / satu garis angin |
| `ViewNavigator` | menghubungkan daftar outlet dengan alamat `#...` & tombol back |
| `RippleEffect` | efek riak saat tombol ditekan |
