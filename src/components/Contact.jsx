function Contact() {
  return (
    <div className="section contact"
    style={{
                    backgroundColor: "rgba(0, 140, 255, 1)"
                }}>

      <div className="section-container"
      >

        <span className="section-label"
            style={{
                    Color: "#FFF"
                }}>
          KONTAK
        </span>

        <h2
          style={{
                    Color: "#FFF"
                }}>Hubungi Kami</h2>

        <p
          style={{
                    Color: "#FFF"
                }}>
          Jika Anda memiliki pertanyaan atau ingin mendapatkan
          informasi lebih lanjut mengenai produk kami,
          silakan menghubungi kami.
        </p>

        <div className="contact-info">

          <p
          style={{
                    Color: "#FFF"
                }}>
            <strong>Telepon:</strong>{" "}
            0896-0120-3402
          </p>

          <p style={{
                    Color: "#FFF"
                }}>
            <strong>Email:</strong>{" "}
            itpontianak2017@gmail.com
          </p>

          <p style={{
                    Color: "#FFF"
                }}>
            <strong>WhatsApp:</strong>{" "}
             0896-0120-3402
          </p>

        </div>

      </div>

    </div>
  );
}

export default Contact;