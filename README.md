# Bengkel Mobil G10

> AXIS 2026 | Frontend Development Competition | GALAKSI 2026

**Kategori:** A. Business & Enterprise Digitalization

**Tim:** Benva

**Perguruan Tinggi:** Universitas Islam Negeri Sultan Syarif Kasim Riau

**Status proyek:** Siap dinilai

## 1. Ringkasan Proyek

Bengkel mobil skala kecil sering mencatat antrean, rincian biaya, dan pembayaran secara manual. Akibatnya pelanggan harus datang atau menghubungi bengkel untuk mengetahui jadwal dan status kendaraan, sedangkan pemilik sulit memantau pesanan serta merekap pendapatan.

Bengkel Mobil G10 adalah aplikasi web untuk mengelola booking servis dari pengajuan keluhan sampai kwitansi. Targetnya ada dua: pelanggan (pemilik mobil) yang ingin memesan jadwal dan memantau pengerjaan, serta pemilik bengkel yang mengatur teknisi, biaya, pembayaran, dan laporan. Manfaat yang diharapkan adalah antrean lebih teratur, biaya lebih transparan, dan rekap pendapatan otomatis.
## 2. Kategori Studi Kasus

Pilih **satu** kategori yang sesuai:

- **A. Business & Enterprise Digitalization:** digitalisasi proses bisnis, produk, transaksi, dan persediaan.
- **B. Organizational Management & Governance:** pengajuan layanan, persetujuan, dan pemantauan administrasi organisasi.
- **C. Collaborative Digital Enterprise Platform:** manajemen proyek, kolaborasi, pembagian tugas, dan ringkasan aktivitas.

**Kategori terpilih:** A. Business & Enterprise Digitalization, karena aplikasi mendigitalkan proses bisnis bengkel: pemesanan layanan, pencatatan jasa dan sparepart, transaksi pembayaran, dan pelaporan.

## 3. Fitur Utama

| No. | Fitur | Peran pengguna | Keterangan |
| --- | --- | --- | --- |
| 1 | Navigasi ke fitur utama | Semua | Beranda, login, dan menu samping yang menyesuaikan peran. |
| 2 | Pencarian dan penyaringan data | Owner | Cari pelanggan; saring laporan menurut tanggal dan metode bayar. |
| 3 | Booking dan pelacakan servis | Pelanggan | Isi data mobil dan jadwal, lalu pantau status sampai Lunas. |
| 4 | Pengelolaan pesanan dan biaya | Owner | Tentukan teknisi, ubah status, isi sparepart dan jasa. |
| 5 | Pembayaran dan kwitansi | Pelanggan dan Owner | QRIS dengan bukti transfer atau tunai, diverifikasi owner. |
| 6 | Data master dan laporan | Owner | Teknisi, layanan, sparepart, pengguna, grafik, dan unduh CSV. |

## 4. Teknologi yang Digunakan

- **Frontend:** HTML5, CSS3, dan JavaScript murni (tanpa framework), berbentuk *single page application* dengan routing berbasis hash.
- **Sumber data:** data simulasi yang disimpan di `localStorage` browser. Belum ada server atau database.
- **Tipografi:** Google Fonts (Poppins).
- **Hosting:** Netlify.


## 5. Alur Pengguna

1. Pelanggan mendaftar atau login, lalu mengisi form booking. Pesanan muncul berstatus **Menunggu**.
2. Owner membuka Kelola Pesanan, memilih teknisi, dan memperbarui status (**Disetujui**, **Dikerjakan**, **Selesai**).
3. Owner mengisi rincian biaya. Total tagihan terlihat oleh pelanggan.
4. Pelanggan memilih QRIS (unggah bukti) atau Tunai.
5. Owner memverifikasi pembayaran. Status menjadi **Lunas** dan kwitansi dapat dicetak.
6. Owner mengonfirmasi pesanan selesai. Data masuk ke riwayat dan laporan pendapatan.
   
## 6. Menjalankan Karya

Ekstrak berkas proyek lalu buka `index.html` di browser modern. Tidak perlu instalasi. Koneksi internet hanya diperlukan untuk memuat font.

## 7. Pengujian Fungsional

| Skenario | Hasil yang diharapkan | Hasil aktual | Status |
| --- | --- | --- | --- |
| Buka menu utama | Halaman tujuan tampil | Halaman yang diuji tampil tanpa galat JavaScript. | Lulus |
| Coba fitur utama | Hasil sesuai tugas pengguna | Booking, rincian biaya, bayar tunai, verifikasi, dan kwitansi berjalan. | Lulus |
| Navigasi papan ketik | Fokus dapat diikuti | Alur Pelanggan (login, booking, logout) dapat dijalankan dengan Tab dan Enter. | Lulus |
| Tampilan mobile | Antarmuka responsif | Pada lebar 390 px, halaman booking tidak bergeser ke samping. | Lulus |
## 8. Tautan Karya

- **Website yang sudah di-deploy:** https://bengkelg10.netlify.app/
- **Repository source code:** https://github.com/AbdielMaulanaZulfan/axis-2026-Benva-team
- **Video demo (maksimal 3 menit):** https://drive.google.com/file/d/1j-Ij_PiGuAS-mC_PGy2jsh0sZ74dsSfY/view?usp=drivesdk
- **Dokumen ringkasan PDF (3 sampai 5 halaman):** https://ap.wps.com/cms/docs/d/cbPaevtMEx9ayEiN?platform=pc&refer=copylink&sa=601.1359  

Pastikan seluruh tautan dapat diakses oleh dewan juri selama penjurian.

## 9. Akun Demonstrasi untuk Juri

Jika aplikasi memerlukan login, sediakan akun demonstrasi. **Kirimkan kredensial melalui kanal pengumpulan resmi atau jalur privat panitia, bukan di README publik.**

## 10. Tim Pengembang

- Abdiel Maulana Zulfan
- Violyn Dama Chiskania

## 11. Lisensi dan Atribusi

- **Lisensi karya:** MIT License.
- **Font:** Poppins dari Google Fonts (SIL Open Font License).
- **Aset:** gambar QRIS digunakan untuk simulasi pembayaran bengkel.

---

**AXIS 2026**  
*Where Innovation Meets Web Technology.*
