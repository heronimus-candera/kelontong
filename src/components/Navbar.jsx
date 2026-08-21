import { useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="navbar">
      <div className="navbar-container">

        <a href="#beranda" className="logo" onClick={closeMenu}>
          NAMA PERUSAHAAN
        </a>

        <button
          className={`hamburger ${menuOpen ? "active" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <nav className={`nav-menu ${menuOpen ? "open" : ""}`}>
          <a href="#beranda" onClick={closeMenu}>
            Beranda
          </a>

          <a href="#tentang" onClick={closeMenu}>
            Tentang
          </a>

          <a href="#produk" onClick={closeMenu}>
            Produk
          </a>

          <a href="#kontak" onClick={closeMenu}>
            Kontak
          </a>

          <a href="#alamat" onClick={closeMenu}>
            Alamat
          </a>
        </nav>

      </div>
    </header>
  );
}

export default Navbar;