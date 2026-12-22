# 02 — SPESIFIKASI HALAMAN: temankita.id

Aturan berlaku untuk semua halaman ada di `01` §A. Setiap halaman di bawah wajib memenuhi gate di `03` §7.

---

## Aturan lintas halaman

- Titel ≤60 char, meta ≤155, canonical self-referencing, URL tanpa trailing slash.
- 1 H1, urutan heading tanpa lompatan (H2 sub-intent, H3 detail).
- Breadcrumb di semua halaman kecuali `/`.
- Navbar: `Layanan ▾` · `Portofolio` · `Area Layanan` · `Tentang` · `Kontak` + tombol WhatsApp.
  `Layanan ▾` berisi 6 layanan (native `<details>`), bukan anchor homepage.
- Footer identik di semua halaman: 6 layanan + Portofolio + Area + Tentang + Kontak + 1 link keluar `Videotron Bandung`.
- CTA: minimal 1 di hero dan 1 di akhir. `data-cta` ∈ `wa|call|form`; `data-service` ∈ `jaringan|server|cctv|multimedia|streaming|video|portofolio|kontak`; `data-location` ∈ `hero|mid|footer|nav|faq`.
- Setiap halaman layanan: ≥2 link kontekstual ke saudara layanan, ≥1 link ke `/kontak`.
- Gambar: WebP, `width`/`height`, `loading="lazy"` kecuali hero, alt deskriptif.
- **Tidak ada** placeholder terlihat ("menyusul", "TBD"). Blok yang belum siap disembunyikan.
- **Tidak ada** klaim: "terbaik", "termurah", "tercepat", "aman" tanpa bukti, jumlah klien/proyek karangan.
- Merek hanya yang dikonfirmasi (T-IN-1). Sebelum itu: "multi merek sesuai kebutuhan".

---

## B1 — `/` (holding)

**Tujuan:** menyatakan siapa Temankita, dua unit bisnisnya, dan mengarahkan ke layanan yang tepat.
**Keyword:** temankita, jasa it bandung, kontraktor jaringan cctv bandung.

- **Title:** `Temankita: Jaringan, Server, CCTV & Multimedia` <!-- 49 -->
- **H1:** `Jaringan, Server, CCTV, dan Multimedia untuk Sekolah & Bisnis`
- **Meta:** `Temankita melayani jaringan, server, CCTV, dan multimedia untuk sekolah dan kantor di Bandung. Unit videotron: Videotron Bandung.` <!-- 132 -->
- **Struktur:**
  1. **Hero** — eyebrow `Holding layanan teknis`, H1, sub 2 baris (`Infrastruktur IT, keamanan, dan multimedia — dikerjakan tim yang sama yang menangani videotron di videotronbandung.com`), CTA `Konsultasi via WhatsApp` (`data-cta=wa`, `data-service=kontak`, `data-location=hero`) + CTA sekunder teks `Lihat layanan`.
  2. **Dua unit** — 2 kartu: `Temankita` (jaringan, server, CCTV, multimedia) dan `Videotron Bandung` (**1 link keluar** `https://videotronbandung.com`, anchor `Videotron Bandung`). Ini satu-satunya blok videotron di halaman ini.
  3. **Layanan** — 6 kartu (`grid--3`): CCTV, Live Streaming, Video & Konten, Jaringan, Server & IT Support, Multimedia Event. Tiap kartu 1 kalimat + link ke halaman.
  4. **Untuk siapa** — 4 segmen: sekolah, kantor/perusahaan, instansi, rumah/SPPG.
  5. **Cara kerja** — 3 langkah: konsultasi & survei → proposal lingkup → pekerjaan & serah terima.
  6. **Bukti** — 3 foto pekerjaan `<!-- T-IN-2 -->` atau, bila belum ada, sembunyikan blok (jangan isi stok foto).
  7. **FAQ 5** — apakah melayani di luar Bandung, apakah bisa kontrak perawatan, apakah menyediakan perangkat, bagaimana pembayaran, apakah bisa kerja sama dengan vendor lain.
  8. **CTA penutup** + NAP.
