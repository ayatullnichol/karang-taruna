import { Container, Row, Col, Button } from "react-bootstrap";

export default function Hero() {
  return (
    <section className="hero" id="beranda">
      <Container>
        <Row className="align-items-center gy-4 gy-lg-5">
          <Col lg={6} className="hero-teks">
            <span className="hero-badge d-inline-flex d-lg-none align-items-center gap-2">
              <span className="hero-badge-dot" aria-hidden="true" />
              Karang Taruna GPL
            </span>
            <p className="alis terang"></p>
            <h1>Bersama Pemuda,<br />Bangun Masa<br />Depan.</h1>
            <p className="lead">Wadah kreativitas, kepedulian, dan kolaborasi generasi muda untuk menciptakan lingkungan yang aktif, sehat, dan inspiratif.</p>
            <div className="hero-aksi d-flex align-items-center flex-wrap gap-3 gap-sm-4">
              <Button href="#tentang" variant="light" className="tombol-kenali rounded-pill fw-bolder px-4 py-3">Kenali Kami ↗</Button>
              <Button href="#kegiatan" variant="light" className="tombol-kenali tombol-kenali-sekunder rounded-pill fw-bolder px-4 py-3">Lihat Kegiatan ↓</Button>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
