# 03 — UI/UX & LAYOUT SPEC: temankita.id

| Field | Isi |
|---|---|
| Basis | skill `ui-ux-web-design` (conversion-first, WCAG 2.2 AA, budget performa) |
| Kondisi awal | 1 halaman, komponen `hero/section/card/checks/split/codecard` sudah ada; **CSS belum punya** gaya tabel, fokus, reduced-motion; `p` global muted |
| Prinsip | Satu halaman = satu tujuan · hierarki sebelum dekorasi · bukti menempel pada klaim · kecepatan adalah desain · mobile-first |

---

## 1. Design tokens (dipakai apa adanya dari `style.css`, jangan bikin baru)

Nilai sudah ada di `:root`. Yang berubah hanya **aturan pemakaian**.

| Token | Nilai sekarang | Aturan |
|---|---|---|
| `--maxw` | 1140 px | Jangan lebih lebar; body copy maksimal 72 karakter per baris (`max-width:68ch` untuk paragraf panjang) |
| `--text` | `#0f172a` | **Teks utama & paragraf** |
| `--muted` | `#5b6b84` | Hanya untuk keterangan, caption, eyebrow — **bukan** untuk paragraf penjualan |
| `--brand` | `#2563eb` | CTA primer & link; jangan untuk teks panjang |
| `--radius` | 16 px | Kartu; tombol pakai 999 px (sudah) |
| `--shadow-sm` | — | Satu elevasi saja; hover kartu boleh `translateY(-4px)` |
| Section padding | `5rem` desktop / `4.5rem` mobile (hero) | Pertahankan; jangan campur 3rem/6rem acak |
| Grid | `grid--3` → 2 kolom ≤900 → 1 kolom ≤640 | Sudah benar |

**Type scale yang dipakai:** hero `clamp(2rem,5vw,3.4rem)` · H2 `clamp(1.7rem,3.4vw,2.5rem)` · body **1rem/16px** (naik dari .95) · small `.9rem`. Maksimum 3 ukuran dominan per layar.

**Yang wajib ditambahkan** (di `extra.css`): gaya `.table-wrap`, `:focus-visible`, `prefers-reduced-motion`, dan override `p{color:var(--text)}` — lihat `01` A6.

---

## 2. Formula above the fold (semua halaman layanan)

| Urutan | Elemen | Isi |
|---|---|---|
| 1 | Eyebrow | Kategori: `Layanan CCTV`, `Live Streaming`, dst. |
| 2 | **H1** | Hasil/objek, **bukan** nama PT. Contoh: `Jasa Pasang CCTV Bandung` |
| 3 | Sub 1–2 baris | Untuk siapa + lingkup + pembeda faktual |
| 4 | CTA primer | Label kerja: `Minta Survei Titik CCTV`, bukan "Kirim" |
| 5 | Mikro-copy | Penurun risiko: `Sebutkan jumlah titik dan lokasi` (tanpa janji "gratis") |
| 6 | Bukti visual | Foto pekerjaan asli `<!-- T-IN-2 -->`; bila belum ada, sembunyikan |
| 7 | Trust strip | Area layanan + NAP; **bukan** logo klien tanpa izin |

**Dilarang di hero:** carousel, video autoplay, H1 berisi "Temankita" saja, CTA di bawah 2 layar.

---

## 3. Urutan section standar (halaman layanan)

```
1 Hero            H1 + sub + CTA + (bukti bila ada)
2 Masalah         4 gejala yang dikenali pembaca
3 Lingkup         apa yang dikerjakan — dan apa yang TIDAK
4 Cara kerja      3–5 langkah, turunkan ketidakpastian
5 Detail teknis   1–2 H2 (mis. "CCTV untuk sekolah", "Mikrotik & routing")
6 Pilihan/perangkat  tabel .table-wrap (tanpa harga angka)
7 Bukti           foto / rekaman / studi kasus
8 FAQ             5 keberatan yang tidak diucapkan
9 CTA penutup     + NAP + area
10 Footer
```

Halaman beranda (`/`) memakai varian: hero → dua unit → 6 layanan → untuk siapa → cara kerja → bukti → FAQ → CTA.

---

## 4. CTA & form

| Aturan | Nilai |
|---|---|
| CTA primer per viewport | 1 tombol; sekunder berupa tautan teks (`.link`), bukan tombol setara |
| Label | kerja, bukan "Submit"/"Kirim" |
| WhatsApp | `wa.me/...?text=` **sudah terisi** konteks layanan + halaman |
| Nomor | tampil sebagai teks, `tel:` bisa diklik |
| Sticky mobile | opsional; tinggi ≤64 px; jangan menutupi konten terakhir |
| Form `/kontak` | ≤5 field, label di atas, `type`+`autocomplete`, error di dekat field, tanpa CAPTCHA di langkah pertama |
| Mikro-copy privasi | `Data hanya dipakai untuk menghubungi Anda.` |

**Jangan:** meminta nomor dua kali, modal saat load, tombol "Batal" yang dipermalukan.

---

## 5. Bukti & kepercayaan (khusus bisnis ini)

