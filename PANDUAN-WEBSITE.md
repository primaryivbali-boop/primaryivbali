# Panduan tetap website Primary IV Bali

Versi 5, 2 Januari 2027. Website dibuat dengan Next.js, bertema biru laut, dengan gambar kantong infus Primary IV Bali dan alur langsung ke WhatsApp. Menggantikan panduan versi 4. Baca file ini sebelum mengubah apa pun di primaryivbali.com. Kalau permintaan baru bertentangan dengan panduan ini, tanyakan dulu, ubah panduannya, lalu websitenya.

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

Tujuannya satu ketukan dari mana saja ke WhatsApp. **Tidak ada form, kalkulator, atau "Plan your visit"** (permintaan pemilik).

1. Hero: judul "Fast IV Drip, More Bali", kalimat pemilik, tombol **Book on WhatsApp**, tombol **See Drips & Prices**, tiga fakta (24 Hours, Professional doctors & nurses, 30 min tergantung lokasi dan lalu lintas), dan foto milik pemilik.
2. Kartu drip langsung di bawah hero: gambar, harga, tombol Book on WhatsApp. Tautan kecil ke halaman detail.
3. Pesan WhatsApp sudah menyebut paket.

Di HP ada bar hijau "Book on WhatsApp" selebar layar di bawah; di beranda bar ini baru muncul setelah seluruh hero tergulir lewat, supaya tidak menutupi foto. Di layar besar berupa tombol bulat di kanan bawah.

## 4. Urutan beranda (jangan diubah)

1. Navbar: **selalu putih** supaya logo terbaca. Drips, How it works, Areas, FAQ, mata uang, Book
2. Hero terang: teks, dua tombol, dan kotak tiga fakta di kiri, foto utuh di kanan (tidak tertutup apa pun). Kotak fakta: tiga kolom sejajar, masing-masing ikon, angka, dan label **satu baris**; catatan lokasi dan lalu lintas ditaruh di baris bawah kotak. Di HP urutannya judul (satu baris), kalimat, dua tombol bersebelahan, foto, tiga fakta. **Foto harus tampil utuh di layar pertama HP, tidak boleh terpotong** (permintaan pemilik), jadi jangan beri potongan `object-fit` pada foto itu
3. Choose your drip
4. Baris kepercayaan
5. Bali Belly: kantong besar, daftar centang, harga
6. Tiga langkah
7. Kartu villa
8. Area layanan dengan peta interaktif
9. Testimoni: **disembunyikan sampai ada ulasan asli**
10. Empat jaminan
11. FAQ
12. Ajakan terakhir berlatar biru tua
13. Footer

## 5. Gaya visual (jangan diubah)

Putih untuk latar, biru laut untuk identitas, hijau WhatsApp **hanya untuk tombol booking**.

| Token | Hex | Untuk |
|---|---|---|
| ink | `#102A3C` | teks |
| muted | `#4F6577` | teks sekunder |
| blue | `#0B6A94` | logo, tautan, pilihan aktif, ikon |
| blue-deep | `#0A4A6B` | ajakan terakhir |
| sky | `#E5F3F7` | latar halaman dalam |
| hero | gradasi terang `#E9F6F9` ke putih | hero beranda |
| gelap | gradasi `#06324A` ke `#0B6A94` | ajakan terakhir |
| mist | `#F4F9FB` | section selang-seling |
| sand | `#FDF6EE` | section hangat |
| cta | `#25D366` dengan teks `#06250F` | tombol booking |
| alert | `#C2462B` | titik peta dan peringatan |
| peach | `#FDEBE4` | peringatan |
| line | `#DBE8EE` | garis |

- Warna teks dan tombol harus lolos kontras 4,5:1.
- Font: General Sans 600 (judul), Satoshi (isi), Instrument Serif Italic (satu frasa aksen per judul).
- Radius: kartu 28px, tombol pil. Lebar isi 1180px. Ikon: Phosphor Light.
- Gerak: halus dan singkat, berhenti kalau pengunjung memilih "reduce motion".

### Gambar produk

- Kartu drip memakai gambar kantong infus buatan sendiri berlabel Primary IV Bali. Foto orang hanya di hero dan galeri, dan hanya foto dari pemilik sendiri.
- Foto hero (`web/public/images/hero-villa-v1-*.webp`, dibuat dengan `web/art/hero.py`): tas perawat dan orang yang bukan pasien dipotong, hanya cahaya dan warna yang dirapikan. Wajah dan tubuh tidak boleh diubah.
- Warna cairan: Bali Belly toska, Immune Booster kuning, Hangover merah muda. Warna hanya pembeda, bukan warna obat asli. Footer menulis bahwa gambar ini ilustrasi.
- Gambar dibuat oleh `web/art/bags.mjs`, lalu `web/art/webp.py` dan `web/art/share.mjs` (gambar saat tautan dibagikan).
- Jangan memakai gambar, logo, atau nama klinik pesaing.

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

`/`, `/drips/bali-belly/`, `/drips/immune-booster/`, `/drips/hangover/`, `/bali-iv-drip-whatsapp/` (nomor, jam, area; dibuat untuk pencarian ChatGPT), `/mobile-iv-drip-bali/`, `/bali-belly-doctor-nurse/`, `/how-it-works/`, `/faq/`, `/legal/terms/`, `/legal/privacy/`, `/legal/medical-consent/`, `/legal/refund/`, ditambah halaman `/areas/…` dan `/guides/…` untuk SEO. Alamat versi lama dialihkan lewat `.htaccess`.

