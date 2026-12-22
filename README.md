# landing-temankita

Landing page perusahaan/holding **Temankita** — jaringan, server, CCTV, dan multimedia (temankita.id).

## Dokumen kerja (baca berurutan)

| File | Isi |
|---|---|
| `00-HANDOFF.md` | Konteks bisnis, fakta lini layanan, bukti permintaan (autocomplete), urutan prioritas halaman, pagar/larangan, input yang dibutuhkan |
| `01-WORKORDER-TEKNIS.md` | Task A (fondasi nginx/CSS/schema), B (11 halaman), C (aset), D (verifikasi), lengkap dengan acceptance |
| `02-SPESIFIKASI-HALAMAN.md` | URL, title, meta, H1, struktur section, schema, CTA per halaman |
| `03-UIUX.md` | Design tokens, formula above-the-fold, section spec, WCAG 2.2 AA, budget performa |
| `seo/keyword-map.csv` | Peta keyword per halaman + keyword yang sengaja **tidak** dikejar |

## Isi repo

- `site/` — halaman statis: `index.html`, `404.html`, `robots.txt`, `sitemap.xml`, `assets/` (CSS, JS, logo, font Inter self-hosted)
- `nginx/default.conf` — paksa HTTPS (X-Forwarded-Proto), 404 nyata, 410 path legacy, cache aset, header keamanan (`X-Frame-Options`, `nosniff`, `Referrer-Policy`, `X-XSS-Protection`)
- `docker-compose.yml` — service `web` (image `local/nginx-unprivileged:1.29-hardened`) di port `8090`

> **Catatan status header:** `Strict-Transport-Security` dan `Permissions-Policy` **belum** ada di `default.conf` saat ini. Penambahannya adalah task **A2** di `01-WORKORDER-TEKNIS.md`.

## Layanan (6 lini + 1 unit)

1. **Jaringan** — instalasi LAN/Wi-Fi, Mikrotik, perawatan
2. **Server & IT Support** — setup, perapihan rak, maintenance, backup
3. **CCTV** — analog & IP, NVR/penyimpanan, multi merek
4. **Live Streaming** — event, seminar, ibadah, multi platform
5. **Video & Konten** — company profile, promosi, materi tayang videotron
6. **Multimedia Event** — kamera, VJ, operator LED/proyektor
7. **Unit Videotron** → `https://videotronbandung.com` (domain terpisah)

## Deploy

```bash
cp .env.example .env      # HTTP_PORT=8090
docker compose up -d
docker compose ps
curl -sI -H 'Host: temankita.id' http://127.0.0.1:8090/
```

## Catatan operasional

- `nginx/default.conf` di-bind sebagai **file tunggal** → setelah `git pull` yang mengubah file ini, wajib `docker compose restart web`.
- `site/` di-mount sebagai direktori → perubahan konten langsung aktif.
- Data kontak: WA +62 819 1021 6679 · +62 821 1531 0403 · temankita.bisnis@gmail.com
- Judul/H1 halaman **tidak boleh** memuat kata "Videotron" — itu milik `videotronbandung.com` (lihat `00` §5).
