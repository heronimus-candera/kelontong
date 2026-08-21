function Location() {
  return (
    <div className="section location">

      <div className="section-container">

        <span className="section-label">
          ALAMAT
        </span>

        <h2>Lokasi Kami</h2>

        <p>
          Jl. Contoh No. 123, Kecamatan Contoh,
          Kota Contoh, Kalimantan Barat, Indonesia.
        </p>

        <div className="map-container">

          <iframe
            title="Lokasi Perusahaan"
            src="https://www.google.com/maps?q=Pontianak,Indonesia&output=embed"
            loading="lazy"
            allowFullScreen
          />

        </div>

      </div>

    </div>
  );
}

export default Location;