- **Schema:** `Organization` (`@id` `https://temankita.id/#organization`, `name`, `url`, `logo`, `email`, `telephone[]`, `areaServed`, `sameAs[]`) + `WebSite`.
- **Larangan:** H1/title memuat "Videotron" (sekarang masih memuat — wajib diganti).

---

## B2 — `/layanan/cctv`  ⚑ prioritas 1

**Keyword:** jasa pasang cctv bandung, jasa pasang cctv cimahi, cctv sekolah, cctv kantor, cctv untuk sekolah, harga cctv sekolah.
**Intent:** komersial lokal, keputusan cepat.

- **Title:** `Jasa Pasang CCTV Bandung | Sekolah, Kantor & Rumah` <!-- 52 -->
- **H1:** `Jasa Pasang CCTV Bandung`
- **Meta:** `Instalasi CCTV analog & IP untuk sekolah, kantor, rumah, dan SPPG. Survei titik, penarikan kabel, NVR, dan akses dari HP.` <!-- 122 -->
- **Struktur:**
  1. Hero + CTA `Minta Survei Titik CCTV` (`data-service=cctv`, `data-location=hero`) + mikro-copy `Sebutkan jumlah titik dan lokasi`.
  2. **Masalah yang dikenali** — 4: titik buta, gambar malam buram, rekaman hilang saat dibutuhkan, tidak bisa dipantau dari HP.
  3. **Lingkup pekerjaan** — survei titik & sudut pandang → penentuan jenis kamera (indoor/outdoor, resolusi) → penarikan kabel & konduit → pemasangan NVR + penyimpanan → konfigurasi akses jarak jauh → pengujian & serah terima.
  4. **H2 `CCTV untuk sekolah`** — 150–200 kata: gerbang, koridor, ruang kelas, ruang guru, kantin; catatan privasi (tidak mengarah ke area ganti/toilet); akses terbatas untuk kepala sekolah.
  5. **H2 `CCTV untuk kantor & SPPG`** — area produksi, gudang, akses staf.
  6. **H2 `Pilihan perangkat`** — tabel `table-wrap`: `Komponen · Fungsi · Yang perlu diputuskan` (kamera, lensa/field of view, NVR, HDD/retensi, UPS, kabel & konduktor). **Tanpa kolom merek** sampai T-IN-1 turun; setelah itu tambah kolom Merek.
  7. **Retensi rekaman** — jelaskan hubungan jumlah kamera × resolusi × lama simpan; **tanpa angka karangan**; arahkan ke perhitungan saat survei.
  8. **Bukti** — 2–3 foto pemasangan `<!-- T-IN-2 -->`.
  9. **FAQ 5** — berapa titik minimum, apakah bisa menambah kamera ke sistem lama, apakah rekaman bisa dilihat dari HP, berapa lama pengerjaan, apakah termasuk perawatan.
  10. **CTA penutup** + area layanan ringkas (link `/area-layanan`).
- **Schema:** `Service` (`serviceType: Instalasi CCTV`, `areaServed`) + `FAQPage` + `BreadcrumbList`.
- **Link keluar internal:** `/layanan/jaringan` (jalur kabel & jaringan), `/kontak`.

---

## B3 — `/layanan/live-streaming`  ⚑ prioritas 2

**Keyword:** jasa live streaming bandung, jasa live streaming event, live streaming youtube, live streaming tiktok, jasa live streaming terdekat.
**Intent:** komersial lokal, waktu terbatas (event).

