import { useEffect, useState } from "react";
import HeroSection from "./MainSlide";

import slide2 from "../../src/assets/slide2.jpg";
import slide3 from "../../src/assets/slide3.png";
import slide4 from "../../src/assets/slide4.png";

const slides = [
  {
    id: 1,
    type: "component",
    component: HeroSection,
    duration: 10000,
  },
  {
    id: 2,
    type: "image",
    src: slide2,
    duration: 2500,
  },
  {
    id: 3,
    type: "image",
    src: slide3,
    duration: 2500,
  },
  {
    id: 4,
    type: "image",
    src: slide4,
    duration: 5000,
  },
];

const DekstopHero = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, slides[current].duration);

    return () => clearTimeout(timer);
  }, [current]);

  return (
    <div className="w-full h-[88vh] overflow-hidden relative">
      
      <div
        className="flex h-full transition-transform ease-linear"
        style={{
          transform: `translateX(-${current * 100}%)`,
          transitionDuration: "800ms",
        }}
      >
        {slides.map((slide) => (
          <div key={slide.id} className="w-full h-full shrink-0">
            {slide.type === "component" ? (
              <slide.component />
            ) : (
              <img
                src={slide.src}
                alt=""
                className="w-full h-full object-cover"
              />
            )}
          </div>
        ))}
      </div>

      {/* Bottom Lines */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3">
        {slides.map((_, index) => (
          <div
            key={index}
            onClick={() => setCurrent(index)}
            className={`h-0.75 w-10 cursor-pointer transition-all duration-300 ${
              current === index ? "bg-white" : "bg-white/40"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default DekstopHero;