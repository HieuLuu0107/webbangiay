import "../css/Hero.css";
import { useEffect, useState } from "react";
import { CiPlay1 } from "react-icons/ci";
import { CiPause1 } from "react-icons/ci";
function Hero() {
  const slides = [
    {
      image:
        "http://localhost:5000/uploads/hero/Hero-Banner-D-NikeStructure26-womens_7610b9fe-a083-4f47-a8e0-82cce833927e.png",

      small: "Bộ sưu tập mới",

      title: "JUST DO IT.",

      desc: "Khám phá những mẫu giày sneaker mới nhất của Nike.",
    },

    {
      image:
        "http://localhost:5000/uploads/hero/the-nike-vomero-18-offers-nike-s-most-cushioned-run-yet.png",

      small: "Nike Running",

      title: "RUN FASTER",

      desc: "Công nghệ đệm mới giúp chạy êm và nhẹ hơn.",
    },

    {
      image:
        "http://localhost:5000/uploads/hero/nike-cipok-sneakerek-6018842.png",

      small: "Street Style",

      title: "BE UNIQUE",

      desc: "Phong cách đường phố hiện đại dành cho giới trẻ.",
    },
  ];

  const [current, setCurrent] = useState(0);

  // trạng thái chạy / dừng
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 13000);

    return () => clearInterval(interval);
  }, [isPlaying, slides.length]);

  const nextSlide = () => {
    setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  return (
    <section
      className="hero"
      style={{
        backgroundImage: `url(${slides[current].image})`,
      }}
    >
      <div className="overlay"></div>

      <div className="hero-content">
        <p className="hero-small">{slides[current].small}</p>

        <h1>{slides[current].title}</h1>

        <p className="hero-desc">{slides[current].desc}</p>

        <button>Mua ngay</button>
      </div>

      {/* nút lùi */}
      <button className="prev-btn" onClick={prevSlide}>
        ❮
      </button>

      {/* nút tới */}
      <button className="next-btn" onClick={nextSlide}>
        ❯
      </button>

      {/* nút dừng / chạy */}
      <button className="pause-btn" onClick={() => setIsPlaying(!isPlaying)}>
        {isPlaying ? <CiPause1 /> : <CiPlay1 />}
      </button>
    </section>
  );
}

export default Hero;
