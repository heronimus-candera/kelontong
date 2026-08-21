import { useRef, useState } from "react";

const products = [
  {
    name: "System Informasi Penjualan",
    description:
      "Aplikasi pembuatan penjualan."
  },
  {
    name: "System Informasi Voucher",
    description:
      "System informasi pembuatan dan pengelolaan voucher"
  }
];

function Products() {
  const [current, setCurrent] = useState(0);

  const startX = useRef(0);
  const [dragging, setDragging] = useState(false);

  const handlePointerDown = (event) => {
    startX.current = event.clientX;
    setDragging(true);
  };

  const handlePointerUp = (event) => {
    if (!dragging) return;

    const endX = event.clientX;
    const difference = startX.current - endX;

    const minimumSwipe = 50;

    if (Math.abs(difference) >= minimumSwipe) {
      if (difference > 0) {
        // Geser ke kiri
        setCurrent((prev) =>
          Math.min(prev + 1, products.length - 1)
        );
      } else {
        // Geser ke kanan
        setCurrent((prev) =>
          Math.max(prev - 1, 0)
        );
      }
    }

    setDragging(false);
  };

  const handlePointerCancel = () => {
    setDragging(false);
  };

  return (
    <div className="section products">

      <div className="section-container">

        <span className="section-label">
          PRODUK
        </span>

        <h2>Produk Kami</h2>

        <div
          className="product-carousel"
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerCancel}
        >
          <div
            className="product-track"
            style={{
              transform: `translateX(-${current * 100}%)`,
              
            }}
          >
            {products.map((product, index) => (
              <div
                className="product-card"
                key={index}
                style={{
                    backgroundColor: "rgba(0, 140, 255, 1)"
                }}
              >
                <div className="product-number">
                  {String(index + 1).padStart(2, "0")}
                </div>

                <h3 style={{
                    color: "#FFF"
                }}>{product.name}</h3>

                <p style={{
                    color: "#FFF"
                }}>{product.description}</p>

                
              </div>
            ))}
          </div>
        </div>

        <div className="product-indicators">
          {products.map((_, index) => (
            <button
              key={index}
              className={
                index === current ? "active" : ""
              }
              onClick={() => setCurrent(index)}
            />
          ))}
        </div>

      </div>

    </div>
  );
}

export default Products;