import { useEffect, useState } from "react";

// Mengembalikan id bagian halaman yang sedang terlihat (untuk garis bawah menu aktif).
// ids harus berurutan sesuai urutan di halaman.
export default function useSectionAktif(ids) {
  const [aktif, setAktif] = useState(ids[0]);

  useEffect(() => {
    let menunggu = false;
    const hitung = () => {
      menunggu = false;
      const batas = window.innerHeight * 0.35;
      let saatIni = ids[0];
      ids.forEach((id) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= batas) saatIni = id;
      });
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) saatIni = ids[ids.length - 1];
      setAktif(saatIni);
    };
    const saatScroll = () => {
      if (!menunggu) { menunggu = true; requestAnimationFrame(hitung); }
    };
    hitung();
    window.addEventListener("scroll", saatScroll, { passive: true });
    window.addEventListener("resize", saatScroll);
    return () => {
      window.removeEventListener("scroll", saatScroll);
      window.removeEventListener("resize", saatScroll);
    };
  }, [ids]);

  return aktif;
}
