# landing-temankita

Landing page perusahaan/holding **Temankita** — Videotron, IT Infrastructure & CCTV (temankita.id).

## Isi
- `site/` — halaman statis: `index.html`, `404.html`, `robots.txt`, `sitemap.xml`, `assets/` (CSS, JS, logo, font Inter self-hosted)
- `nginx/default.conf` — nginx: paksa HTTPS (X-Forwarded-Proto), 404 nyata, 410 path legacy, cache aset, header keamanan (HSTS, X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy)
- `docker-compose.yml` — service `web` (image `local/nginx-unprivileged:1.29-hardened`) dipublikasikan di port 8090

## Tiga pilar layanan
1. **Videotron** — instalasi, maintenance, troubleshooting (detail di https://videotronbandung.com)
2. **IT Infrastructure** — instalasi & maintenance, troubleshooting, perapihan ruang server, setup jaringan, setup server aplikasi
3. **CCTV** — instalasi, maintenance, troubleshooting, server/NVR, analog & digital (multi merk)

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
