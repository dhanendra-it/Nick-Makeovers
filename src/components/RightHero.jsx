import React from 'react'

const RightHero = () => {
    const slider1 = [
    "../../src/assets/mainSliderImages/1.avif",
    "../../src/assets/mainSliderImages/2.avif",
    "../../src/assets/mainSliderImages/3.avif",
    "../../src/assets/mainSliderImages/4.avif",
    
  ];

  const slider2 = [
    "../../src/assets/mainSliderImages/11.avif",
    "../../src/assets/mainSliderImages/12.avif",
    "../../src/assets/mainSliderImages/13.avif",
    "../../src/assets/mainSliderImages/14.avif",
  ];
  return (
    <div className="w-1/2 flex gap-1 overflow-hidden px-6">

        {/* UP */}
        <div className="w-1/2 h-full overflow-hidden relative">
          <div className="absolute animate-[var(--animate-scroll-up)]">
            {[...slider1, ...slider1].map((img, i) => (
              <img
                key={i}
                src={img}
                alt=""
                className="w-full h-100 object-cover mb-6 rounded-xl"
              />
            ))}
          </div>
        </div>

        {/* DOWN */}
        <div className="w-1/2 h-full overflow-hidden relative ">
          <div className="absolute animate-[var(--animate-scroll-down)]">
            {[...slider2, ...slider2].map((img, i) => (
              <img
                key={i}
                src={img}
                alt=""
                className="w-full h-100 object-cover mb-6  rounded-xl"
              />
            ))}
          </div>
        </div>

      </div>
  )
}

export default RightHero
