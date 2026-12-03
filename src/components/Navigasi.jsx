import { Navbar, Nav, NavDropdown, Button } from "react-bootstrap";
import { profil } from "../data.js";
import useSectionAktif from "../hooks/useSectionAktif.js";
import logo from "../Assets/logo.jpeg";

// urutan harus sama dengan urutan bagian di halaman
const BAGIAN = ["beranda", "tentang", "program", "berita", "kegiatan", "anggota", "kontak"];
// bagian halaman -> menu yang diberi garis bawah merah
const MENU_AKTIF = { beranda: "beranda", tentang: "profil", anggota: "profil", program: "kegiatan", berita: "kegiatan", kegiatan: "kegiatan", kontak: "kontak" };

export default function Navigasi() {
  const aktif = MENU_AKTIF[useSectionAktif(BAGIAN)];

  return (
    <Navbar expand="lg" collapseOnSelect className="nav-kapsul">
      <Navbar.Brand href="#beranda" className="merek d-flex align-items-center gap-2 gap-sm-3">
        <img src={logo} alt="Logo Karang Taruna" className="logo-navbar" />
        <span><b>KARANG TARUNA</b><small>{profil.nama.toUpperCase()}</small></span>
      </Navbar.Brand>
      <Navbar.Toggle aria-controls="menu-utama" aria-label="Buka menu" />
      <Navbar.Collapse id="menu-utama">
        <Nav className="ms-auto align-items-lg-center py-3 py-lg-0">
          <Nav.Link href="#beranda" active={aktif === "beranda"}>Beranda</Nav.Link>
          <NavDropdown title="Profil" id="dd-profil" active={aktif === "profil"} renderMenuOnMount>
            <NavDropdown.Item href="#tentang">Tentang Kami</NavDropdown.Item>
            <NavDropdown.Item href="#anggota">Struktur Organisasi</NavDropdown.Item>
          </NavDropdown>
          <NavDropdown title="Kegiatan" id="dd-kegiatan" active={aktif === "kegiatan"} renderMenuOnMount>
            <NavDropdown.Item href="#berita">Berita &amp; Agenda</NavDropdown.Item>
            <NavDropdown.Item href="#kegiatan">Catatan Kegiatan Kami</NavDropdown.Item>
          </NavDropdown>
          <Nav.Link href="#kontak" active={aktif === "kontak"}>Kontak</Nav.Link>
        </Nav>
        <Button href="#kontak" className="tombol-nav rounded-pill fw-bold text-uppercase px-4 ms-lg-3 mb-2 mb-lg-0">Gabung Bersama</Button>
      </Navbar.Collapse>
    </Navbar>
  );
}
