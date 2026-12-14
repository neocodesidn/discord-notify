# NeoNews Bot v1.0.0

Bot Discord independen untuk NeoNews API v0.2.0. Node.js 22+, satu instance PM2. Tidak memerlukan database Neon atau Gemini key di bot.

## Instalasi
1. Buat aplikasi Discord khusus bot ini di Developer Portal, ambil bot token. Invite dengan scope bot dan applications.commands, izin View Channel dan Send Messages. Tidak perlu privileged intents.
2. Jalankan `npm install`, lalu `cp .env.example .env` dan isi DISCORD_TOKEN serta SYNC_SECRET (sama dengan Vercel). API_BASE_URL sudah diisi. Jangan commit .env.
3. `npm test`, lalu `npm start` untuk tes atau `pm2 start ecosystem.config.cjs` dan `pm2 save` untuk produksi. Jangan jalankan keduanya bersamaan.
4. Slash command global terdaftar otomatis saat bot ready; gunakan aplikasi khusus karena registrasi mengganti daftar command global aplikasi tersebut.
5. Selesaikan backfill API sebelum setup jika ingin memastikan seluruh artikel lama dilewati. Jalankan `/news setup channel:#news` dengan izin Manage Server.

## Commands
- `/news setup` menentukan channel per server dan memulai cursor baru.
- `/news status` memeriksa konfigurasi dan API.
- `/news latest` preview privat.
- `/news disable` menghentikan notifikasi server.

Bot memicu sync tiap 60 detik; API menentukan kapan scraping dilakukan. Artikel dengan tanggal publikasi sebelum setup atau tanpa tanggal valid dilewati. Cursor disimpan di data/subscriptions.json; pertahankan folder data saat update. Pengiriman gagal dicoba ulang; crash setelah Discord menerima pesan tetapi sebelum cursor tersimpan dapat menyebabkan duplikasi. Jalankan satu instance saja. API v0.2.0 masih dapat terhambat artikel gagal di antrean. Gambar hanya ditampilkan bila API menyediakannya; pastikan izin penggunaan gambar.

## Verifikasi
Empat unit test lokal dan syntax check; koneksi Discord, registrasi command, dan rendering Components V2 belum diuji langsung. Instalasi dependency dilakukan di VPS.
