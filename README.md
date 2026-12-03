# Website Karang Taruna Tunas Bangsa (React + Vite)

## Menjalankan
1. Install Node.js (versi 18 ke atas)
2. Di terminal, dari folder ini:
   npm install
   npm run dev
3. Buka alamat yang muncul (biasanya http://localhost:5173)

## Yang diedit
- src/data.js    -> nama, tahun berdiri, angka statistik, program, kegiatan, kontak WhatsApp, email, alamat, Instagram
- src/styles.css -> warna ada di :root paling atas
- public/        -> taruh foto di sini, lalu isi kolom `foto` di data.js dengan "/nama-file.jpg"
                    (kalau kosong, otomatis dipakai ilustrasi bawaan)

## Deploy gratis
npm run build, lalu upload folder dist ke Netlify, atau hubungkan repo GitHub ke Vercel.

## Struktur proyek
- src/App.jsx        -> hanya menyusun komponen
- src/components/    -> satu file per bagian halaman (Navigasi, Hero, Statistik, Tentang, Program, Berita, Kegiatan, Anggota, Footer)
- src/hooks/         -> useMuncul (animasi saat scroll)
- src/utils/         -> fungsi bantu (waktu.js)
- src/data.js        -> semua isi konten
- src/styles.css     -> tema warna; menimpa variabel Bootstrap

UI memakai Bootstrap 5 + react-bootstrap (Navbar, Container/Row/Col, Card, Carousel, Button, Ratio).
