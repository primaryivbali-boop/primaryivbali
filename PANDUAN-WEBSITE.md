# Panduan tetap website Primary IV Bali

Versi 2, 30 Desember 2026. Diadaptasi dari spesifikasi "Island Clinical" yang dikirim pemilik, dan menggantikan panduan versi 1. Baca file ini sebelum mengubah apa pun di primaryivbali.com. Kalau permintaan baru bertentangan dengan panduan ini, tanyakan dulu, ubah panduannya, lalu websitenya.

## 1. Ringkasan

| Item | Detail |
|---|---|
| Brand | Primary IV Bali |
| Layanan | IV drip panggilan ke villa, hotel, atau rumah di Bali |
| Target utama | Turis asing, terutama Australia, dan ekspat yang sedang sakit perut, hangover, atau kelelahan |
| Tujuan | Pengunjung booking lewat WhatsApp dalam waktu kurang dari 60 detik |
| Bahasa website | Inggris. Bahasa Indonesia di fase 2 |
| Nomor WhatsApp | **Belum ada.** Nomor di spesifikasi awal bukan milik pemilik dan tidak boleh dipakai |

## 2. Keputusan pemilik yang mengikat

- Paket, isi, dan harga mengikuti sumber harga pemilik (`/mnt/project-files/site/SUMBER-HARGA.md`), bukan tabel harga di spesifikasi awal.
- GERD Relief tidak ditampilkan karena tidak ada di sumber harga itu.
- Versi baru hanya tayang setelah pemilik menyetujui pratinjaunya.

## 3. Alur konversi (jangan diubah)

1. Hero: apa layanannya, datang ke mana, tombol Book.
2. Pilih drip dari kartu, lihat isi dan harga dalam mata uang sendiri.
3. Satu ketukan ke WhatsApp. Pesan sudah menyebut paket, lalu Location, Number of people, Preferred time.

Tombol WhatsApp hijau selalu mengambang di kanan bawah, muncul setelah 2 detik atau scroll 300px. Sapaan kecil muncul setelah 8 detik dan tidak muncul lagi setelah ditutup.

## 4. Urutan beranda (jangan diubah)

1. Navbar: transparan di atas hero, jadi terang setelah scroll 80px. Drips, How it works, Areas, FAQ, mata uang, Book
2. Hero hijau tua, judul di tengah, tulisan PRIMARY samar di belakang
3. Carousel kartu drip yang masuk setengah ke hero
4. Marquee kepercayaan
5. Bali Belly: dua foto bertingkat, daftar centang, harga
6. Choose your drip: harga semua paket, tab Standard / Core / Prime, pilihan mata uang
7. Tiga langkah dengan angka besar
8. Dua kartu fitur horizontal
9. Area layanan dengan peta garis
10. Testimoni: **disembunyikan sampai ada ulasan asli**
11. Empat jaminan dalam grid garis tipis
12. FAQ
13. Ajakan terakhir berlatar hijau tua
14. Footer

## 5. Gaya visual (jangan diubah)

| Token | Hex | Untuk |
|---|---|---|
| ink | `#13201E` | teks |
| lagoon-900 | `#0D3532` | hero, tombol utama |
| lagoon-700 | `#17504A` | hover, ikon |
| seaglass | `#9CC9BC` | kata aksen dan tombol di latar gelap |
| seaglass-50 | `#EAF3EF` | kartu 1 |
| sand-50 | `#F6F1E9` | kartu 2, section selang-seling |
| coral-50 | `#F8EAE3` | kartu 3, peringatan |
| shell | `#FBFAF7` | latar halaman |
| clay | `#C46F45` | satu-satunya aksen hangat, dipakai hemat |
| line | `#E4E0D8` | garis pemisah |
| muted | `#5E6B68` | teks sekunder |

- Font: General Sans 600 (judul), Satoshi (isi), Instrument Serif Italic (satu frasa aksen per judul). Instrument Sans menjadi pengganti selama General Sans dan Satoshi belum bisa diunduh.
- Radius: kartu 28px, gambar 24px, tombol pil. Lebar isi 1180px.
- Ikon: Phosphor Light saja.
- Gerak: carousel dan marquee pelan, berhenti saat disentuh kursor. Foto kanan Bali Belly bergeser paling banyak 24px. Semua berhenti kalau pengunjung memilih "reduce motion".

Dilarang: gradien, glassmorphism, efek glow, emoji sebagai ikon, bayangan tebal, tiga kartu ikon sejajar yang berulang, dekorasi palem atau pura, dan headline klise seperti "Elevate your wellness".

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

- Nomor WhatsApp milik sendiri. Selama kosong, semua halaman `noindex`
- Konfirmasi: perawat terdaftar, dokter siaga, kunjungan malam, kuitansi asuransi, alat steril sekali pakai, durasi 45 sampai 60 menit
- Nama dokter, nomor SIP, nama klinik atau badan usaha, jam buka, email, Instagram
- Persetujuan isi halaman legal, terutama aturan pembatalan dan refund
- Foto asli, ulasan asli, dan waktu tiba rata-rata

## 10. Cara mengubah

1. Ubah file di `/mnt/project-files/site/source/` (`build.py`, `drips.json`, `style.css`, `site.js`), jangan mengubah HTML langsung.
2. Bangun ulang, jalankan `check.py`, lihat di 390px dan 1280px.
3. Buka pull request dan pratinjau. `main` langsung tayang, jadi gabungkan hanya setelah pemilik setuju.

Website dibuat sebagai HTML statis, bukan Next.js, karena Hostinger memasang isi repo apa adanya. Tampilan dan perilakunya mengikuti spesifikasi.
