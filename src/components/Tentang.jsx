import { Container, Row, Col, Button } from "react-bootstrap";
import { profil } from "../data.js";
import Adegan from "./Adegan.jsx";
import fotoKegiatan from "../Assets/tentang-kami.jpeg";

export default function Tentang() {
  return (
    <section className="bagian-tentang" id="tentang">
      <Container>
        <Row className="align-items-center gy-4 gy-lg-5 gx-lg-5">
          <Col lg={6} data-muncul>
            <p className="alis">TENTANG KAMI</p>
            <h2 className="judul">Ruang Tumbuh untuk<br />Pemuda yang Berdampak.</h2>
            <p className="isi">Karang Taruna {profil.nama} menjadi tempat bagi generasi muda untuk belajar, berkarya, dan mengambil peran nyata di tengah masyarakat. Kami percaya perubahan besar dimulai dari aksi kecil.</p>
          </Col>
          <Col lg={6} data-muncul>
            <div className="tentang-kartu">
              {fotoKegiatan ? (
              <img src={fotoKegiatan} className="foto-tentang" alt="Anggota Karang Taruna sedang berkegiatan"/>
              ) : (
              <Adegan nada="hijau" alt="Anggota karang taruna berkumpul" />
              )}
          </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
