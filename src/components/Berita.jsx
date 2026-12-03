import { useState } from "react";
import { Carousel, Container, Row, Col, Card } from "react-bootstrap";
import Modal from "react-bootstrap/Modal";
import { berita } from "../data.js";
import { lalu } from "../utils/waktu.js";
import Adegan from "./Adegan.jsx";
import JudulBagian from "./JudulBagian.jsx";

const Panah = ({ arah }) => (
  <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
    <path d={arah === "kiri" ? "M15 4 7 12l8 8" : "m9 4 8 8-8 8"} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const IkonKalender = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
    <path fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" d="M8 2v4m8-4v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z" />
  </svg>
);

const IkonLokasi = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
    <path fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" d="M12 21s-6-5.33-6-10a6 6 0 1 1 12 0c0 4.67-6 10-6 10Zm0-8a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" />
  </svg>
);

const IkonPerbesar = () => (
  <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
    <path fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
  </svg>
);

export default function Berita() {
  const [beritaTerpilih, setBeritaTerpilih] = useState(null);
  if (!berita.length) return null;
  const banyak = berita.length > 1;
  const kurangGerak = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  return (
    <section className="bagian berita" id="berita">
      <Container>
        <JudulBagian judul="Berita & Agenda" isi="Kegiatan yang akan kami selenggarakan. Catat tanggalnya dan datang bersama kami." />
        <Carousel
          className="berita-carousel mx-auto"
          interval={kurangGerak ? null : 6000}
          controls={banyak}
          indicators={banyak}
          prevIcon={<Panah arah="kiri" />}
          nextIcon={<Panah arah="kanan" />}
          prevLabel="Berita sebelumnya"
          nextLabel="Berita berikutnya"
        >
          {berita.map((b) => (
            <Carousel.Item key={b.judul}>
              <Card className="berita-kartu">
                <Row className="g-0">
                  <Col md={5} className="berita-gambar">
                    <button
                      type="button"
                      className="berita-gambar-tombol"
                      onClick={() => setBeritaTerpilih(b)}
                      aria-label={`Lihat poster dan detail ${b.judul}`}
                    >
                      <Adegan nada={b.nada} foto={b.foto} alt={b.judul} />
                      <span className="berita-zoom-hint d-md-none" aria-hidden="true">
                        <IkonPerbesar />
                        <span>Lihat Poster</span>
                      </span>
                    </button>
                  </Col>
                  <Col md={7} className="berita-teks">
                    <div className="berita-atas">
                      <span className="status">{b.status}</span>
                      <span className="berita-waktu-mobile d-md-none">Diperbarui {lalu(b.diperbarui)}</span>
                    </div>
                    <h3>{b.judul}</h3>
                    <p className="berita-ringkas">{b.ringkas}</p>
                    <div className="berita-meta">
                      <span className="berita-meta-item">
                        <IkonKalender />
                        <span>{b.tanggalAcara}</span>
                      </span>
                      <span className="berita-meta-sep d-none d-md-inline" aria-hidden="true">•</span>
                      <span className="berita-meta-item">
                        <IkonLokasi />
                        <span>{b.lokasi}</span>
                      </span>
                    </div>
                    <div className="berita-aksi">
                      <button className="tombol-garis" type="button" onClick={() => setBeritaTerpilih(b)}>
                        Lihat Detail
                        <span className="d-md-none" aria-hidden="true">→</span>
                      </button>
                    </div>
                    <small className="d-none d-md-block">Diperbarui {lalu(b.diperbarui)}</small>
                  </Col>
                </Row>
              </Card>
            </Carousel.Item>
          ))}
        </Carousel>
        <Modal
          show={Boolean(beritaTerpilih)}
          onHide={() => setBeritaTerpilih(null)}
          centered
          size="lg"
          dialogClassName="berita-modal"
          aria-labelledby="judul-detail-berita"
        >
          {beritaTerpilih && (
            <>
              <Modal.Header closeButton>
                <div className="berita-modal-header-isi">
                  <span className="berita-modal-status">{beritaTerpilih.status}</span>
                  <Modal.Title id="judul-detail-berita">{beritaTerpilih.judul}</Modal.Title>
                </div>
              </Modal.Header>
              <Modal.Body>
                <div className="berita-modal-gambar">
                  <Adegan
                    nada={beritaTerpilih.nada}
                    foto={beritaTerpilih.foto}
                    alt={beritaTerpilih.judul}
                    loading="eager"
                  />
                </div>
                <div className="berita-modal-info">
                  <p className="berita-modal-ringkas">{beritaTerpilih.ringkas}</p>
                  <div className="berita-modal-meta">
                    <span className="berita-modal-meta-item">
                      <IkonKalender />
                      <span>{beritaTerpilih.tanggalAcara}</span>
                    </span>
                    <span className="berita-modal-meta-item">
                      <IkonLokasi />
                      <span>{beritaTerpilih.lokasi}</span>
                    </span>
                  </div>
                  <small className="berita-modal-diperbarui">Diperbarui {lalu(beritaTerpilih.diperbarui)}</small>
                </div>
                {beritaTerpilih.tautan && (
                  <a className="tautan d-inline-block mt-3" href={beritaTerpilih.tautan}>
                    Buka informasi selengkapnya →
                  </a>
                )}
              </Modal.Body>
            </>
          )}
        </Modal>
      </Container>
    </section>
  );
}
