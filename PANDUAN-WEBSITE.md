# Panduan tetap website Primary IV Bali

Versi 3, 30 Desember 2026. Website dibuat dengan Next.js, bertema biru laut, dengan foto tenaga medis Asia. Menggantikan panduan versi 2. Baca file ini sebelum mengubah apa pun di primaryivbali.com. Kalau permintaan baru bertentangan dengan panduan ini, tanyakan dulu, ubah panduannya, lalu websitenya.

## 1. Ringkasan

| Item | Detail |
|---|---|
| Brand | Primary IV Bali |
| Layanan | IV drip panggilan ke villa, hotel, atau rumah di Bali |
| Target utama | Turis asing, terutama Australia, dan ekspat yang sedang sakit perut, hangover, atau kelelahan |
| Tujuan | Pengunjung booking lewat WhatsApp dalam waktu kurang dari 60 detik |
| Bahasa website | Inggris. Bahasa Indonesia di fase 2 |
| Nomor WhatsApp | **+62 819 9355 2159** (0819-9355-2159). Nomor di spesifikasi awal bukan milik pemilik dan tidak boleh dipakai |

## 2. Keputusan pemilik yang mengikat

- Paket, isi, dan harga mengikuti sumber harga pemilik (`/mnt/project-files/site/SUMBER-HARGA.md`), bukan tabel harga di spesifikasi awal.
- GERD Relief tidak ditampilkan karena tidak ada di sumber harga itu.
- Versi baru hanya tayang setelah pemilik menyetujui pratinjaunya.

## 3. Alur konversi (jangan diubah)

1. Hero: apa layanannya, datang ke mana, tombol Book.
2. Plan your visit: pilih keluhan, jumlah orang, area, dan jam malam. Perkiraan total langsung muncul.
3. Atau pilih drip dari kartu.
4. Satu ketukan ke WhatsApp. Pesan sudah berisi paket dan pilihan pengunjung.

Keluhan berat (demam tinggi, darah, nyeri hebat) tidak diberi tombol booking. Pengunjung diarahkan ke dokter atau rumah sakit.

Biaya malam dan Ubud dihitung satu kali per kunjungan, bukan per orang (menunggu konfirmasi pemilik).

Tombol WhatsApp hijau selalu mengambang di kanan bawah, muncul setelah 2 detik atau scroll 300px. Sapaan kecil muncul setelah 8 detik dan tidak muncul lagi setelah ditutup.

## 4. Urutan beranda (jangan diubah)

1. Navbar: **selalu putih** supaya logo terbaca. Drips, How it works, Areas, FAQ, mata uang, Book
2. Hero biru muda: judul di kiri, foto dokter di kanan (di HP di bawah judul)
3. Baris kepercayaan
4. Plan your visit
5. Choose your drip: tiga kartu dengan foto
6. Bali Belly: foto, daftar centang, harga
7. Tiga langkah
8. Dua kartu fitur
9. Area layanan dengan peta interaktif
10. Testimoni: **disembunyikan sampai ada ulasan asli**
11. Empat jaminan
12. FAQ
13. Ajakan terakhir berlatar biru tua
14. Footer

## 5. Gaya visual (jangan diubah)

Aturan 60/30/10: putih dan biru sangat muda untuk latar, biru laut untuk identitas, koral **hanya untuk tombol booking**.

| Token | Hex | Untuk |
|---|---|---|
| ink | `#102A3C` | teks |
| muted | `#4F6577` | teks sekunder |
| blue | `#0B6A94` | logo, tautan, pilihan aktif, ikon |
| blue-deep | `#0A4A6B` | ajakan terakhir |
| sky | `#E5F3F7` | latar hero |
| mist | `#F4F9FB` | section selang-seling |
| sand | `#FDF6EE` | section hangat |
| cta | `#C2462B` | tombol booking |
| peach | `#FDEBE4` | peringatan |
| line | `#DBE8EE` | garis |

