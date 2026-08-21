function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        <h3>NAMA PERUSAHAAN</h3>

        <p>
          © {new Date().getFullYear()} Nama Perusahaan.
          Semua hak dilindungi.
        </p>

      </div>

    </footer>
  );
}

export default Footer;