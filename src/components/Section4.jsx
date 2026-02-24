const PackagesSection = () => {
  const packages = [
    {
      title: "Bridal Signature",
      price: "₹9,999",
      desc: "Consultation • 1 Trial • HD makeup • False lashes • 2-hour on-site • Touch-up kit",
    },
    {
      title: "Bridal Premium",
      price: "₹14,999",
      desc: "Extended trial • HD + Airbrush blend • Designer hair • Assistant support • 3-hour on-site",
      featured: true,
    },
    {
      title: "Engagement",
      price: "₹4,999",
      desc: "Soft glam engagement look • Hairstyling • Lashes included",
    },
    {
      title: "Party",
      price: "₹2,499",
      desc: "Party makeup + quick hair setting • 90 min service",
    },
    {
      title: "Add-ons",
      price: "",
      desc: "Airbrush upgrade ₹2,500 • Bridal hair ₹1,500 • Additional touch-up hour ₹1,000/hr",
    },
    {
      title: "Outstation",
      price: "",
      desc: "Custom quote — includes travel and accommodation.",
    },
  ];

  return (
    <section id="packages" className="py-24 px-6 bg-black text-white">
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-16">
          <h3 className="text-4xl font-bold text-[#caa76d] tracking-wide">
            Packages & Pricing
          </h3>
          <p className="text-gray-400 mt-4">
            Transparent pricing crafted for every bridal need.
          </p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">

          {packages.map((pkg, index) => (
            <div
              key={index}
              className={`relative rounded-2xl p-8 border transition duration-300 
              ${pkg.featured 
                ? "bg-linear-to-br from-[#caa76d] to-yellow-600 text-black scale-105 shadow-2xl" 
                : "bg-zinc-900 border-[#caa76d]/30 hover:border-[#caa76d] hover:shadow-[0_0_30px_rgba(202,167,109,0.3)]"
              }`}
            >

              {/* Featured Tag */}
              {pkg.featured && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-black text-[#caa76d] px-4 py-1 rounded-full text-sm font-semibold">
                  Most Popular
                </div>
              )}

              <h4 className={`text-xl font-semibold ${pkg.featured ? "text-black" : "text-[#caa76d]"}`}>
                {pkg.title}
              </h4>

              {pkg.price && (
                <div className={`text-2xl font-bold mt-3 ${pkg.featured ? "text-black" : "text-white"}`}>
                  {pkg.price}
                </div>
              )}

              <p className={`mt-4 leading-relaxed ${pkg.featured ? "text-black/80" : "text-gray-400"}`}>
                {pkg.desc}
              </p>

            </div>
          ))}

        </div>

        {/* Buttons */}
        <div className="mt-16 flex flex-wrap gap-6 justify-center">
          <a
                      href="https://wa.me/917224050061?text=Hi%20Nick%20Makeovers%2C%20I%20want%20to%20book%20a%20trial" target="_blank"

            className="px-8 py-3 bg-[#caa76d] text-black font-semibold rounded-xl 
            hover:bg-yellow-500 transition duration-300 active:scale-95"
          >
            Check Date Availability
          </a>

          <a
  href="../../src/assets/prizes.pdf"
  download
  className="px-8 py-3 border border-[#caa76d] text-[#caa76d] rounded-xl 
  hover:bg-[#caa76d] hover:text-black transition duration-300"
>
  Download Full Price List
</a>
        </div>

      </div>
    </section>
  );
};

export default PackagesSection;