import img1 from "../../src/assets/sec-5-1.jpg";
import img2 from "../../src/assets/sec-5-2.jpg";
import img3 from "../../src/assets/sec-5-3.jpg";

const GallerySection = () => {
  const images = [img1, img2, img3];

  return (
    <section id="gallery" className="py-16 px-6 bg-black text-white">
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-12">
          <h3 className="text-3xl md:text-4xl font-bold text-[#caa76d] tracking-wide">
            Our Brides, Our Pride
          </h3>
          <p className="text-gray-400 mt-3 text-sm md:text-base">
            A glimpse into our camera-ready bridal looks and transformations.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

          {images.map((img, index) => (
            <div
              key={index}
              className="relative overflow-hidden rounded-2xl border border-[#caa76d]/30 group"
            >
              <img
                src={img}
                alt={`Bride look ${index + 1}`}
                className="w-full h-64 md:h-80 object-cover transition duration-500 group-hover:scale-110"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition duration-300"></div>
            </div>
          ))}

        </div>

        {/* Button */}
        <div className="mt-12 text-center">
          <a
            href="https://www.instagram.com/nick_makeovers/"
            target="_blank"
            rel="noopener noreferrer"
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