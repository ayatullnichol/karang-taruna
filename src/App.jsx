import { useEffect, useState } from "react";
import useMuncul from "./hooks/useMuncul.js";
import Navigasi from "./components/Navigasi.jsx";
import Hero from "./components/Hero.jsx";
import Statistik from "./components/Statistik.jsx";
import Tentang from "./components/Tentang.jsx";
import Berita from "./components/Berita.jsx";
import Kegiatan from "./components/Kegiatan.jsx";
import KegiatanDetail from "./components/KegiatanDetail.jsx";
import Anggota from "./components/Anggota.jsx";
import Footer from "./components/Footer.jsx";
import { kegiatan } from "./data.js";

export default function App() {
  const [slugKegiatan, setSlugKegiatan] = useState(() => bacaSlugKegiatan());

  useEffect(() => {
    const perbaruiHalaman = () => setSlugKegiatan(bacaSlugKegiatan());
    window.addEventListener("hashchange", perbaruiHalaman);
    return () => window.removeEventListener("hashchange", perbaruiHalaman);
  }, []);

  useEffect(() => {
    if (slugKegiatan) {
      window.scrollTo(0, 0);
      return;
    }

    const idBagian = window.location.hash.slice(1);
    if (idBagian) document.getElementById(decodeURIComponent(idBagian))?.scrollIntoView();
  }, [slugKegiatan]);

  useMuncul();

  const kegiatanTerpilih = kegiatan.find((item) => item.slug === slugKegiatan);
  if (slugKegiatan) {
    return (
      <>
        <Navigasi />
        <main>
          {kegiatanTerpilih ? (
            <KegiatanDetail kegiatan={kegiatanTerpilih} />
          ) : (
            <section className="bagian halaman-kegiatan-detail">
              <div className="container">
                <h1>Kegiatan tidak ditemukan</h1>
                <a className="tautan" href="#kegiatan">Kembali ke kegiatan</a>
              </div>
            </section>
          )}
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navigasi />
      <main>
        <Hero />
        <Statistik />
        <Tentang />
        <Berita />
        <Kegiatan />
        <Anggota />
      </main>
      <Footer />
    </>
  );
}

function bacaSlugKegiatan() {
  const cocok = window.location.hash.match(/^#detail-kegiatan\/([^/?#]+)/);
  return cocok ? decodeURIComponent(cocok[1]) : "";
}