- **Title:** `Jasa Live Streaming Bandung | Event & Ibadah` <!-- 47 -->
- **H1:** `Jasa Live Streaming Bandung`
- **Meta:** `Live streaming event, seminar, dan ibadah multi kamera. Siaran ke YouTube/TikTok, operator di lokasi, dan rekaman siap publikasi.` <!-- 132 -->
- **Struktur:**
  1. Hero + CTA `Cek Jadwal Live Streaming` + mikro-copy `Sebutkan tanggal & lokasi acara`.
  2. **Kebutuhan acara** — 5: kualitas gambar, audio dari mixer, koneksi internet yang tidak stabil, tampilan multi kamera, rekaman untuk arsip.
  3. **Lingkup** — survei lokasi & uji koneksi → penentuan jumlah kamera → audio dari mixer (bukan mic kamera) → encoder & bitrate → platform (YouTube/TikTok/Zoom) → operator di lokasi → rekaman & highlight.
  4. **H2 `Koneksi & cadangan`** — bonding/backup, penurunan bitrate, skenario gagal; jujur soal keterbatasan.
  5. **H2 `Paket`** — 3 tingkat (Dasar / Standar / Produksi) **tanpa harga angka**; isi: jumlah kamera, operator, rekaman, durasi. Harga "disesuaikan dengan durasi, jumlah kamera, dan lokasi".
  6. **Bukti** — 2 foto/tautan rekaman `<!-- T-IN-2 -->`.
  7. **FAQ 5** — apakah bisa acara malam, apakah perlu internet lokasi, apakah bisa multi platform, berapa lama rekaman dikirim, apakah menyediakan layar.
  8. CTA penutup.
- **Schema:** `Service` + `FAQPage` + `BreadcrumbList`.
- **Link internal:** `/layanan/multimedia-event`, `/layanan/video-content`, `/kontak`.

---

## B4 — `/layanan/video-content`  ⚑ prioritas 3

**Keyword:** jasa pembuatan video company profile, video company profile sekolah, jasa pembuatan video promosi, konten videotron.
**Intent:** komersial B2B.

- **Title:** `Jasa Video Company Profile & Konten Videotron` <!-- 46 -->
- **H1:** `Produksi Video & Konten`
- **Meta:** `Video company profile, konten promosi, dan materi tayang videotron. Konsep, pengambilan gambar, editing, sampai siap tayang.` <!-- 126 -->
- **Struktur:**
  1. Hero + CTA `Diskusikan Konsep Video`.
  2. **Jenis video** — 4 kartu: company profile, video promosi/iklan, konten tayang videotron (16:9 & 9:16), dokumentasi acara.
  3. **H2 `Video company profile sekolah`** — kebutuhan sekolah/kampus: fasilitas, kegiatan, prestasi; catatan izin orang tua untuk anak.
  4. **Tahapan** — konsep & naskah → jadwal shooting → produksi → editing & revisi (2×) → delivery (MP4, subtitle, versi vertikal).
  5. **H2 `Konten untuk videotron`** — 120–180 kata: durasi tayang, teks yang terbaca dari jauh, rasio, tanpa audio. **1 link** ke `https://videotronbandung.com` (anchor `Videotron Bandung`).
  6. **Bukti** — 2–3 karya `<!-- T-IN-2 -->`.
  7. **FAQ 5** — berapa lama produksi, apakah termasuk naskah, berapa revisi, apakah boleh syuting di luar kota, format apa yang diterima.
  8. CTA penutup.
- **Schema:** `Service` + `FAQPage` + `BreadcrumbList`.

---

## B5 — `/layanan/jaringan`  ⚑ prioritas 4

**Keyword:** jasa jaringan kantor, jasa instalasi jaringan kantor, instalasi jaringan lan sekolah, setting mikrotik.
**Intent:** komersial B2B + teknis.

- **Title:** `Jasa Instalasi Jaringan Kantor & Sekolah` <!-- 42 -->
- **H1:** `Instalasi & Perawatan Jaringan`
- **Meta:** `Instalasi jaringan LAN, Wi-Fi, dan setting Mikrotik untuk kantor dan sekolah. Penataan kabel, VLAN, dan dokumentasi jaringan.` <!-- 128 -->
- **Struktur:**
  1. Hero + CTA `Minta Survei Jaringan`.
  2. **Gejala jaringan bermasalah** — 4: Wi-Fi lemah di titik tertentu, kabel semrawut, IP bentrok, jaringan mati tanpa diketahui penyebabnya.
  3. **Lingkup** — survei & denah titik → instalasi kabel & konduit → konfigurasi router/switch/AP → VLAN & segmentasi → hotspot/PPPoE bila perlu → dokumentasi (label, denah, daftar perangkat) → serah terima & pelatihan singkat.
  4. **H2 `Mikrotik & routing`** — 150–200 kata: fungsi router, NAT, DHCP, hotspot, load balance; **tanpa** menyalin skrip konfigurasi (hindari konten tipis ala tutorial).
  5. **H2 `Jaringan sekolah`** — lab komputer, perpustakaan, ruang guru, pembatasan akses siswa.
  6. **Perawatan** — opsi kunjungan berkala; apa yang diperiksa.
  7. **FAQ 5** — apakah bisa memperbaiki jaringan existing, apakah menyediakan perangkat, apakah ada dokumentasi, berapa lama, apakah bisa kontrak.
  8. CTA penutup.
