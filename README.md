# Frontend Sistem Informasi Perpustakaan

Project ini merupakan implementasi frontend dari REST API Sistem Informasi Perpustakaan berikut:

https://github.com/afrizal423/Golang-Perpustakaan-Restful-API

Frontend dibuat sebagai bagian dari test pembuatan tampilan aplikasi berdasarkan API yang telah disediakan.

## Pendekatan Implementasi

Frontend dibangun menggunakan pendekatan Single Page Application atau SPA. Aplikasi memiliki halaman login, dashboard admin, serta halaman pengelolaan data perpustakaan.

Autentikasi dilakukan menggunakan JWT. Setelah login berhasil, token disimpan ke localStorage dan dikirim pada setiap request ke endpoint admin melalui header Authorization.

Data buku diambil dari endpoint publik API, sedangkan halaman admin disiapkan untuk mengakses endpoint yang membutuhkan token.

## Teknologi yang Digunakan

* React
* TypeScript
* Vite
* Tailwind CSS
* Axios
* React Router DOM
* Lucide React
* Go Fiber REST API sebagai backend
* MySQL sebagai database backend

## Struktur Halaman

Aplikasi memiliki beberapa halaman utama:

* `/login` - halaman login admin
* `/dashboard` - halaman dashboard utama
* `/buku` - halaman data buku
* `/jenis-buku` - halaman jenis buku
* `/penulis` - halaman penulis buku
* `/penerbit` - halaman penerbit buku
* `/peminjaman` - halaman peminjaman buku
* `/denda` - halaman denda keterlambatan

## Fitur

* Login admin menggunakan JWT
* Penyimpanan token ke localStorage
* Proteksi halaman dashboard menggunakan token
* Sidebar navigation
* Dashboard admin
* Menampilkan data buku dari API
* Tampilan halaman jenis buku
* Tampilan halaman penulis
* Tampilan halaman penerbit
* Tampilan halaman peminjaman
* Tampilan halaman denda
* Responsive layout

## Integrasi API

Base URL API yang digunakan:

```txt
http://localhost:8001/api/v1
```

Endpoint yang digunakan:

```txt
POST /login
GET /buku
GET /admin/buku/jenbuk
GET /admin/buku/author
GET /admin/buku/penbuk
GET /admin/peminjaman
GET /admin/denda
```

Untuk endpoint admin, request menggunakan header:

```txt
Authorization: Bearer <token>
```

## Cara Menjalankan Project

Clone repository:

```bash
git clone https://github.com/ArsPerpetua/frontend-perpustakaan-rest-api.git
cd frontend-perpustakaan-rest-api
```

Install dependency:

```bash
npm install
```

Jalankan project:

```bash
npm run dev
```

Frontend berjalan di:

```txt
http://localhost:5173
```

Backend API berjalan di:

```txt
http://localhost:8001/api/v1
```

## Akun Login

```txt
Username: admin
Password: admin
```

## Catatan

Backend API perlu dijalankan secara lokal terlebih dahulu agar fitur login dan pengambilan data dari API dapat berjalan.

Repository backend yang digunakan:

https://github.com/afrizal423/Golang-Perpustakaan-Restful-API

## Screenshot

Tambahkan screenshot aplikasi pada bagian ini.

### Login

![Login](public/screenshots/login.png)

### Dashboard

![Dashboard](public/screenshots/dashboard.png)

### Data Buku

![Data Buku](public/screenshots/buku.png)

## Demo

Demo online belum tersedia. Project dapat dijalankan secara lokal dengan mengikuti langkah instalasi di atas.