| Lini | Bukti paling kuat | Catatan |
|---|---|---|
| CCTV | Foto pemasangan + tampilan aplikasi (tanpa wajah/plat jelas) | Sensitif: privasi siswa & staf |
| Jaringan | Foto rak/panel rapi + denah tanpa detail IP internal | Jangan tampilkan IP/kredensial |
| Server | Foto rak, kabel rapi, dashboard monitoring **tanpa hostname** | Sensor data internal |
| Live streaming | Tangkapan layar siaran + jumlah penonton nyata | Jangan angka karangan |
| Video | Cuplikan karya + durasi | Izin klien |
| Multimedia event | Foto panggung/layar | Wajah dengan izin |

**Aturan:** kalau belum ada bukti, **sembunyikan blok**. Jangan pakai stok/AI.

---

## 6. Mobile-first (konteks Indonesia)

- Baseline uji **360 px**, bukan 375.
- Satu kolom; tabel harga/spesifikasi → `.table-wrap` (scroll horizontal) atau kartu bertumpuk.
- Target sentuh ≥44 px untuk CTA utama; ≥24 px minimum WCAG.
- Font: 1 keluarga, ≤2 file, `font-display:swap` (sudah self-hosted Inter).
- Gambar WebP + `width`/`height`; hero tidak lazy.
- WhatsApp = jalur konversi utama; tombol besar, teks jelas.

---

## 7. Aksesibilitas minimum (gate rilis)

| # | Cek | Lulus bila |
|---|---|---|
| 1 | Kontras body | ≥4,5:1 (setelah `p` jadi `--text`, otomatis lolos) |
| 2 | Fokus keyboard | `:focus-visible` terlihat di semua link/tombol |
| 3 | Label form | setiap input punya `<label for>` |
| 4 | Heading | 1 H1, tanpa lompatan H2→H4 |
| 5 | Alt | informatif = deskriptif; dekoratif = `alt=""` |
| 6 | Bahasa | `<html lang="id">` |
| 7 | Zoom 200% | tidak ada konten terpotong |
| 8 | Target sentuh | ≥24 px |
| 9 | Motion | `prefers-reduced-motion` dihormati |
| 10 | Tabel | header `<th>` pakai `scope="col"` |

---

## 8. Budget performa

| Metrik | Ambang | Keputusan desain |
|---|---|---|
| LCP | ≤2,5 s (p75 mobile) | Hero teks + gradien; tanpa video/hero image berat |
| CLS | ≤0,1 | semua `<img>` punya dimensi; tidak ada banner tanpa tinggi tetap |
| INP | ≤200 ms | tanpa library UI; JS ≤2 file kecil |
| Berat halaman | ≤1,5 MB | WebP, lazy, tanpa font tambahan |
| Font | ≤2 file, ≤60 KB | Inter self-hosted (sudah) |

---

## 9. Section spec siap eksekusi (contoh: `/layanan/cctv`)

```
Section: Hero
Tujuan: pembaca mengenali layanan + langsung bisa meminta survei
Layout: 1 kolom, teks kiri maks 68ch, CTA di bawah sub; mobile: CTA penuh lebar
Komponen: eyebrow, H1, p.sub, tombol primer, mikro-copy
Copy: H1 "Jasa Pasang CCTV Bandung" · sub "Instalasi CCTV analog & IP untuk
      sekolah, kantor, rumah, dan SPPG." · CTA "Minta Survei Titik CCTV"
      · mikro "Sebutkan jumlah titik dan lokasi."
Aset: foto pemasangan (1200×800, lazy) — opsional, sembunyikan bila belum ada
Acceptance: 1 H1 · CTA ≥44px · kontras ≥4,5:1 · CLS 0

Section: Masalah
Tujuan: pembaca merasa "ini saya"
Layout: grid--2, 4 kartu, ikon + 1 kalimat
Copy: titik buta · gambar malam buram · rekaman hilang · tidak bisa dipantau dari HP
Acceptance: maks 2 baris per kartu di 360px

Section: Pilihan perangkat
Tujuan: menurunkan ketidakpastian tanpa membocorkan harga
Layout: tabel .table-wrap, 3 kolom
Copy: Komponen · Fungsi · Yang perlu diputuskan
Acceptance: scroll horizontal di 360px · th scope=col · tanpa kolom merek sampai T-IN-1
```

Format yang sama dipakai untuk setiap section di setiap halaman.

---

## 10. Audit cepat sebelum rilis (10 menit)

1. Manfaat terbaca dalam 5 detik tanpa scroll?
2. Satu CTA jelas per layar, label kerja?
3. Klaim termahal punya bukti dalam satu layar?
4. Harga: ada, atau alasannya jelas?
5. Form ≤5 field, label terlihat?
6. Semua tombol ≥24 px, terjangkau jempol?
7. Kontras ≥4,5:1 (termasuk teks di atas gradien hero)?
8. Gambar punya dimensi eksplisit (CLS 0)?
9. Tidak ada klaim tanpa bukti ("terbaik/termurah/tercepat")?
10. Terbaca dengan zoom 200% dan keyboard saja?

Jika ada satu "tidak", jangan rilis.