- **Schema:** `Service` + `FAQPage` + `BreadcrumbList`.
- **Link internal:** `/layanan/server`, `/layanan/cctv`, `/kontak`.

---

## B6 — `/layanan/server`  ⚑ prioritas 5

**Keyword:** jasa it support, jasa it support bandung, maintenance server kantor, setup server kantor. **Hindari** `maintenance server` dan `jasa setup server` (didominasi game server).
**Intent:** komersial B2B, kontrak.

- **Title:** `Jasa IT Support & Maintenance Server Kantor` <!-- 45 -->
- **H1:** `Server & IT Support`
- **Meta:** `Setup server, perapihan ruang server, dan maintenance berkala untuk kantor. Monitoring, backup, dan pendampingan tim IT Anda.` <!-- 127 -->
- **Struktur:**
  1. Hero + CTA `Minta Audit Server`.
  2. **Risiko yang dikenali** — 4: tidak ada backup, kabel & rak tidak tertata, tidak ada monitoring, satu orang memegang semua akses.
  3. **Lingkup** — audit kondisi → perapihan rak & kabel → instalasi/peningkatan → konfigurasi backup → monitoring dasar → dokumen akses & prosedur → pendampingan.
  4. **H2 `Maintenance berkala`** — apa yang dicek (disk, suhu, log, update, backup terverifikasi), frekuensi opsi.
  5. **H2 `Backup yang bisa dipulihkan`** — 3-2-1 sederhana, uji restore, bukan hanya "backup jalan".
  6. **Batas layanan** — apa yang **tidak** termasuk (mis. aplikasi pihak ketiga berlisensi, perbaikan hardware di luar garansi) — ini menaikkan kepercayaan.
  7. **FAQ 5** — apakah bisa remote, apakah menyediakan server, apakah mengganggu operasional, bagaimana keamanan akses, apakah bisa kontrak bulanan.
  8. CTA penutup.
- **Schema:** `Service` + `FAQPage` + `BreadcrumbList`.
- **Link internal:** `/layanan/jaringan`, `/layanan/cctv` (penyimpanan rekaman), `/kontak`.

---

## B7 — `/layanan/multimedia-event`  ⚑ prioritas 6 (pendukung)

**Keyword:** vj event bandung, operator led event, multimedia event. **Catatan:** `jasa operator led` autocomplete kosong — jangan jadi judul.
**Intent:** komersial, waktu terbatas.

- **Title:** `Multimedia Event: Kamera, VJ & Operator LED` <!-- 44 -->
- **H1:** `Multimedia Event`
- **Meta:** `Dukungan multimedia acara: kamera, VJ, operator LED dan proyektor, serta tim teknis di lokasi. Untuk seminar, pentas, dan gathering.` <!-- 135 -->
- **Struktur:**
  1. Hero + CTA `Cek Ketersediaan Tim`.
  2. **Peran tim** — 4 kartu: kamera & dokumentasi, VJ (visual/layar), operator LED/proyektor, koordinator teknis.
  3. **Susunan tim per jenis acara** — tabel `table-wrap`: seminar, pentas/sekolah, gathering kantor, acara keagamaan → kolom `Kebutuhan · Peran · Catatan`.
  4. **Alur** — kebutuhan acara → susunan tim & peralatan → gladi/check teknis → pelaksanaan → serah terima rekaman.
  5. **Bukti** — 2 foto `<!-- T-IN-2 -->`.
  6. **FAQ 4**.
  7. CTA penutup.
- **Schema:** `Service` + `FAQPage` + `BreadcrumbList`.
- **Link internal:** `/layanan/live-streaming`, `/layanan/video-content`, `/kontak`.
- **Larangan:** jangan menjual "sewa kamera" sebagai keyword utama — itu barang, bukan jasa; boleh disebut dalam lingkup.

