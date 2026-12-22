# STATUS — temankita.id

| Field | Isi |
|---|---|
| Repo | `C:\Users\cafs-dev-02\Documents\temankita` → `github.com/syehfudin/landing-temankita` |
| Deploy | `vm-landing` (`~/SourceCode/landing-temankita`), container `landing-temankita-web`, port `8090` → `8080` |
| Commit ter-deploy | `2b80599` (2026-12-22 15:11 WIB) |
| Terakhir diperbarui | 2026-12-22 15:12 WIB |
| Verifikasi live | `https://temankita.id` — 10 URL 200, redirect relatif, 0 loop |
| Dokumen acuan | `00-HANDOFF.md`, `01-WORKORDER-TEKNIS.md`, `02-SPESIFIKASI-HALAMAN.md`, `03-UIUX.md` |

Status hanya boleh DONE setelah verifikasi **live** tersimpan di `evidence/<ID>-verify.txt`.

---

## Task A — Fondasi

| ID | Task | Status | Bukti |
|---|---|---|---|
| A1 | Routing `$uri.html` + 301 `/path/` → `/path` + `/index(.html)` → `/` | DONE (live) | `evidence/A1-verify.txt` |
| A2 | HSTS, CSP, Permissions-Policy, header keamanan | DONE (live) | `evidence/A2-verify.txt` |
| A3 | Head standar (title, meta, canonical, OG, robots, theme) di semua halaman | DONE | `evidence/A3-verify.txt` |
| A4 | `data-cta` / `data-service` / `data-location` | DONE (live, 5/5/5 di beranda; tanpa `tracking.js` sampai T-IN-4) | `evidence/A4-verify.txt` |
| A5 | `<main>`, navbar dropdown, `aria-current`, footer identik, breadcrumb | DONE | `evidence/A5-verify.txt` |
| A6 | CSS tabel, `:focus-visible`, `prefers-reduced-motion`, paragraf `--text` | DONE | `evidence/A6-verify.txt` |
| A7 | Sitemap 10 URL + robots | DONE (live, 10 `<loc>`) | `evidence/A7-verify.txt` |

## Task B — Halaman

| ID | Halaman | Status | Catatan |
|---|---|---|---|
| B1 | `/` | DONE | Title/H1 bebas "Videotron"; satu blok unit Videotron + 1 link keluar |
| B2 | `/layanan/cctv` | DONE | Tabel perangkat tanpa kolom merek (T-IN-1); blok bukti disembunyikan |
| B3 | `/layanan/live-streaming` | DONE | 3 paket tanpa harga angka; platform menunggu T-IN-6 |
| B4 | `/layanan/video-content` | DONE | **Title diganti** `Jasa Video Company Profile & Konten Layar LED` (lihat deviasi di bawah) |
| B5 | `/layanan/jaringan` | DONE | Mikrotik tanpa skrip tutorial |
| B6 | `/layanan/server` | DONE | Tanpa keyword game server; batas layanan ditulis |
| B7 | `/layanan/multimedia-event` | DONE | Tabel susunan tim; FAQ 4 |
| B8 | `/portofolio` | BLOCKED | Butuh T-IN-2 (foto) dan T-IN-5 (izin); tidak dibangun & tidak ditautkan (A7) |
| B9 | `/tentang` | DONE | Tanpa klaim sertifikasi; NAP menunggu T-IN-3 |
| B10 | `/kontak` | DONE | Form 4 field → menyusun pesan WhatsApp; alamat/jam menunggu T-IN-3 |
| B11 | `/area-layanan` | DONE | 9 kota H3, tanpa halaman kota |

## Task C / D

| ID | Task | Status |
|---|---|---|
| C1 | Struktur aset `assets/layanan/*`, `assets/portofolio/*` | BLOCKED — menunggu T-IN-2 |
| C2 | Konversi foto ke WebP + strip EXIF | BLOCKED — menunggu T-IN-2 |
| C3 | 11 kartu OG 1200×630 + `og:image`/`twitter:image` per halaman | DONE (live) — `evidence/C3-verify.txt`. Kartu dibuat dari judul/eyebrow (bukan foto); `/assets/logo.png` tidak diubah |
| C4 | Paket foto GBP | BLOCKED — menunggu T-IN-2 |
| D1 | QA gate 1 URL per template | DONE (live) — `evidence/D1-verify.txt` |
| D2 | Lighthouse mobile 360px (1 URL per template) | DONE — `evidence/D2-verify.txt`; LCP 1.6–1.9 s, CLS 0, skor 97–100. Template 404 diukur via salinan lokal 200 karena Lighthouse menolak status 404 |
| D3 | Cek WCAG cepat | DONE sebagian (fokus, label, heading, lang) |
| D4 | Kanibalisasi lintas domain | DONE — title/H1 bebas "Videotron" (`evidence/D4-verify.txt`) |

