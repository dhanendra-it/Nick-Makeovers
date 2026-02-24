import React, { useEffect, useState } from "react";
import slide2 from "../../src/assets/slide2.jpg";
import slide3 from "../../src/assets/slide3.png";
import slide4 from "../../src/assets/slide4.png";

const slides = [
  { id: 1, src: slide2, duration: 4000 },
  { id: 2, src: slide2, duration: 4000 },
  { id: 3, src: slide3, duration: 3000 },
  { id: 4, src: slide4, duration: 4000 },
];

const MobileHero = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, slides[current].duration);

    return () => clearTimeout(timer);
  }, [current]);

  return (
   <div className="h-screen w-full">
    <div className="w-full h-[30vh] overflow-hidden relative">

  <div
    className="flex h-full transition-transform duration-700 ease-in-out"
    style={{
      transform: `translateX(-${current * 100}%)`,
    }}
  >
    {slides.map((slide) => (
      <div
        key={slide.id}
        className="w-full h-[30vh] shrink-0 relative"
      >
        <img
          src={slide.src}
          alt=""
          className="w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/40"></div>
      </div>
    ))}
  </div>

  {/* Indicators */}
  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-20">
    {slides.map((_, index) => (
      <div
        key={index}
        onClick={() => setCurrent(index)}
        className={`h-0.75 w-6 rounded-full cursor-pointer transition-all duration-300 ${
          current === index ? "bg-white scale-110" : "bg-white/40"
        }`}
      />
    ))}
  </div>

</div>
<div>
     <div className="w-full h-full py-16 md:py-24 px-6 md:px-12 lg:px-16">
      <div className="flex items-center justify-center text-white h-full">
        <div className="text-center flex flex-col items-center gap-5 max-w-2xl">

          {/* Heading */}
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-[#caa76d] leading-tight">
            Flawless Bridal Looks for Your Big Day
          </h2>

          {/* Description */}
          <p className="mt-4 text-gray-400 text-sm sm:text-base md:text-lg leading-relaxed">
            HD & Airbrush Bridal Makeup • Engagement • Party Glam — Available in
            Minal Residency, Bhopal. Trial sessions & bridal packages from{" "}
            <strong className="text-xl sm:text-2xl md:text-3xl text-white tracking-wide">
              ₹9,999
            </strong>.
          </p>

          {/* Buttons */}
          <div className="flex justify-center items-center gap-5 flex-wrap mt-6">
            <a
              href="https://wa.me/917224050061?text=Hi%20Nick%20Makeovers%2C%20I%20want%20to%20book%20a%20trial"
              target="_blank"
              rel="noopener noreferrer"
            >
              <button
                className="px-6 py-3 bg-[#9b5b4a] font-semibold rounded-xl shadow-lg
                transition-all duration-300 hover:scale-105 hover:shadow-yellow-950 active:scale-95"
              >
                BOOK NOW
              </button>
            </a>

            <a
              className="text-lg sm:text-xl text-[#caa76d] hover:text-white transition"
              href="https://wa.me/917224050061?text=Hello%20Nick%20Makeovers%2C%20I%20want%20to%20book%20a%20trial"
              target="_blank"
              rel="noopener noreferrer"
            >
              📞 7224050061
            </a>
          </div>

          {/* Features */}
          <div className="flex flex-wrap justify-center mt-4">
            <ul className="flex flex-wrap gap-3 text-gray-400 text-xs sm:text-sm text-center">
              <li>HD & Airbrush Specialists |</li>
              <li>Trial Sessions Available |</li>
              <li>Hygiene-first, Premium Products</li>
            </ul>
          </div>

        </div>
      </div>
    </div>
</div>
   </div>
  );
};

export default MobileHero;