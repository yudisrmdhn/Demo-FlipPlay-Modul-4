# FlipPlay – Backend

## 1. Deskripsi Proyek

FlipPlay Backend merupakan bagian server-side dari aplikasi FlipPlay, sebuah platform streaming media berbasis web untuk mengelola konten film dan anime.

Backend dikembangkan menggunakan Laravel dan MySQL dengan arsitektur REST API. Backend bertanggung jawab menangani autentikasi pengguna, pengelolaan data media, koleksi pengguna, serta pembatasan hak akses berdasarkan role User dan Creator.

## 2. Teknologi yang Digunakan

- PHP
- Laravel
- MySQL
- REST API
- Composer
- Postman
- Laragon

## 3. Fitur Backend

### A. Autentikasi
- Registrasi pengguna.
- Login menggunakan email dan password.
- Autentikasi menggunakan access token.
- Menampilkan informasi pengguna yang sedang login.
- Logout pengguna.

### B. Pengelolaan Media
- Mengambil daftar media.
- Mengambil detail media.
- Menambahkan media baru.
- Memperbarui informasi media.
- Menghapus media.
- Mengunggah dan menyimpan thumbnail media.

### C. Pengelolaan Koleksi
- Menampilkan koleksi pengguna.
- Menambahkan media ke koleksi.
- Menghapus media dari koleksi.

### D. Role dan Hak Akses
- User dapat mengakses fitur umum dan koleksi pribadi.
- Creator dapat mengelola konten media.
- Endpoint Creator dilindungi middleware autentikasi dan role.

## 4. Struktur Folder Backend

```text
backend/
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
├── config/
├── database/
├── public/
├── resources/
├── routes/
│   ├── api.php
│   ├── console.php
│   └── web.php
│
├── storage/
├── tests/
├── .env.example
├── artisan
├── composer.json
├── composer.lock
└── README.md
```

## 5. Persyaratan Instalasi

Pastikan perangkat telah memiliki:
1. PHP sesuai persyaratan Laravel.
2. Composer.
3. MySQL atau MariaDB.
4. Laragon.
5. Visual Studio Code.
6. Postman (opsional untuk pengujian API).

## 6. Langkah Instalasi Backend

### A. Clone Repository

```bash
git clone [URL_REPOSITORY]
```

Masuk ke folder backend:

```bash
cd nama-folder-backend
```

### B. Instalasi Dependency

```bash
composer install
```

### C. Konfigurasi Environment

Salin `.env.example` menjadi `.env` menggunakan PowerShell:

```powershell
Copy-Item .env.example .env
```

Buat application key:

```bash
php artisan key:generate
```

### D. Konfigurasi Database

1. Jalankan Laragon.
2. Aktifkan MySQL.
3. Buka phpMyAdmin.
4. Buat database bernama `flipplay`.
5. Atur konfigurasi database pada file `.env`:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=flipplay
DB_USERNAME=root
DB_PASSWORD=
```

Sesuaikan username dan password dengan konfigurasi MySQL masing-masing.

### E. Migrasi Database

```bash
php artisan migrate
```

### F. Konfigurasi Storage

```bash
php artisan storage:link
```

### G. Menjalankan Backend

```bash
php artisan serve
```

Backend berjalan secara default pada:

`http://127.0.0.1:8000`

## 7. Endpoint API

| Method | Endpoint | Fungsi |
|---|---|---|
| POST | `/api/auth/register` | Registrasi |
| POST | `/api/auth/login` | Login |
| GET | `/api/auth/me` | Informasi pengguna |
| POST | `/api/auth/logout` | Logout |
| GET | `/api/media` | Daftar media |
| GET | `/api/media/{media}` | Detail media |
| GET | `/api/my/collection` | Daftar koleksi |
| POST | `/api/my/collection` | Tambah koleksi |
| DELETE | `/api/my/collection/{media}` | Hapus koleksi |
| POST | `/api/creator/media` | Tambah media |
| PUT | `/api/creator/media/{media}` | Ubah media |
| DELETE | `/api/creator/media/{media}` | Hapus media |

Endpoint yang membutuhkan autentikasi menggunakan access token. Endpoint Creator juga memerlukan role Creator.

## 8. Integrasi dengan Frontend

Backend menyediakan REST API yang digunakan oleh frontend FlipPlay untuk melakukan:
- Autentikasi pengguna.
- Pengambilan data katalog media.
- Pengelolaan koleksi pengguna.
- Pengelolaan konten Creator.

Frontend berkomunikasi dengan backend melalui alamat API:

`http://127.0.0.1:8000/api`

---

**FlipPlay – Backend**  
Praktikum Pemrograman Web  
Program Studi Informatika  
Universitas Muhammadiyah Malang
