# 01 — WORKORDER TEKNIS: temankita.id

| Field | Isi |
|---|---|
| Executor | agent `infrabot` |
| Basis | `00-HANDOFF.md`, `02-SPESIFIKASI-HALAMAN.md`, `03-UIUX.md` |
| Prinsip | Satu task = satu commit. Bukti wajib `evidence/<ID>-verify.txt`. Status hanya boleh DONE setelah verifikasi live |
| Deploy | repo `landing-temankita` → `docker compose up -d` (port `8090`) → verifikasi `curl` |

---

## A. Fondasi (kerjakan dulu, semuanya)

### A1 · Struktur halaman & routing `.html`

**Temuan:** `nginx/default.conf` saat ini `try_files $uri $uri/ =404;` — **belum** mendukung `$uri.html`. Tanpa ini, `/layanan/cctv` akan 404 kalau filenya `layanan/cctv.html`.

**Langkah:**
1. Ubah `location /` menjadi:
   ```nginx
   location / {
       try_files $uri $uri.html $uri/ =404;
   }
   ```
2. Pastikan URL tanpa ekstensi dan tanpa trailing slash (canonical, sitemap, internal link).
3. `/path/` → 301 ke `/path` untuk semua path yang punya padanan `.html`.
4. `/index.html` dan `/index` → 301 `/`.

**Acceptance:**
```powershell
foreach($p in @("/","/layanan/cctv","/layanan/cctv/","/index")){ "{0,-24} {1}" -f $p,(curl.exe -s -o NUL -w "%{http_code}" "http://127.0.0.1:8090$p") }
# target: 200, 200, 301, 301
```

### A2 · Header keamanan + HSTS + kompresi

**Temuan:** `default.conf` belum memuat HSTS dan Permissions-Policy; Brotli tidak tersedia (image nginx unprivileged → pakai gzip level 6, sudah ada).

**Langkah:** tambahkan pada `server` block:
```nginx
add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;
add_header Permissions-Policy "camera=(), microphone=(), geolocation=()" always;
```
(Jangan tambahkan `preload` tanpa persetujuan tertulis pemilik.)

**Acceptance:** `curl -I https://temankita.id/` memuat `strict-transport-security`, `x-content-type-options`, `referrer-policy`, `x-frame-options`, `permissions-policy`.

### A3 · Head standar per halaman

Wajib ada di **setiap** halaman:
`<title>`, `meta description`, `link rel=canonical`, `og:title/description/image/url/type`, `twitter:card`, `meta robots`, `lang="id"`, `theme-color`, `meta viewport`.

**Acceptance:** skrip audit 11 halaman → 0 halaman tanpa salah satu tag.

### A4 · `data-cta` / `data-service` / `data-location`

**Temuan:** live = **0** atribut `data-cta`. Tanpa ini, semua klik tidak terukur.

**Langkah:** pasang pada setiap CTA WA/telp/form sesuai enum `02` §Aturan lintas halaman. Tambahkan `assets/tracking.js` (salin pola dari repo videotron, sesuaikan enum) **tetapi jangan ditautkan** sampai GTM ada (T-IN-4), karena `dataLayer.push` tanpa GTM tidak mengirim apa pun.

**Acceptance:**
```powershell
$h=(Invoke-WebRequest "https://temankita.id/" -UseBasicParsing).Content
([regex]::Matches($h,'data-cta=')).Count          # target >=2
([regex]::Matches($h,'data-service=')).Count      # target >=2
```

### A5 · `<main>`, navbar, footer, breadcrumb

- 1 `<main id="main">` per halaman; `<header>`/`<nav aria-label>`/`<footer>`.
- Navbar dengan **`Layanan ▾`** (`<details>`), bukan anchor `/#layanan`; `aria-current="page"` pada item aktif.
- Footer identik di semua halaman (1 komponen).
- Breadcrumb `BreadcrumbList` di semua halaman kecuali `/`.

**Acceptance:** `main=1` di 11 halaman; `aria-current` tepat 1 per halaman (kecuali `/`); footer hash sama di semua halaman.

### A6 · CSS: tabel, fokus, motion, paragraf

**Temuan:** `style.css` + `extra.css` **tidak punya** aturan `table` (0), `:focus` (0), `prefers-reduced-motion` (0), dan `p{color:var(--muted)}` global.

**Langkah:** tambahkan ke `extra.css`:
```css
/* tabel */
.table-wrap{overflow-x:auto;-webkit-overflow-scrolling:touch;margin:1.2rem 0}
.table-wrap table{width:100%;border-collapse:collapse;font-size:.92rem}
.table-wrap th,.table-wrap td{padding:.6rem .7rem;border-bottom:1px solid var(--line);text-align:left;vertical-align:top}
.table-wrap th{font-weight:700;color:var(--text);background:var(--surface-2);white-space:nowrap}
@media(max-width:640px){.table-wrap th,.table-wrap td{padding:.5rem}.table-wrap table{font-size:.85rem}}

/* fokus */
:focus-visible{outline:2px solid var(--brand);outline-offset:2px;border-radius:6px}

/* motion */
@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}

/* hierarki teks: paragraf utama bukan muted */
p{color:var(--text);font-size:1rem}
.muted,.section__head p,.note p,figcaption{color:var(--muted)}
```

