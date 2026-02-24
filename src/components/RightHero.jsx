import React from "react";

import img1 from "../../src/assets/mainSliderImages/1.avif";
import img2 from "../../src/assets/mainSliderImages/2.avif";
import img3 from "../../src/assets/mainSliderImages/3.avif";
import img4 from "../../src/assets/mainSliderImages/4.avif";

import img11 from "../../src/assets/mainSliderImages/11.avif";
import img12 from "../../src/assets/mainSliderImages/12.avif";
import img13 from "../../src/assets/mainSliderImages/13.avif";
import img14 from "../../src/assets/mainSliderImages/14.avif";

const RightHero = () => {
  const slider1 = [img1, img2, img3, img4];
  const slider2 = [img11, img12, img13, img14];

  return (
    <div className="w-1/2 hidden md:flex gap-1 overflow-hidden px-6">

      {/* UP SCROLL */}
      <div className="w-1/2 h-full overflow-hidden relative">
        <div className="absolute animate-scroll-up">
          {[...slider1, ...slider1].map((img, i) => (
            <img
              key={i}
              src={img}
              alt=""
              className="w-full h-90 object-cover mb-6 rounded-2xl"
            />
          ))}
        </div>
      </div>

      {/* DOWN SCROLL */}
      <div className="w-1/2 h-full overflow-hidden relative">
        <div className="absolute animate-scroll-down">
          {[...slider2, ...slider2].map((img, i) => (
            <img
              key={i}
              src={img}
              alt=""
              className="w-full h-90 object-cover mb-6 rounded-2xl"
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default RightHero;