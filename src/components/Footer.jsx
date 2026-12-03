import { Container, Row, Col, Ratio } from "react-bootstrap";
import { profil, pengumuman, kontak } from "../data.js";

const IkonWA = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.5 0-2.9-.4-4.1-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.200Zm4.500-6.100c-.2-.1-1.500-.7-1.700-.8s-.4-.1-.6.100-.7.800-.8 1-.3.200-.6.100a6.700 6.700 0 0 1-3.300-2.900c-.2-.4.200-.4.700-1.300.1-.2 0-.3 0-.5l-.8-1.800c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.300 3 3 0 0 0-.9 2.200 5.200 5.200 0 0 0 1.100 2.800 11.900 11.900 0 0 0 4.600 4c1.700.7 2.400.8 3.200.700a2.700 2.700 0 0 0 1.800-1.300 2.200 2.200 0 0 0 .2-1.300c-.1-.1-.3-.2-.6-.3Z" /></svg>
);
const IkonSurat = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M3 5h18a1 1 0 0 1 1 1v.5l-10 6.500L2 6.500V6a1 1 0 0 1 1-1Zm19 3.900V18a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V8.900l10 6.500 10-6.500Z" /></svg>
);

const IkonIG = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
    <path fill="currentColor" d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2Zm-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6Zm9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25ZM12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3Z" />
  </svg>
);

const linkMenu = [["beranda", "Beranda"], ["tentang", "Tentang"], ["program", "Program"], ["berita", "Berita"], ["kegiatan", "Kegiatan"], ["anggota", "Anggota"]];

export default function Footer() {
  return (
    <footer id="kontak">
      <Container className="py-5">
        <Row className="gy-4 gx-lg-5">
          <Col lg={4} data-muncul>
            <h4 className="judul-footer">LOKASI</h4>
            <Ratio aspectRatio="16x9" className="peta mx-auto mx-lg-0 mb-3">
              <iframe title="Peta lokasi sekretariat" loading="lazy" referrerPolicy="no-referrer-when-downgrade"
                src={`https://www.google.com/maps?q=${encodeURIComponent(profil.petaKata)}&output=embed`} />
            </Ratio>
            <p className="footer-alamat mb-0">{profil.alamat}</p>
          </Col>
          <Col md={6} lg={4} data-muncul>
            <h4 className="judul-footer">INFORMASI</h4>
            <p className="footer-info">{pengumuman}</p>
          </Col>
          <Col md={6} lg={3} data-muncul>
            <h4 className="judul-footer">KONTAK</h4>
            <ul className="list-unstyled d-grid gap-2 footer-kontak">
              <li className="kontak"><IkonSurat /><a href={`mailto:${profil.email}`}>{profil.email}</a></li>
              {kontak.map((k) => (
                <li key={k.wa} className="kontak"><IkonWA /><a href={`https://wa.me/${k.wa}`} target="_blank" rel="noopener noreferrer">{k.nomor} ({k.nama})</a></li>
              ))}
              <li className="kontak"><IkonIG /><a href={`https://instagram.com/${profil.instagram}`} target="_blank" rel="noopener noreferrer">@{profil.instagram}</a></li>
            </ul>
          </Col>
        </Row>
      </Container>
      <p className="hak-cipta">{new Date().getFullYear()} Copyright © {profil.pembuat} - Karang Taruna {profil.nama} • All Rights Reserved</p>
    </footer>
  );
}