**Acceptance:** `table` ≥5 aturan; `focus-visible` ≥1; `prefers-reduced-motion` ≥1; `p{...color:var(--text)}` ada.

### A7 · Sitemap + robots

- `sitemap.xml`: hanya URL 200 + canonical, `lastmod` jujur, ekstensi `image:image` untuk foto yang tampil.
- `robots.txt`: `Allow: /` + baris `Sitemap:`.
- Halaman `noindex` **tidak** dimasukkan sitemap dan tidak ditautkan dari navbar/footer.

**Acceptance:** jumlah `<loc>` = jumlah halaman indexable; setiap `<loc>` 200.

---

## B. Halaman (urutan = kekuatan permintaan, `00` §4)

| ID | Halaman | Butuh | Acceptance minimum |
|---|---|---|---|
| **B1** | `/` | — | H1 tanpa kata "Videotron"; 6 kartu layanan; 1 link keluar videotron; schema `Organization`+`WebSite`; CTA hero |
| **B2** | `/layanan/cctv` | T-IN-1 (merek), T-IN-2 (foto) | 10 blok `02` §B2; tabel `table-wrap`; `Service`+`FAQPage`+`BreadcrumbList`; 2 link internal |
| **B3** | `/layanan/live-streaming` | T-IN-6 (platform) | 8 blok; 3 paket tanpa harga angka; FAQ 5 |
| **B4** | `/layanan/video-content` | T-IN-2 | 8 blok; H2 konten videotron + 1 link keluar; FAQ 5 |
| **B5** | `/layanan/jaringan` | — | 8 blok; H2 Mikrotik tanpa skrip tutorial; FAQ 5 |
| **B6** | `/layanan/server` | — | 8 blok; batas layanan jelas; FAQ 5; **tanpa** keyword game server |
| **B7** | `/layanan/multimedia-event` | T-IN-2 | 7 blok; tabel susunan tim; FAQ 4 |
| **B8** | `/portofolio` | T-IN-2, T-IN-5 | grid + filter; `noindex` bila <3 pekerjaan |
| **B9** | `/tentang` | T-IN-3 | `AboutPage`+`Organization`; tanpa klaim sertifikasi |
| **B10** | `/kontak` | T-IN-3 | form ≤5 field berlabel; `ContactPage`+`ContactPoint`; **bukan** LocalBusiness |
| **B11** | `/area-layanan` | — | 9 kota H3; tanpa halaman kota |

**Aturan build:** satu halaman = satu commit. Jangan mulai halaman berikutnya sebelum acceptance halaman sebelumnya lulus.

---

## C. Aset

| ID | Task | Acceptance |
|---|---|---|
| **C1** | Struktur aset `site/assets/layanan/<slug>/` + `site/assets/portofolio/<slug>/` | nama lowercase-hyphen; 3 ukuran (1600/1200/600) + OG 1200×630 |
| **C2** | Konversi ke WebP q80, strip EXIF GPS, ≤250 KB | 0 file >250 KB; 0 nama berspasi |
| **C3** | OG per halaman (11 kartu) | semua 1200×630, ≤200 KB, bukan logo |
| **C4** | Paket foto GBP 10 file | ≤1 MB, nama deskriptif |

---

## D. Verifikasi

| ID | Task | Acceptance |
|---|---|---|
| **D1** | QA gate 1 URL per template | tabel: status, robots, canonical, H1, jumlah JSON-LD, link 404, klaim terlarang |
| **D2** | Lighthouse mobile 360px | LCP ≤2,5 s, CLS ≤0,1, INP ≤200 ms |
| **D3** | Cek WCAG cepat (`03` §7) | kontras ≥4,5:1, target ≥24px, fokus terlihat, label form ada |
| **D4** | Cek kanibalisasi lintas domain | `site:temankita.id videotron` → 0 halaman; title/H1 bebas "Videotron" |

---

## Urutan eksekusi yang disarankan

```
A1 → A2 → A3 → A6  (fondasi teknis, tidak terlihat pengunjung tapi menentukan)
→ B1 (beranda holding)
→ B2 cctv → B3 live-streaming → B4 video → B5 jaringan → B6 server → B7 multimedia
→ B10 kontak → B9 tentang → B11 area → B8 portofolio (butuh foto)
→ A4 (data-cta) → A5 (navbar/footer/breadcrumb) bila belum, → A7 sitemap
→ D1–D4
```

Alasan A6 lebih dulu: tabel dipakai di 4 halaman (CCTV, multimedia, jaringan, server). Kalau CSS tabel belum ada, keempat halaman itu akan tampil mentah dan harus diperbaiki dua kali.

---

## Larangan (berlaku di semua task)

1. Jangan menulis "Videotron" di title/H1 halaman mana pun di domain ini.
2. Jangan membuat halaman videotron, halaman kota, halaman merek, halaman sewa/rental.
3. Jangan memakai `LocalBusiness`.
4. Jangan mengarang merek, jumlah proyek, sertifikasi, harga, atau testimoni.
5. Jangan memasang `tracking.js` sebelum GTM ada.
6. Jangan menaruh placeholder terlihat ("menyusul", "TBD") di halaman `index`.