---

## B8 — `/portofolio`

**Keyword:** portofolio jasa it, contoh instalasi cctv sekolah, proyek jaringan kantor.
- **Title:** `Portofolio Pekerjaan Temankita` <!-- 30 -->
- **H1:** `Portofolio Pekerjaan`
- **Meta:** `Dokumentasi pekerjaan jaringan, server, CCTV, dan multimedia di sekolah, kantor, dan instansi. Lihat lingkup dan hasilnya.` <!-- 124 -->
- **Struktur:** hero ringkas → filter kategori (Jaringan · Server · CCTV · Multimedia) → grid kartu (thumb 600×400, judul pekerjaan, jenis, tahun, lingkup 1 baris) → CTA.
- **Isi kartu:** tanpa nama klien karangan. Pakai deskripsi: "sekolah menengah, Bandung", "kantor distribusi, Cimahi". Nama hanya dengan izin (T-IN-5).
- **Schema:** `CollectionPage` + `ItemList` + `BreadcrumbList`.
- **Index:** `noindex` selama <3 pekerjaan berfoto nyata.

---

## B9 — `/tentang`

- **Title:** `Tentang Temankita — Holding Jaringan, CCTV & Multimedia` <!-- 57 -->
- **H1:** `Tentang Temankita`
- **Meta:** `Temankita menaungi layanan infrastruktur IT, CCTV, dan multimedia, serta unit videotron melalui Videotron Bandung.` <!-- 118 -->
- **Struktur:** siapa kami → dua unit (Temankita & **1 link** Videotron Bandung) → cara kerja (survei, proposal tertulis, serah terima, dokumen) → keahlian teknis (jaringan, server, CCTV, multimedia) → NAP `<!-- T-IN-3 -->` → CTA.
- **Schema:** `AboutPage` + `Organization` (`@id` sama) + `BreadcrumbList`.
- **Larangan:** tanpa "sertifikasi/authorized/agen resmi" dan tanpa angka proyek karangan. Nama tim hanya dengan izin.

---

## B10 — `/kontak`

- **Title:** `Kontak Temankita — Konsultasi & Survei Lokasi` <!-- 46 -->
- **H1:** `Hubungi Temankita`
- **Meta:** `Konsultasi jaringan, server, CCTV, atau multimedia. Hubungi via WhatsApp atau isi form; kami jadwalkan survei lokasi.` <!-- 121 -->
- **Struktur:** 2 nomor WA (tandai satu utama) + telepon `tel:` + email + alamat & jam `<!-- T-IN-3 -->` + form (nama, WA, jenis kebutuhan: jaringan/server/cctv/multimedia/streaming/video, pesan) + area ringkas (link `/area-layanan`) + CTA.
- **Schema:** `ContactPage` + `Organization` (`@id` sama) + `ContactPoint` + `BreadcrumbList`. **Bukan** `LocalBusiness`.
- **Form:** label di atas (bukan placeholder-only), `type`/`autocomplete` benar, tidak meminta data sensitif, `form_name="kontak-temankita"`, nyatakan retensi data singkat.

---

## B11 — `/area-layanan`

- **Title:** `Area Layanan: Bandung, Cimahi & Jawa Barat` <!-- 45 -->
- **H1:** `Area Layanan`
- **Meta:** `Cakupan layanan CCTV, jaringan, server, dan multimedia di Bandung, Cimahi, Bandung Barat, Garut, dan sekitarnya.` <!-- 119 -->
- **Struktur:** hero → daftar kota sebagai **H3 + 1 kalimat cakupan** (Bandung, Kab. Bandung, Bandung Barat, Cimahi, Sumedang, Garut, Tasikmalaya, Subang, Purwakarta) → bukti pekerjaan per kota hanya bila ada → CTA.
- **Schema:** `WebPage` + `BreadcrumbList`; `areaServed` juga dicantumkan di `Organization` homepage.
- **Larangan:** jangan pecah jadi halaman kota (doorway). Kota tanpa bukti tidak diberi link.