---

## Deviasi dari `02-SPESIFIKASI-HALAMAN.md` (disengaja, alasannya tertulis)

1. **B4 title** — `02` memberi `Jasa Video Company Profile & Konten Videotron`, sedangkan `01` §Larangan #1 dan `00` §5.1 melarang kata "Videotron" di title/H1. Larangan yang menang. Judul menjadi `Jasa Video Company Profile & Konten Layar LED`; kata "videotron" tetap muncul di isi sebagai konteks materi tayang.
2. **Breadcrumb** — item aktif tidak memakai `aria-current="page"` agar gate A5 ("tepat 1 per halaman") tetap terpenuhi; item terakhir tidak berupa link.
3. **B8 portofolio** — tidak dibangun dan tidak ada di navbar/footer karena `01` A7 melarang menautkan halaman `noindex`.

## Blocker input (dari `00` §6)

| ID | Dibutuhkan | Membuka |
|---|---|---|
| T-IN-1 | Merek CCTV yang benar-benar tersedia | kolom merek di `/layanan/cctv` |
| T-IN-2 | Foto pekerjaan asli | blok bukti semua halaman, `/portofolio`, C1–C4 |
| T-IN-3 | Alamat/entitas legal + jam operasional | NAP di `/tentang`, `/kontak` |
| T-IN-4 | GTM/GA4 | `tracking.js` (belum ditautkan) |
| T-IN-5 | Izin klien | `/portofolio` |
| T-IN-6 | Platform live streaming | detail `/layanan/live-streaming` |

## Insiden 2026-12-22 — redirect `:8080` dan halaman tidak bisa diakses

| Field | Isi |
|---|---|
| Gejala | `https://temankita.id/` → `301 http://temankita.id:8080/` (tidak bisa diakses) |
| Penyebab 1 | `location = /index.html { return 301 /; }` juga menangkap internal redirect dari `index index.html` saat request `/` → loop 301 |
| Penyebab 2 | `return 301` menghasilkan URL absolut memakai port internal container (`8080`) karena `absolute_redirect`/`port_in_redirect` default `on` |
| Perbaikan | Guard `$request_uri` pada `/index.html` (commit `5431e53`) + `absolute_redirect off; port_in_redirect off;` (commit `2b80599`) |
| Penerapan | `vm-landing`: `git pull --ff-only` → `nginx -t` OK → restart container (file bind-mount tunggal berganti inode) |
| Konfigurasi Docker | **tidak diubah** — compose, port, volume, image tetap |
| Verifikasi | 10 URL 200; `/layanan/cctv/` → 301 `/layanan/cctv`; `/index` & `/index.html` → 301 `/`; `/layanan/` 404. Bukti `evidence/A1-verify.txt` |
| Catatan | Untuk perubahan `nginx/default.conf` ke depan: setelah `git pull`, cek `md5sum` host vs container. Bila beda, container perlu restart karena file di-bind satu file (bukan direktori) |

## Catatan operasional

- **GTM/GA4 — TERPASANG (event menunggu trigger di container).** Container `GTM-N2G3BBMV` (satu untuk dua domain) dimuat via `assets/gtm.js` dengan **Consent Mode v2 default denied**; `tracking.js` ditautkan di 11 halaman. GA4 `G-6R2DBWWRXK` mengirim `page_view` dengan `gcs=G100` (cookieless). Event `wa_click`, `call_click`, `form_submit` terverifikasi di dataLayer (wa_sparepart khusus videotron). Container belum memuat Custom Event trigger/GA4 Event tag, jadi event belum diteruskan ke GA4 sampai trigger dibuat. Bukti: `evidence/GTM-verify.txt`. CSP nginx diperbarui untuk googletagmanager/google-analytics.
- **Baseline GSC — KIT SIAP, DATA BLOCKED.** `seo/baseline/gsc-baseline.mjs` + `README.md` siap; penarikan data gagal karena Search Console API 403 (project 12964297199 belum mengaktifkan API) dan service account belum menjadi user properti. Bukti: `videotronbandung/evidence/GSC-baseline-blocked.txt`.
- `nginx/default.conf` di-bind sebagai file tunggal → setelah `git pull` yang mengubahnya, wajib cek `md5sum` host vs container; bila beda, restart container (bukan sekadar reload).
- CSP memuat `script-src 'self'`; saat GTM dipasang, CSP harus diperbarui (domain GTM) sebelum `tracking.js` ditautkan.
- `www.temankita.id` **tidak resolve** (`Could not resolve host`) — perlu record DNS/Cloudflare; nginx sudah memuat `server_name www.temankita.id`. Di luar workorder, menunggu keputusan pemilik.
