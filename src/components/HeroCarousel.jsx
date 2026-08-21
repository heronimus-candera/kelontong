import { useEffect, useRef, useState } from "react";

const slides = [
  {
    image: "https://picsum.photos/id/1015/1600/900",
    title: "Selamat Datang",
    description: "Solusi terbaik untuk kebutuhan Anda."
  },
  {
    image: "https://picsum.photos/id/1018/1600/900",
    title: "Kualitas Terbaik",
    description: "Kami selalu memberikan produk berkualitas."
  },
  {
    image: "https://picsum.photos/id/1025/1600/900",
    title: "Melayani Dengan Sepenuh Hati",
    description: "Kepuasan pelanggan adalah prioritas kami."
  }
];

function HeroCarousel() {
  const [current, setCurrent] = useState(0);
  const [dragStart, setDragStart] = useState(null);

  const startX = useRef(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const handlePointerDown = (event) => {
    startX.current = event.clientX;
    setDragStart(true);
  };

  const handlePointerUp = (event) => {
    if (!dragStart) return;

    const endX = event.clientX;
    const difference = startX.current - endX;

    const minimumSwipe = 50;

    if (Math.abs(difference) >= minimumSwipe) {
      if (difference > 0) {
        // Geser ke kiri
        setCurrent((prev) => (prev + 1) % slides.length);
      } else {
        // Geser ke kanan
        setCurrent((prev) =>
          prev === 0 ? slides.length - 1 : prev - 1
        );
      }
    }

    setDragStart(null);
  };

  return (
    <div
      className="hero"
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerCancel={() => setDragStart(null)}
    >
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`hero-slide ${
            index === current ? "active" : ""
          }`}
          style={{
            backgroundImage: `url(${slide.image})`
          }}
        >
          <div className="hero-overlay">
            <div className="hero-content">
              <h1>{slide.title}</h1>

              <p>{slide.description}</p>

              <a href="#produk" className="hero-button">
                Lihat Produk
              </a>
            </div>
          </div>
        </div>
      ))}

      <div className="carousel-indicators">
        {slides.map((_, index) => (
          <button
            key={index}
            className={index === current ? "active" : ""}
            onClick={(event) => {
              event.stopPropagation();
              setCurrent(index);
            }}
          />
        ))}
      </div>
    </div>
  );
}

export default HeroCarousel;