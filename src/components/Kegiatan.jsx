import { useLayoutEffect, useRef, useState } from "react";
import { Container, Row, Col, Card, Pagination } from "react-bootstrap";
import { kegiatan } from "../data.js";
import Adegan from "./Adegan.jsx";

const KEGIATAN_PER_HALAMAN = 6;

export default function Kegiatan() {
  const sectionRef = useRef(null);
  const halamanSebelumnya = useRef(1);
  const [halamanAktif, setHalamanAktif] = useState(1);
  const jumlahHalaman = Math.max(1, Math.ceil(kegiatan.length / KEGIATAN_PER_HALAMAN));
  const halaman = Math.min(halamanAktif, jumlahHalaman);
  const indeksAwal = (halaman - 1) * KEGIATAN_PER_HALAMAN;
  const kegiatanHalamanIni = kegiatan.slice(
    indeksAwal,
    indeksAwal + KEGIATAN_PER_HALAMAN,
  );

  useLayoutEffect(() => {
    if (halamanSebelumnya.current !== halaman) {
      halamanSebelumnya.current = halaman;
      sectionRef.current?.scrollIntoView({ block: "start" });
    }
  }, [halaman]);

  return (
    <section ref={sectionRef} className="bagian" id="kegiatan">
      <Container>
        <div className="d-flex justify-content-between align-items-end flex-wrap gap-3 mb-4 mb-md-5" data-muncul>
          <div className="w-100 text-center text-md-start">
            <p className="alis">CERITA AKSI KAMI</p>
            <h2 className="judul mb-0">Catatan Kegiatan Kami</h2>
          </div>
        </div>
        <Row className="g-4">
          {kegiatanHalamanIni.map((k, index) => (
            <Col md={6} lg={4} key={`${k.slug}-${indeksAwal + index}`} data-muncul>
              <Card className="kegiatan-kartu border-0 bg-transparent">
                <Adegan nada={k.nada} foto={k.foto} alt={k.judul} />
                <Card.Body className="px-0">
                  <Card.Title as="h3">{k.judul}</Card.Title>
                  <Card.Text>{k.tanggal} &nbsp;•&nbsp; {k.kategori}</Card.Text>
                  <a className="tautan" href={`#detail-kegiatan/${k.slug}`} aria-label={`Baca selengkapnya tentang ${k.judul}`}>
                    Baca selengkapnya <span aria-hidden="true">→</span>
                  </a>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
        {jumlahHalaman > 1 && (
          <nav className="mt-4 d-flex flex-column align-items-center gap-2" aria-label="Navigasi halaman kegiatan">
            <Pagination className="kegiatan-pagination mb-0">
              <Pagination.Prev
                as="button"
                type="button"
                onClick={() => setHalamanAktif((halaman) => Math.max(halaman - 1, 1))}
                disabled={halaman === 1}
                aria-label="Halaman sebelumnya"
              />
              {Array.from({ length: jumlahHalaman }, (_, index) => index + 1).map((nomorHalaman) => (
                <Pagination.Item
                  as="button"
                  type="button"
                  key={nomorHalaman}
                  active={nomorHalaman === halaman}
                  onClick={() => setHalamanAktif(nomorHalaman)}
                  aria-label={`Halaman ${nomorHalaman}`}
                >
                  {nomorHalaman}
                </Pagination.Item>
              ))}
              <Pagination.Next
                as="button"
                type="button"
                onClick={() => setHalamanAktif((halaman) => Math.min(halaman + 1, jumlahHalaman))}
                disabled={halaman === jumlahHalaman}
                aria-label="Halaman berikutnya"
              />
            </Pagination>
            <span className="kegiatan-pagination-info" aria-live="polite">
              Menampilkan {indeksAwal + 1}-{indeksAwal + kegiatanHalamanIni.length} dari {kegiatan.length} kegiatan
            </span>
          </nav>
        )}
      </Container>
    </section>
  );
}
