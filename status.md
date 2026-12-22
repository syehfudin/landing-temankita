# STATUS — temankita.id

| Field | Isi |
|---|---|
| Repo | `C:\Users\cafs-dev-02\Documents\temankita` → `github.com/syehfudin/landing-temankita` |
| Deploy | `vm-landing` (`~/SourceCode/landing-temankita`), `docker compose up -d`, port `8090` |
| Terakhir diperbarui | 2026-12-22 |
| Dokumen acuan | `00-HANDOFF.md`, `01-WORKORDER-TEKNIS.md`, `02-SPESIFIKASI-HALAMAN.md`, `03-UIUX.md` |

Status hanya boleh DONE setelah verifikasi **live** tersimpan di `evidence/<ID>-verify.txt`.

---

## Task A — Fondasi

| ID | Task | Status | Bukti |
|---|---|---|---|
| A1 | Routing `$uri.html` + 301 `/path/` → `/path` + `/index(.html)` → `/` | DONE | `evidence/A1-verify.txt` |
| A2 | HSTS, CSP, Permissions-Policy, header keamanan | DONE | `evidence/A2-verify.txt` |
| A3 | Head standar (title, meta, canonical, OG, robots, theme) di semua halaman | DONE | `evidence/A3-verify.txt` |
| A4 | `data-cta` / `data-service` / `data-location` | DONE (tanpa `tracking.js`; menunggu T-IN-4) | `evidence/A4-verify.txt` |
| A5 | `<main>`, navbar dropdown, `aria-current`, footer identik, breadcrumb | DONE | `evidence/A5-verify.txt` |
| A6 | CSS tabel, `:focus-visible`, `prefers-reduced-motion`, paragraf `--text` | DONE | `evidence/A6-verify.txt` |
| A7 | Sitemap 10 URL + robots | DONE | `evidence/A7-verify.txt` |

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
| C1–C4 | Aset foto/OG per halaman | BLOCKED — T-IN-2 (foto) dan C3 (OG 1200×630) belum ada bahan |
| D1 | QA gate 1 URL per template | DONE (live) — `evidence/D1-verify.txt` |
| D2 | Lighthouse mobile | TODO — jalankan setelah foto/aset final |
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

## Catatan operasional

- `nginx/default.conf` di-bind sebagai file tunggal → setelah `git pull` yang mengubahnya, wajib `docker compose restart web`.
- CSP memuat `script-src 'self'`; saat GTM dipasang, CSP harus diperbarui (domain GTM) sebelum `tracking.js` ditautkan.
- `www.temankita.id` belum menjawab (perlu dicek di Cloudflare/DNS) — di luar workorder.
