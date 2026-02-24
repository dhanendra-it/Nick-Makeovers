import Sec3Bg from "../../src/assets/section-3-bg1.jpg";

const ServicesSection = () => {
  const services = [
    {
      title: "Bridal Makeup (HD & Airbrush)",
      desc: "Wedding-day finishes that photograph beautifully and last for hours.",
    },
    {
      title: "Engagement / Pre-wedding",
      desc: "Soft glam and contemporary bridal styling for pre-wedding events.",
    },
    {
      title: "Party & Reception Makeup",
      desc: "Quick glamorous looks for friends, family and reception events.",
    },
    {
      title: "Hair Styling",
      desc: "Designer buns, braids, curls and styling to match your look.",
    },
    {
      title: "Facial & Skin Prep",
      desc: "Pre-bridal glow treatments to create a flawless makeup base.",
    },
    {
      title: "Outstation & Destination Bridal",
      desc: "Custom quotes for travel, accommodation & assistant support.",
    },
  ];

  return (
    <section
      id="services"
      className="relative py-24 px-6 text-white overflow-hidden"
    >
      {/* Background Image */}
      <img
        src={Sec3Bg}
        alt=""
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Black Overlay */}
      <div className="absolute inset-0 bg-black/65"></div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-16">
          <h3 className="text-4xl font-bold text-[#caa76d] tracking-wide">
            Our Top Services
          </h3>
          <p className="text-gray-300 mt-4">
            Luxury bridal artistry crafted with elegance & precision.
          </p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-black/60 backdrop-blur-sm border border-[#caa76d]/40 rounded-2xl p-8 
              hover:border-[#caa76d] hover:shadow-[0_0_30px_rgba(202,167,109,0.3)] 
              transition duration-300 hover:-translate-y-2"
            >
              <h4 className="text-xl font-semibold text-[#caa76d]">
                {service.title}
              </h4>
              <p className="text-gray-300 mt-4 leading-relaxed">
                {service.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;