# 00 — HANDOFF: temankita.id (holding + layanan)

| Field | Isi |
|---|---|
| Disusun oleh | agent `affiliate-marketing` |
| Executor | agent `infrabot` |
| Tanggal | 2026-12-22 |
| Repo | `C:\Users\cafs-dev-02\Documents\temankita` → `github.com/syehfudin/landing-temankita` |
| Situs live | `https://temankita.id` (1 halaman saat ini) |
| Situs saudara | `videotronbandung.com` (LED videotron — **domain terpisah**, jangan digabung) |
| Status | Spesifikasi baru. Situs live masih versi holding 1 halaman |

Baca berurutan: **00 → 01 → 02 → 03**, lalu `seo/keyword-map.csv`.

---

## 1. Apa bisnis ini

Temankita adalah **holding** dengan dua unit:

| Unit | Domain | Isi |
|---|---|---|
| **Temankita** (dokumen ini) | `temankita.id` | Jaringan, server/IT infrastruktur, CCTV, multimedia event, live streaming, produksi video |
| Videotron Bandung | `videotronbandung.com` | LED videotron, video wall, instalasi, maintenance, sparepart, pengadaan |

Temankita juga menjadi **lapisan pendukung** videotron (jaringan untuk operasional konten, produksi konten, operator LED saat event). Hubungan ini **boleh disebut**, tapi tidak boleh dijadikan halaman videotron di domain ini.

---

## 2. Fakta yang mengikat

| Lini | Ada? | Bukti/keterangan |
|---|---|---|
| Jaringan / networking (kantor, sekolah, Mikrotik) | ✅ | Jasa pasang + setting + perawatan |
| Server & IT infrastruktur | ✅ | Setup, maintenance berkala, perapihan ruang server |
| CCTV + penyimpanan (NVR/server) | ✅ | Analog & digital, multi merek, sekolah/rumah/kantor/SPPG |
| Multimedia event | ✅ | Kamera, VJ, operator LED/proyektor |
| Live streaming | ✅ | Event, YouTube/TikTok |
| Produksi video/konten | ✅ | Company profile, konten videotron, konten event |
| LED videotron (jual/instalasi/service) | ➡️ | **Milik `videotronbandung.com`** — di sini hanya 1 blok + link |
| Sewa/rental videotron | ❌ | Tidak ada di kedua domain |

**Kontak (wajib identik dengan videotronbandung.com dan GBP):**
WA `+62 819 1021 6679` · `+62 821 1531 0403` · `temankita.bisnis@gmail.com`

---

## 3. Bukti permintaan (Google Autocomplete id/ID, 2026-12-22)

Ini yang menentukan urutan halaman — bukan selera.

| Layanan | Sinyal | Kekuatan |
|---|---|---|
| **CCTV** | `jasa pasang cctv bandung`, `cimahi`, `garut`, `terdekat`, `per titik` + 10 varian `cctv sekolah` (`online`, `live`, `harga`, `untuk sekolah`) | ⭐⭐⭐ **terkuat** |
| **Live streaming** | `jasa live streaming bandung`, `youtube`, `tiktok`, `wedding`, `shopee`, `terdekat` | ⭐⭐⭐ |
| **Produksi video** | `jasa pembuatan video company profile`, `promosi`, `iklan`, `konten`, `video company profile sekolah` | ⭐⭐⭐ |
| **Jaringan** | `jasa jaringan kantor`, `jasa instalasi jaringan kantor`, `jaringan lan sekolah` | ⭐⭐ |
| **IT support / server** | `jasa it support` + 9 kota, `harga jasa it support` | ⭐⭐ |
| **Mikrotik** | 10 varian, **semua how-to** (`setting mikrotik dari awal`, `hotspot`, `pppoe`, `rb750gr3`) | ⭐⭐ (konten blog, bukan halaman jasa) |
| **Multimedia event** | `multimedia event` didominasi perusahaan asing; `vj event bandung` ada tapi lemah; `jasa operator led` **kosong** | ⭐ (halaman pendukung) |

**Jebakan intent yang harus dihindari:**

| Keyword | Masalah |
|---|---|
| `jasa setup server` | Didominasi **Minecraft/Discord** — bukan pembeli server kantor |
| `maintenance server` | Didominasi maintenance **game server** (efootball, aion, minecraft) |
| `jasa operator led` | Autocomplete kosong |
| `multimedia event` | Perusahaan asing, bukan pasar lokal |

Karena itu halaman server menargetkan `jasa it support` + `maintenance server kantor`, **bukan** dua keyword di atas.

---

## 4. Arsitektur keputusan (menggantikan `08` §5.2 di repo videotron)

Urutan halaman mengikuti kekuatan permintaan:

