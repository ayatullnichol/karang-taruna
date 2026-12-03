import { Carousel, Col, Container, Row } from "react-bootstrap";
import { kegiatan } from "../data.js";
import Adegan from "./Adegan.jsx";

export default function KegiatanDetail({ kegiatan: kegiatanAktif }) {
  const kegiatanLain = kegiatan.filter((item) => item.slug !== kegiatanAktif.slug);
  const fotoGaleri = kegiatanAktif.fotoGaleri?.length
    ? kegiatanAktif.fotoGaleri
    : kegiatanAktif.foto
      ? [kegiatanAktif.foto]
      : [""];
  const banyakFoto = fotoGaleri.length > 1;
  const kurangGerak = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  return (
    <article className="halaman-kegiatan-detail">
      <Container className="bagian">
        <a className="tombol-kembali-kegiatan" href="#kegiatan" aria-label="Kembali ke semua kegiatan">
          <span className="tombol-kembali-kegiatan-ikon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none">
              <path d="M19 12H5m0 0 7 7m-7-7 7-7" />
            </svg>
          </span>
          <span className="tombol-kembali-kegiatan-teks">
            <strong>Kembali ke kegiatan</strong>
            <small>Lihat semua cerita kegiatan</small>
          </span>
        </a>

        <Row className="g-4 g-xl-5">
          <Col lg={8}>
            <div className="detail-kegiatan-utama">
              <div className="detail-kegiatan-gambar">
                <Carousel
                  key={kegiatanAktif.slug}
                  className="detail-kegiatan-carousel"
                  interval={kurangGerak ? null : 4000}
                  controls={banyakFoto}
                  indicators={banyakFoto}
                  prevLabel="Foto sebelumnya"
                  nextLabel="Foto berikutnya"
                >
                  {fotoGaleri.map((foto, index) => (
                    <Carousel.Item key={`${kegiatanAktif.slug}-${index}`}>
                      <Adegan
                        nada={kegiatanAktif.nada}
                        foto={foto}
                        alt={`${kegiatanAktif.judul} - foto ${index + 1}`}
                        loading="eager"
                      />
                    </Carousel.Item>
                  ))}
                </Carousel>
              </div>
              <div className="detail-kegiatan-isi">
                <p className="alis mb-2">{kegiatanAktif.kategori}</p>
                <h1 className="judul">{kegiatanAktif.judul}</h1>
                <div className="detail-kegiatan-meta">
                  <span>{kegiatanAktif.tanggal}</span>
                  <span aria-hidden="true">•</span>
                  <span>{kegiatanAktif.lokasi}</span>
                </div>
                <hr className="my-4" />
                <h2 className="h4 fw-bold mb-3">Tentang kegiatan</h2>
                <p className="detail-kegiatan-deskripsi">{kegiatanAktif.deskripsi}</p>
              </div>
            </div>
          </Col>

          <Col lg={4}>
            <aside className="detail-kegiatan-samping" aria-labelledby="judul-kegiatan-lain">
              <h2 id="judul-kegiatan-lain">Kegiatan lainnya</h2>
              <div className="detail-kegiatan-daftar">
                {kegiatanLain.map((item) => (
                  <a className="detail-kegiatan-item" href={`#detail-kegiatan/${item.slug}`} key={item.slug}>
                    <div className="detail-kegiatan-item-gambar">
                      <Adegan nada={item.nada} foto={item.foto} alt="" />
                    </div>
                    <span className="detail-kegiatan-item-teks">
                      <strong>{item.judul}</strong>
                      <small>{item.tanggal} · {item.kategori}</small>
                      <span className="tautan">Baca selengkapnya →</span>
                    </span>
                  </a>
                ))}
              </div>
            </aside>
          </Col>
        </Row>
      </Container>
    </article>
  );
}
