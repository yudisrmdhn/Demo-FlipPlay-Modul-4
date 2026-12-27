# FlipPlay – Platform Streaming Media

## 1. Deskripsi Proyek

FlipPlay merupakan aplikasi berbasis web yang dikembangkan sebagai proyek Praktikum Pemrograman Web. Aplikasi ini menyediakan platform untuk melihat dan mengelola konten media berupa film dan anime.

FlipPlay memiliki dua jenis pengguna, yaitu **User** dan **Creator**. User dapat melihat daftar media dan mengelola koleksi pribadinya, sedangkan Creator memiliki akses untuk menambahkan, mengubah, dan menghapus konten media.

Aplikasi ini dikembangkan menggunakan Laravel sebagai backend dan HTML, CSS, serta JavaScript sebagai frontend. Komunikasi antara frontend dan backend dilakukan melalui REST API.

## 2. Teknologi yang Digunakan

### Backend
- PHP
- Laravel
- MySQL
- REST API
- Composer

### Frontend
- HTML
- CSS
- JavaScript

### Tools Pengembangan
- Visual Studio Code
- Laragon
- Postman
- Web Browser
- Git dan GitHub

## 3. Fitur yang Diimplementasikan

### A. Autentikasi Pengguna
- Registrasi akun baru.
- Login menggunakan email dan password.
- Autentikasi menggunakan access token.
- Menampilkan informasi pengguna yang sedang login.
- Logout dari aplikasi.

### B. Katalog Media
- Menampilkan daftar media yang tersedia.
- Melihat detail media.
- Menampilkan informasi judul, tipe media, genre, tahun, dan thumbnail.
- Mengakses katalog media tanpa harus login.

### C. Koleksi Pengguna
- Menambahkan media ke koleksi pribadi.
- Menampilkan daftar koleksi pengguna.
- Menghapus media dari koleksi pribadi.
- Mengelola koleksi berdasarkan akun yang sedang login.

### D. Creator Studio
- Menambahkan konten media baru.
- Mengubah informasi media.
- Menghapus konten media.
- Mengunggah thumbnail media.

### E. Hak Akses Berdasarkan Role
- User dapat mengakses katalog media dan koleksi pribadi.
- Creator dapat mengakses fitur pengelolaan konten melalui Creator Studio.
- Akses fitur Creator dibatasi berdasarkan role pengguna.

## 4. Struktur Folder Proyek

```text
demo_flipplay_modul_6/
│
├── app/
│   └── Http/
│       ├── Controllers/
│       │   ├── CollectionController.php
│       │   ├── Controller.php
│       │   ├── MediaController.php
│       │   └── AuthController.php
│       │
│       ├── Requests/
│       │   ├── StoreMediaRequest.php
│       │   └── UpdateMediaRequest.php
│       │
│       └── Resources/
│           ├── MediaResource.php
│           └── UserResource.php
│
├── bootstrap/
│
├── config/
│
├── database/
│
├── frontend/
│   ├── css/
│   │   └── style.css
│   │
│   ├── js/
│   │   ├── api.js
│   │   ├── auth.js
│   │   ├── creators.js
│   │   └── media.js
│   │
│   ├── creator-studio.html
│   ├── index.html
│   ├── login.html
│   └── register.html
│
├── public/
│
├── resources/
│
├── routes/
│   ├── api.php
│   ├── console.php
│   └── web.php
│
├── storage/
│
├── tests/
│
├── .env.example
├── .gitignore
├── artisan
├── composer.json
├── composer.lock
├── package.json
├── phpunit.xml
└── README.md
```

### Keterangan Folder

- `app/Http/Controllers/`: Menangani proses autentikasi, pengelolaan media, dan koleksi pengguna.
- `app/Http/Requests/`: Menangani validasi data media.
- `app/Http/Resources/`: Mengatur format data yang dikirim melalui API.
- `app/Models/`: Menyimpan model untuk interaksi dengan database.
- `database/`: Menyimpan migration dan konfigurasi database.
- `frontend/`: Menyimpan halaman tampilan aplikasi.
- `frontend/css/`: Menyimpan file stylesheet.
- `frontend/js/`: Menyimpan JavaScript untuk autentikasi, komunikasi API, dan pengelolaan media.
- `routes/api.php`: Mendefinisikan endpoint REST API.
- `storage/`: Menyimpan file aplikasi, termasuk thumbnail media.
- `tests/`: Menyimpan file pengujian aplikasi.

## 5. Persyaratan Instalasi

Sebelum menjalankan proyek, pastikan perangkat sudah memiliki:

1. PHP sesuai dengan persyaratan versi Laravel pada proyek.
2. Composer.
3. MySQL atau MariaDB.
4. Laragon atau lingkungan server lokal sejenis.
5. Visual Studio Code.
6. Web Browser.

## 6. Langkah Instalasi dan Konfigurasi

### A. Clone Repository

Buka terminal atau PowerShell, kemudian jalankan perintah:

```bash
git clone [URL_REPOSITORY]
```

Masuk ke folder proyek:

```bash
cd demo_flipplay_modul_6
```

Ganti `[URL_REPOSITORY]` dengan URL repository GitHub proyek FlipPlay.