## 8. Tulisan dan klaim

- Kalimat pendek dan konkret. Pakai "may help" atau "supports", bukan "cures", "guaranteed", atau "instant".
- Jangan mengarang jumlah tamu, ulasan, rating, izin, waktu tiba, atau "paling populer".
- Fakta medis dari Better Health Channel, healthdirect, atau Smartraveller, dengan tautan.
- Setiap halaman punya title, description, dan data terstruktur sendiri untuk Google dan ChatGPT.

- Kotak merah "Go to a hospital instead" **dihapus atas permintaan pemilik**. Jangan dipasang lagi. Peringatan singkat di footer, peringatan metanol (Hangover), dan catatan demam atau dengue (Immune Booster) tetap ada.

- FAQ beranda dan halaman `/faq/` memakai **tujuh pertanyaan dari pemilik, ditambah satu soal bayar setelah treatment** (`faq` di `web/data/content.json`). Jangan diubah tanpa permintaan. Waktu tiba "sekitar 30 menit, tergantung lokasi dan lalu lintas" dan "bayar setelah treatment" berasal dari pemilik.

## 9. Yang masih ditunggu dari pemilik

- Konfirmasi: perawat terdaftar, dokter siaga, kunjungan malam, kuitansi asuransi, alat steril sekali pakai, durasi 45 sampai 60 menit
- Nama dokter, nomor SIP, nama klinik atau badan usaha, jam buka, email, Instagram
- Persetujuan isi halaman legal, terutama aturan pembatalan dan refund
- Ulasan asli

## 10. Cara mengubah

Kode ada di folder `web/` (Next.js, diekspor menjadi HTML statis). Isi folder utama repo adalah hasil bangunnya, jadi **jangan mengubah HTML langsung**.

- Harga dan paket: `web/data/drips.json`
- Tulisan (FAQ, area, panduan, legal): `web/data/content.json`
- Nomor WhatsApp: `web/lib/site.js`
- Warna dan tata letak: `web/app/globals.css`
- Gambar: `web/public/images/` (pakai nama file baru saat mengganti, supaya tidak tertahan cache)

Lalu di `web/`: `npm install`, `npm run publish-site` (bangun dan salin ke folder utama), cek di 390px dan 1280px, buka pull request dan pratinjau (`npm run preview-file`). `main` langsung tayang, jadi gabungkan hanya setelah pemilik setuju.

## Galeri "Patients Treated with Care"

- Letak: beranda, bagian harga, di bawah kartu drip dan di atas tarif kunjungan malam serta ongkos Ubud.
- Foto bergeser otomatis ke samping, berhenti saat disentuh atau diarahkan kursor.
- Galeri baru muncul kalau sudah ada foto. Ini pengecualian dari aturan "tanpa foto orang": hanya foto pasien Primary IV Bali sendiri yang sudah setuju ditampilkan.
- Jangan memakai foto usaha lain (termasuk dari Google Maps), foto stok, atau gambar AI sebagai pasien.
- Jangan menulis jumlah pasien yang tidak bisa dibuktikan.
- Menambah foto: `python3 art/pasien.py FOLDER_FOTO` di folder `web/`, lalu `node publish.mjs`. Skrip ini memotong foto dan membuang data lokasi GPS.

## Logo

- Tulisan "PRIMARY" dengan huruf I biasa, lalu "IV BALI" kecil di sampingnya. Jangan mengganti huruf I dengan bentuk tetesan atau gambar lain (permintaan pemilik).
- Logo yang sama dipakai di header, footer, dan label gambar kantong drip (`web/art/bags.mjs`).
- Kalau gambar diubah, beri nama file baru (misalnya akhiran `-v3`) agar HP pengunjung tidak menampilkan gambar lama dari cache.

## Halaman SEO (kata kunci dari pemilik)

Satu halaman untuk satu maksud pencarian, bukan satu halaman per kata kunci (Google menganggap itu spam).

| Maksud pencarian | Halaman |
|---|---|
| mobile iv drip, iv infusion, iv hydration, near me | `/mobile-iv-drip-bali/` |
| bali belly doctor, nurse, home care | `/bali-belly-doctor-nurse/` |
| bali belly iv, drip, treatment | `/drips/bali-belly/` |
| hangover drip, iv, at home, near me | `/drips/hangover/` |
| vitamin drip, immune booster | `/drips/immune-booster/` |
| iv drip canggu, seminyak, uluwatu, ubud | `/areas/…` |
| cara mengobati bali belly | `/guides/bali-belly/` |
| obat, antibiotik, diare | `/guides/bali-belly-medicine/` |
| gejala, kapan ke dokter | `/guides/bali-belly-when-to-see-a-doctor/` |

- Pemilik meminta frasa **"IV Drips Come to your Villa"** di halaman SEO, sebagai pengganti "bali belly homecare". Jangan pakai nama "Bali Belly Homecare". Judul beranda tidak ikut diubah.
- Jangan menulis janji sembuh ("cure"). Panduan medis selalu menyebut sumbernya.
- Halaman `/mobile-iv-drip-bali/` dan `/bali-belly-doctor-nurse/`: `web/data/landing.js`. Harga di sana mengikuti `drips.json` otomatis.