- Warna teks dan tombol harus lolos kontras 4,5:1.
- Font: General Sans 600 (judul), Satoshi (isi), Instrument Serif Italic (satu frasa aksen per judul).
- Radius: kartu 28px, tombol pil. Lebar isi 1180px. Ikon: Phosphor Light.
- Gerak: halus dan singkat, berhenti kalau pengunjung memilih "reduce motion".

### Foto orang

- Perawat atau dokter berwajah Asia Tenggara, berpakaian kerja, latar terang.
- Saat ini foto stok Pexels (model Asia Tenggara, bukan orang Bali). Ganti dengan foto tim asli begitu ada.
- Foto stok **tidak boleh** disebut sebagai staf kita. Footer menulis bahwa foto hanya ilustrasi. Hapus kalimat itu setelah semua foto asli.

## 6. Paket dan harga

Satu sumber: `drips.json`. IDR adalah harga resmi, mata uang lain perkiraan.

| Paket | IDR | USD | AUD | EUR | Isi |
|---|---|---|---|---|---|
| Bali Belly | 1.940.000 | 110 | 160 | 100 | Normal saline, B-complex, nausea and stomach support, take-home care jika disarankan dokter |
| Standard Immune-Booster | 950.000 | 55 | 80 | 50 | Normal saline, vitamin C, B-complex |
| Core Immune-Booster IV | 1.800.000 | 100 | 145 | 95 | Standard ditambah vitamin A, D, E |
| Prime Immune-Booster IV | 2.140.000 | 120 | 175 | 110 | Core ditambah oral zinc, take-home care jika disarankan dokter |
| Hangover Infusion | 1.700.000 | 95 | 140 | 90 | Lactated Ringer's, vitamin C, B-complex, minerals, nausea and stomach support |

Tambahan: malam (22.00 sampai 06.00) Rp 300.000, area Ubud Rp 150.000.

Mata uang awal mengikuti bahasa atau zona waktu pengunjung, lalu pilihannya diingat di browser mereka.

## 7. Halaman

`/`, `/drips/bali-belly/`, `/drips/immune-booster/`, `/drips/hangover/`, `/how-it-works/`, `/faq/`, `/legal/terms/`, `/legal/privacy/`, `/legal/medical-consent/`, `/legal/refund/`, ditambah halaman `/areas/…` dan `/guides/…` untuk SEO. Alamat versi lama dialihkan lewat `.htaccess`.

## 8. Tulisan dan klaim

- Kalimat pendek dan konkret. Pakai "may help" atau "supports", bukan "cures", "guaranteed", atau "instant".
- Jangan mengarang jumlah tamu, ulasan, rating, izin, waktu tiba, atau "paling populer".
- Fakta medis dari Better Health Channel, healthdirect, atau Smartraveller, dengan tautan.
- Setiap halaman punya title, description, dan data terstruktur sendiri untuk Google dan ChatGPT.

## 9. Yang masih ditunggu dari pemilik

- Biaya malam dan Ubud: per kunjungan atau per orang
- Konfirmasi: perawat terdaftar, dokter siaga, kunjungan malam, kuitansi asuransi, alat steril sekali pakai, durasi 45 sampai 60 menit
- Nama dokter, nomor SIP, nama klinik atau badan usaha, jam buka, email, Instagram
- Persetujuan isi halaman legal, terutama aturan pembatalan dan refund
- Foto asli, ulasan asli, dan waktu tiba rata-rata

## 10. Cara mengubah

Kode ada di folder `web/` (Next.js, diekspor menjadi HTML statis). Isi folder utama repo adalah hasil bangunnya, jadi **jangan mengubah HTML langsung**.

- Harga dan paket: `web/data/drips.json`
- Tulisan (FAQ, area, panduan, legal): `web/data/content.json`
- Nomor WhatsApp: `web/lib/site.js`
- Warna dan tata letak: `web/app/globals.css`
- Foto: `web/public/images/` (pakai nama file baru saat mengganti, supaya tidak tertahan cache)

Lalu di `web/`: `npm install`, `npm run publish-site` (bangun dan salin ke folder utama), cek di 390px dan 1280px, buka pull request dan pratinjau (`npm run preview-file`). `main` langsung tayang, jadi gabungkan hanya setelah pemilik setuju.
