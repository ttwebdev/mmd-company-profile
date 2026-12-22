# Panduan Deploy PT Morris Megha Digital ke cPanel (Node.js + MySQL)

Panduan ini menyiapkan website **Next.js 16 + Prisma 7 + MySQL + Dashboard CMS** agar berjalan stabil di **cPanel (Setup Node.js App / Phusion Passenger)**.

---

## Prasyarat di cPanel
- Fitur **Setup Node.js App** aktif dengan **Node.js v20 atau v22** (minimal Node 20.9+).
- Fitur **MySQL Databases** aktif.
- Akses **Terminal** atau **SSH** di cPanel (sangat disarankan).

---

## Langkah 1 — Buat Database MySQL di cPanel
1. Buka menu **MySQL® Databases** (atau **Manage My Databases**) di cPanel.
2. Buat database baru, misalnya: `cpaneluser_mmd`.
3. Buat MySQL User baru beserta password kuat (hindari karakter `#` atau `@` agar tidak perlu URL-encode; jika ada karakter khusus, encode dengan `%40`, `%23`, dll.).
4. Pada bagian **Add User To Database**, hubungkan user tersebut ke database `cpaneluser_mmd` lalu centang **ALL PRIVILEGES** → **Make Changes**.

---

## Langkah 2 — Upload Source Code ke cPanel

### Opsi A (Direkomendasikan): Clone dari GitHub via cPanel Terminal / Git Version Control
Buka **Terminal** di cPanel, lalu jalankan:
```bash
cd ~
git clone https://github.com/ttwebdev/mmd-company-profile.git mmd-app
cd ~/mmd-app
```

### Opsi B: Upload ZIP via File Manager
Upload semua file project ke folder `/home/<cpaneluser>/mmd-app` (**kecuali** `node_modules/`, `.next/`, dan `.env` lokal).

> **Tip RAM Shared Hosting (< 2 GB):** Jika `npm run build` di cPanel terkena limit memori (OOM), Anda bisa menjalankan `npm run build` di komputer lokal terlebih dahulu, lalu upload folder `.next/` (hasil build) ke `/home/<cpaneluser>/mmd-app/.next`.

---

## Langkah 3 — Buat File `.env` Produksi
Di folder `/home/<cpaneluser>/mmd-app`, salin `.env.example` menjadi `.env` dan sesuaikan nilainya:

```env
NODE_ENV=production

# Database MySQL cPanel
DATABASE_URL="mysql://cpaneluser_dbuser:PASSWORD_DB@127.0.0.1:3306/cpaneluser_mmd"
MYSQL_CONNECTION_LIMIT=3

# Domain & Kontak Perusahaan (bisa diubah kapan saja lewat /admin)
NEXT_PUBLIC_SITE_URL=https://meghadigital.co.id
NEXT_PUBLIC_CONTACT_EMAIL=info@meghadigital.co.id
NEXT_PUBLIC_CONTACT_PHONE=+62 21 0000 0000
NEXT_PUBLIC_CONTACT_WHATSAPP=6281200000000
NEXT_PUBLIC_OFFICE_ADDRESS=Alamat Lengkap Kantor PT Morris Megha Digital

# WAJIB: Buat random secret 64 karakter hex (jalankan: node -e "console.log(require('crypto').randomBytes(32).toString('hex'))")
ADMIN_SESSION_SECRET=GANTI_DENGAN_64_CHAR_RANDOM_HEX

# Email Notifikasi Form Kontak (pilih Resend ATAU SMTP cPanel)
CONTACT_RECIPIENT_EMAIL=info@meghadigital.co.id
SMTP_HOST=mail.meghadigital.co.id
SMTP_PORT=465
SMTP_SECURE=true
SMTP_USER=info@meghadigital.co.id
SMTP_PASS=PASSWORD_EMAIL_CPANEL
SMTP_FROM=info@meghadigital.co.id
```

---

## Langkah 4 — Konfigurasi "Setup Node.js App" di cPanel
1. Buka menu **Setup Node.js App** → klik **Create Application**.
2. Isi konfigurasi berikut:
   - **Node.js version:** `20.x` atau `22.x`
   - **Application mode:** `Production`
   - **Application root:** `mmd-app`
   - **Application URL:** domain utama Anda (contoh: `meghadigital.co.id`)
   - **Application startup file:** `server.js`
3. Klik **Create**.

---

## Langkah 5 — Install Dependencies, Push Database & Seed Akun Admin
1. Di halaman **Setup Node.js App**, salin perintah **Enter to the virtual environment** (misalnya `source /home/cpaneluser/nodevenv/mmd-app/20/bin/activate && cd /home/cpaneluser/mmd-app`).
2. Paste dan jalankan di **cPanel Terminal**:
   ```bash
   # 1. Install seluruh paket
   npm install

   # 2. Sinkronkan tabel Prisma ke MySQL cPanel
   npx prisma db push

   # 3. Buat akun Admin pertama di MySQL (password otomatis di-hash scrypt)
   ADMIN_SEED_EMAIL="info@meghadigital.co.id" ADMIN_SEED_PASSWORD="PASSWORD_ADMIN_ANDA" node scripts/seed-admin.mjs

   # 4. Build produksi Next.js + Prisma Client
   npm run build
   ```
3. Kembali ke **Setup Node.js App** di cPanel → klik **Restart**.

---

## Langkah 6 — Verifikasi Setelah Deploy
1. Buka `https://domain-anda.co.id` — pastikan seluruh halaman (`/`, `/tentang-kami`, `/layanan`, `/portofolio`, `/berita`, `/keunggulan`, `/kontak`) tampil normal dan SSL (HTTPS) aktif.
2. Buka `https://domain-anda.co.id/admin` — login menggunakan email & password yang dibuat pada Langkah 5.
3. Uji unggah gambar portofolio / berita dari CMS untuk memastikan folder `uploads/` memiliki izin tulis (`chmod 755 uploads`).

---

## Update Aplikasi di Masa Mendatang
Saat ada update baru di GitHub:
```bash
# Masuk ke virtual environment Node.js cPanel terlebih dahulu, lalu:
git pull origin main
npm install
npx prisma db push
npm run build
```
Lalu klik **Restart** di menu **Setup Node.js App** (atau jalankan `mkdir -p tmp && touch tmp/restart.txt`).

> **Penting:** Folder `uploads/` menyimpan gambar portofolio dan berita yang diunggah lewat CMS — pastikan folder ini di-backup secara berkala dan tidak dihapus saat update.