| Urut | URL | Alasan |
|---|---|---|
| 1 | `/layanan/cctv` | Permintaan lokal terkuat (Bandung/Cimahi/Garut + sekolah) |
| 2 | `/layanan/live-streaming` | `jasa live streaming bandung` nyata |
| 3 | `/layanan/video-content` | `video company profile` + `sekolah` |
| 4 | `/layanan/jaringan` | `jasa instalasi jaringan kantor` |
| 5 | `/layanan/server` | `jasa it support` (hindari keyword game server) |
| 6 | `/layanan/multimedia-event` | Pendukung; keyword lemah, tapi dibutuhkan untuk lead event |
| 7 | `/portofolio` | Bukti untuk semua lini |
| 8 | `/tentang` | E-E-A-T holding + dua unit |
| 9 | `/kontak` | NAP + form |

**Tidak dibuat:** halaman per kota (doorway), halaman per merek CCTV, halaman videotron, halaman sewa/rental.

---

## 5. Pagar yang tidak boleh dilanggar

1. **Title & H1 tidak boleh memuat "Videotron".** Sekarang keduanya memuat — itu kanibalisasi dengan `videotronbandung.com` (`08` §5.1).
2. **Jangan** membuat halaman videotron di domain ini. Maksimal 1 blok + 1 link keluar.
3. **Schema `Organization`, bukan `LocalBusiness`.** Membuat `LocalBusiness` kedua dengan NAP sama = entitas duplikat di mata Google.
4. **Jangan menargetkan** keyword milik videotron: `videotron bandung`, `harga videotron`, `sparepart videotron`, `maintenance videotron`.
5. **Jangan mengarang** jumlah proyek, jumlah klien, sertifikasi, atau merek yang tidak benar-benar tersedia.
6. **Merek CCTV** hanya yang benar-benar dijual. Tulis "multi merek sesuai kebutuhan", sebut nama merek hanya setelah dikonfirmasi.
7. **Foto stok/AI** dilarang sebagai bukti pekerjaan.
8. **Jangan** membuat halaman kota kembar — satu `/area-layanan` cukup.

---

## 6. Input yang dibutuhkan (blocker)

| ID | Dibutuhkan | Membuka |
|---|---|---|
| T-IN-1 | Daftar merek CCTV yang benar-benar tersedia + jenis (analog/IP) | `/layanan/cctv` (tabel merek) |
| T-IN-2 | Foto pekerjaan: rak server, pemasangan CCTV, instalasi jaringan, event, sesi live | `/portofolio`, `/`, semua halaman layanan |
| T-IN-3 | Alamat/entitas legal + jam operasional | `/kontak`, `/tentang`, schema |
| T-IN-4 | GTM/GA4 container | semua pengukuran |
| T-IN-5 | Izin klien bila logo/nama instansi akan ditampilkan | `/portofolio` |
| T-IN-6 | Apakah platform live streaming milik sendiri atau memakai layanan pihak ketiga | `/layanan/live-streaming` |

Selama belum ada, halaman tetap boleh live **tanpa** mengarang isi. Bagian yang belum siap disembunyikan, bukan diisi placeholder.

---

## 7. Peta folder repo

```
temankita/
├── 00-HANDOFF.md              ← dokumen ini
├── 01-WORKORDER-TEKNIS.md     ← task A (fondasi), B (halaman), C (aset), D (verifikasi)
├── 02-SPESIFIKASI-HALAMAN.md  ← URL, title, meta, H1, struktur, schema per halaman
├── 03-UIUX.md                 ← design system, section spec, audit WCAG/performa
├── seo/keyword-map.csv        ← peta keyword per halaman
├── site/                      ← halaman statis (index, 404, robots, sitemap, assets)
├── nginx/default.conf         ← server block, port 8080
└── docker-compose.yml
```

**Jangan** menaruh dokumen Temankita di repo `videotronbandung`. Dua repo harus mandiri.

---

## 8. Standar teknis yang diwarisi (jangan diturunkan)

Dari `videotronbandung.com` yang sudah lulus audit:

- 1 H1 per halaman, urutan heading tanpa lompatan.
- Title ≤60 char, meta ≤155, canonical self-referencing, URL tanpa trailing slash.
- `<main>` + `<nav aria-label>` + `aria-current` pada item aktif.
- Footer identik di semua halaman (1 komponen).
- `width`/`height` pada semua `<img>`, WebP, lazy di bawah fold, hero tidak lazy.
- CTA `data-cta` + `data-service` + `data-location` (enum sama seperti videotron).
- `sitemap.xml` hanya berisi URL 200 + canonical; `lastmod` jujur.
- Tabel wajib `class="table-wrap"` (bukan inline `overflow-x`), punya gaya di `extra.css`.
- `:focus-visible` global; `prefers-reduced-motion`.
- Tabel/fokus **belum ada** di CSS repo ini — itu masuk workorder A.