### B. Instalasi Dependency Backend

Jalankan perintah berikut untuk menginstal seluruh dependency Laravel:

```bash
composer install
```

### C. Konfigurasi Environment

Salin file `.env.example` menjadi `.env`.

Untuk pengguna Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

Kemudian buat application key:

```bash
php artisan key:generate
```

### D. Konfigurasi Database

1. Jalankan Laragon.
2. Aktifkan Apache dan MySQL.
3. Buka phpMyAdmin.
4. Buat database baru dengan nama `flipplay`.
5. Buka file `.env` pada folder utama proyek.
6. Sesuaikan konfigurasi database berikut:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=flipplay
DB_USERNAME=root
DB_PASSWORD=
```

Sesuaikan username dan password dengan konfigurasi MySQL pada perangkat masing-masing.

### E. Migrasi Database

Setelah database berhasil dibuat dan konfigurasi `.env` disesuaikan, jalankan:

```bash
php artisan migrate
```

Perintah tersebut digunakan untuk membuat tabel-tabel database berdasarkan migration yang tersedia pada proyek.

### F. Konfigurasi Penyimpanan File

Jalankan perintah berikut:

```bash
php artisan storage:link
```

Perintah ini digunakan untuk membuat symbolic link agar file yang disimpan pada storage dapat diakses melalui folder public.

### G. Menjalankan Backend

Jalankan server Laravel menggunakan perintah:

```bash
php artisan serve
```

Jika berhasil, backend dapat diakses melalui alamat:

```text
http://127.0.0.1:8000
```

### H. Konfigurasi Frontend

1. Buka folder `frontend` menggunakan Visual Studio Code.
2. Buka file `frontend/js/api.js`.
3. Pastikan alamat API mengarah ke backend Laravel:

```javascript
const API_BASE_URL = "http://127.0.0.1:8000/api";
```

4. Pastikan backend Laravel sudah berjalan.
5. Jalankan frontend menggunakan ekstensi Live Server pada Visual Studio Code.
6. Buka halaman `index.html` melalui browser.

**Catatan:** Backend dan frontend harus berjalan bersamaan agar frontend dapat berkomunikasi dengan REST API.

## 7. Cara Penggunaan Aplikasi

### A. Registrasi
1. Buka halaman Register.
2. Masukkan data akun yang diperlukan.
3. Kirim formulir registrasi.
4. Setelah berhasil, lanjutkan ke halaman Login.

### B. Login
1. Buka halaman Login.
2. Masukkan email dan password.
3. Tekan tombol Login.
4. Jika autentikasi berhasil, pengguna akan diarahkan ke halaman utama.

### C. Melihat Katalog Media
1. Buka halaman utama FlipPlay.
2. Lihat daftar film dan anime yang tersedia.
3. Pilih media untuk melihat informasi detailnya.

### D. Mengelola Koleksi
1. Login menggunakan akun pengguna.
2. Pilih media yang ingin disimpan.
3. Tambahkan media ke koleksi pribadi.
4. Buka bagian koleksi untuk melihat media yang telah disimpan.
5. Hapus media dari koleksi jika sudah tidak diperlukan.

### E. Menggunakan Creator Studio
1. Login menggunakan akun dengan role Creator.
2. Buka halaman Creator Studio.
3. Tambahkan konten media melalui formulir yang tersedia.
4. Isi informasi media dan unggah thumbnail.
5. Gunakan fitur edit untuk memperbarui informasi media.
6. Gunakan fitur hapus untuk menghapus konten media.

## 8. Endpoint API

Beberapa endpoint API yang digunakan dalam aplikasi FlipPlay:

| Method | Endpoint | Fungsi |
|---|---|---|
| POST | `/api/auth/register` | Registrasi pengguna |
| POST | `/api/auth/login` | Login pengguna |
| GET | `/api/auth/me` | Mengambil informasi pengguna |
| POST | `/api/auth/logout` | Logout pengguna |
| GET | `/api/media` | Menampilkan daftar media |
| GET | `/api/media/{media}` | Menampilkan detail media |
| GET | `/api/my/collection` | Menampilkan koleksi pengguna |
| POST | `/api/my/collection` | Menambahkan koleksi |
| DELETE | `/api/my/collection/{media}` | Menghapus koleksi |
| POST | `/api/creator/media` | Menambahkan media |
| PUT | `/api/creator/media/{media}` | Memperbarui media |
| DELETE | `/api/creator/media/{media}` | Menghapus media |

Endpoint yang memerlukan autentikasi menggunakan access token. Endpoint Creator juga memerlukan role Creator.

## 9. Dokumentasi

Repository ini menyediakan dokumentasi melalui file README.md yang berisi:
- Deskripsi singkat proyek.
- Teknologi yang digunakan.
- Daftar fitur yang telah diimplementasikan.
- Struktur folder proyek.
- Persyaratan instalasi.
- Langkah instalasi dan konfigurasi.
- Cara menjalankan backend dan frontend.
- Cara penggunaan aplikasi.
- Daftar endpoint API.

---

**FlipPlay – Praktikum Pemrograman Web**  
Program Studi Informatika  
Universitas Muhammadiyah Malang
