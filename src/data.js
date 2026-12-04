// ====== GANTI ISI FILE INI DENGAN DATA KARANG TARUNA KAMU ======

export const profil = {
  nama: "Gerakan Pemuda Lingkar",
  berdiri: 2015,
  alamat: "Jl. H Umar, Kelurahan Petukangan Selatan, Kecamatan Pesanggrahan, Kota Jakarta Selatan, DKI Jakarta",
  petaKata: "Mushola Al - Falah, Jalan. H. Umar RT.7/RW.2, Kelurahan Petukangan Selatan, Kecamatan Pesanggrahan, Kota Jakarta Selatan, DKI Jakarta", // kata kunci yang dicari di Google Maps (boleh sama dengan alamat)
  email: "gplingkar@gmail.com",
  pembuat: "Nikol",
  instagram: "gp_lingkar",
};
1
export const statistik = [
  { angka: "25+", label: "Anggota Aktif" },
  { angka: "12+", label: "Kegiatan Terlaksana" },
  { angka: "4+", label: "Kegiatan Rutin Tahunan" },
  { angka: "2", label: "Mitra Kolaborasi & Sponsorship" },
];

// nada: "merah" | "kuning" | "hijau"  -> warna ilustrasi bawaan
// foto: isi "/nama-file.jpg" (taruh file di folder public/) untuk mengganti ilustrasi dengan foto asli

export const kegiatan = [
  {
    slug: "pentas-seni-budaya",
    judul: "Pentas Seni & Budaya",
    tanggal: "24 Agustus 2026",
    kategori: "Seni & Budaya",
    nada: "hijau",
    foto: "/reog.jpeg",
    fotoGaleri: ["/reog.jpeg", "/reog-2.jpeg", "/reog-3.jpeg"],
    deskripsi: "Pentas seni menjadi panggung kebersamaan bagi warga dan generasi muda untuk menampilkan beragam bakat, mulai dari tari, musik, pertunjukan seni, hingga kreasi budaya lokal. Selain menjadi ruang berekspresi dan melestarikan tradisi, acara ini juga memperkuat rasa saling mendukung lintas generasi di lingkungan kita. Kami mengucapkan terima kasih yang sebesar-besarnya kepada seluruh warga atas antusiasme, dukungan, dan partisipasi aktifnya sehingga kegiatan ini dapat berlangsung meriah dan penuh makna.",
    lokasi: "Jl. H. Umar, Kelurahan Petukangan Selatan",
  },
  {
    slug: "lomba-hut-kemerdekaan",
    judul: "Semarak Lomba HUT Kemerdekaan",
    tanggal: "17 Agustus 2026",
    kategori: "Olahraga",
    nada: "merah",
    foto: "/up-17an.webp",
    fotoGaleri: ["/up-17an.webp", "/17an-1.webp", "/17an-2.webp"],
    deskripsi: "Perayaan lomba 17-an menghadirkan berbagai pertandingan dan permainan seru yang melibatkan anak-anak, remaja, hingga orang dewasa dalam suasana penuh tawa dan sportivitas. Lebih dari sekadar adu ketangkasan, kegiatan ini menjadi sarana mempererat gotong royong, kekompakan, dan semangat kebersamaan dalam merayakan hari kemerdekaan. Kami mengucapkan terima kasih kepada seluruh warga atas semangat, dukungan, serta kebersamaan luar biasa yang membuat perayaan ini terasa begitu hidup dan berkesan.",
    lokasi: "Jl. H. Umar, Kelurahan Petukangan Selatan",
  },
  {
    slug: "jalan-sehat",
    judul: "Jalan Sehat",
    tanggal: "16 Agustus 2026",
    kategori: "Olahraga",
    nada: "hijau",
    foto: "/jalan-sehat.webp",
    deskripsi: "Kegiatan lari sehat ini digelar untuk mengajak seluruh warga menjaga kebugaran tubuh sekaligus membangun gaya hidup aktif di lingkungan sekitar. Melalui rute santai bersama, pemanasan, dan sesi ramah tamah setelah garis finis, momen ini menghadirkan energi positif serta mempererat kebersamaan antarwarga. Terima kasih yang tulus kami sampaikan kepada seluruh peserta yang telah hadir, berpartisipasi dengan penuh semangat, serta ikut menyukseskan acara ini.",
    lokasi: "Jl. H. Umar, Kelurahan Petukangan Selatan",
  },
];

