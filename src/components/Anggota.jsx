import { Container, Row, Col, Card } from "react-bootstrap";
import { anggota } from "../data.js";
import JudulBagian from "./JudulBagian.jsx";

function Siluet() {
  return (
    <svg viewBox="0 0 120 140" role="img" aria-label="Foto belum diisi">
      <circle cx="60" cy="52" r="26" fill="#E9A08B" />
      <path d="M8 140 Q10 92 60 92 Q110 92 112 140Z" fill="#B51225" />
    </svg>
  );
}

export default function Anggota() {
  return (
    <section className="bagian anggota" id="anggota">
      <Container>
        <JudulBagian terang alis="TIM KAMI" judul="Struktur Karang Taruna" isi="Orang-orang di balik setiap kegiatan." />
        <Row className="g-2 g-sm-3 g-lg-4">
          {anggota.map((a, i) => (
            <Col xs={6} sm={6} lg={4} key={a.nama + i} data-muncul>
              <Card className="anggota-kartu h-100">
                <div className="anggota-foto">{a.foto ? <img src={a.foto} alt={a.nama} loading="lazy" /> : <Siluet />}</div>
                <Card.Body className="anggota-teks">
                  <h3>{a.jabatan}</h3>
                  <p>{a.nama}</p>
                  {a.periode && <p>{a.periode}</p>}
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}
