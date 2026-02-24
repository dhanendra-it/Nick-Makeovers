const GallerySection = () => {
  const images = [
    "../../src/assets/sec-5-1.jpg",
    "../../src/assets/sec-5-2.jpg",
    "../../src/assets/sec-5-3.jpg",
   
  ];

  return (
    <section id="gallery" className="py-5 px-6 bg-black text-white">
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-16">
          <h3 className="text-4xl font-bold text-[#caa76d] tracking-wide">
            Our Brides, Our Pride
          </h3>
          <p className="text-gray-400 mt-4">
            A glimpse into our camera-ready bridal looks and transformations.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">

          {images.map((img, index) => (
            <div
              key={index}
              className="relative overflow-hidden rounded-2xl border border-[#caa76d]/30 group"
            >
              <img
                src={img}
                alt={`Bride look ${index + 1}`}
                className="w-full h-80 object-cover transform transition duration-500 group-hover:scale-110"
              />

              {/* Overlay Effect */}
              <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition duration-300"></div>
            </div>
          ))}

        </div>

        {/* Button */}
        <div className="mt-16 text-center">
          <a
            href="https://www.instagram.com/nick_makeovers/" target="_blank"
            className="inline-block px-8 py-3 bg-[#caa76d] text-black font-semibold rounded-xl 
            hover:bg-yellow-500 transition duration-300 active:scale-95"
          >
            View Full Gallery
          </a>
        </div>

      </div>
    </section>
  );
};

export default GallerySection;