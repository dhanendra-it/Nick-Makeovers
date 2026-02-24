import React from "react";

const LeftHero = () => {
  return (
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
  );
};

export default LeftHero;