// Anggota: satu objek = satu card. Urutan di sini = urutan tampil.
// foto: taruh file di folder public/ (disarankan foto WebP tanpa latar / potongan setengah badan), lalu tulis "/nama-file.webp"
// kalau kosong, otomatis dipakai siluet bawaan
export const anggota = [
  { jabatan: "Pembina", nama: "Anandito Hermawan", foto: "/dito.webp" },
  { jabatan: "Penasihat", nama: "Fazri Ryandra S.I.Kom", foto: "/jri.webp" },
  { jabatan: "Ketua Katar", nama: "Ihsan Vaness Ravansyah", foto: "/isan.webp" },
  { jabatan: "Wakil Ketua Katar", nama: "Siti Nurhaliza Ridwan", foto: "/lisa.webp" },
  { jabatan: "Sekretaris", nama: "Haliza Putri Nuraini, S.Ak", foto: "/kakute.webp" },
  { jabatan: "Sekretaris", nama: "Ayatull Rahman Nikola", foto: "/ayatul.webp" },
  { jabatan: "Bendahara", nama: "Syahifah Syahidatun Nisa", foto: "/ipeh.webp" },
  { jabatan: "Bendahara", nama: "Diana Sry Rahayu", foto: "/diana.webp" },
  { jabatan: "Divisi Humas", nama: "Dzahabiyyah Qurotul Aini", foto: "/biyah.webp" },
  { jabatan: "Divisi Humas", nama: "Deco Fitiano Helanja", foto: "" },
  { jabatan: "Divisi Humas", nama: "Merrynca Olivi Saputra", foto: "/merin.webp" },
  { jabatan: "Divisi Humas", nama: "Hafizah Khayyirah Lubna", foto: "/pijah.webp" },
  { jabatan: "Divisi Dokumentasi", nama: "Bayu Satya Gumiwang", foto: "/bayu.webp" },
  { jabatan: "Divisi Dokumentasi", nama: "Azkia Maulidiyah", foto: "/chia.webp" },
  { jabatan: "Divisi Perlengkapan", nama: "Muhammad Fajar", foto: "/fajar.webp" },
  { jabatan: "Divisi Perlengkapan", nama: "Fathan Arahman", foto: "/atan.webp" },
  { jabatan: "Divisi Perlengkapan", nama: "Muhammad Ramdhoni", foto: "/doni.webp" },
  { jabatan: "Divisi Perlengkapan", nama: "Hikmal Dafa Adi Putra", foto: "/ikmal.webp" },
  { jabatan: "Divisi Perlengkapan", nama: "Muhammad Gahtan", foto: "/gatan.webp" },
  { jabatan: "Divisi Perlengkapan", nama: "Rafael Julianto", foto: "/apeng.webp" },
  { jabatan: "Divisi Perlengkapan", nama: "M. Fais Julian", foto: "/fais.webp" },
  { jabatan: "Divisi Konsumsi", nama: "Nur Fa'izah Afiyah", foto: "/fiyah.webp" },
  { jabatan: "Divisi Konsumsi", nama: "Azahra Tri Wahyuni", foto: "/cimol.webp" },
  
];

export const pengumuman =
  "Informasi bagi pemuda yang ingin bergabung atau berkolaborasi, silakan hubungi kontak yang tersedia dan jangan lupa siapkan data dirimu. Terima kasih!";

// nomor: tampilan teks | wa: format internasional, tanpa + dan tanpa 0 di depan
export const kontak = [
  { nama: "Ihsan", nomor: "+62 858-8766-3572", wa: "6285887663572" },
  { nama: "Biyah", nomor: "+62 878-0404-5189", wa: "6287804045189" },
];

// Berita / agenda kegiatan yang AKAN diselenggarakan. Satu objek = satu slide carousel.
// diperbarui: tanggal format "TAHUN-BULAN-HARI", dipakai untuk teks "Diperbarui ... lalu"
// tautan: tautan tambahan yang ditampilkan dari pratinjau foto (opsional)
// nada: "merah" | "kuning" | "hijau"; foto: "/nama-file.jpg" dari folder public/ (kosong = ilustrasi bawaan)
export const berita = [
  {
    judul: "Pesta Seni & Budaya",
    status: "Telah dilaksanakan",
    ringkas: "Rayakan kebersamaan dan kreativitas generasi muda dalam rangkaian pertunjukan tari tradisional, live musik akustik lokal, pentas seni daerah, serta pameran karya kreatif pemuda sebagai wujud nyata melestarikan warisan budaya lokal sekaligus mempererat silaturahmi warga.",
    tanggalAcara: "24 Agustus 2026",
    lokasi: "Jl. H. Umar, Kelurahan Petukangan Selatan",
    diperbarui: "2026-08-17",
    tautan: "",
    nada: "merah",
    foto: "/poster-malpun.webp",
  },
]

