// Judul tengah yang dipakai Program, Berita, dan Anggota
export default function JudulBagian({ alis, judul, isi, terang = false }) {
  return (
    <div className="text-center mb-5" data-muncul>
      <p className={`alis ${terang ? "terang" : ""}`}>{alis}</p>
      <h2 className="judul">{judul}</h2>
      {isi && <p className="isi mx-auto">{isi}</p>}
    </div>
  );
}
