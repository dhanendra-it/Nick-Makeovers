const Section2 = () => {
  return (
    <section id="why" className="py-24 px-6 bg-black text-white">
      <div className="max-w-6xl mx-auto bg-linear-to-br from-zinc-900 to-black border border-yellow-600/30 rounded-3xl shadow-[0_0_40px_rgba(255,215,0,0.15)] p-10 flex flex-col md:flex-row items-center gap-12">

        {/* LEFT CONTENT */}
        <div className="flex-1">
          <h3 className="text-3xl md:text-4xl font-bold text-[#caa76d] tracking-wide">
            Premium Makeup Studio for Modern Brides
          </h3>

          <p className="mt-6 text-gray-300 leading-relaxed">
            We craft natural, flawless, picture-ready looks that stay fresh all day.
            From HD & Airbrush techniques to careful skin prep — we handle it all with care.
          </p>

          <ul className="mt-8 space-y-4 text-gray-300">
            <li className="flex items-center gap-3">
              <span className="text-[#caa76d] text-lg">✦</span>
              HD + Airbrush Expertise
            </li>
            <li className="flex items-center gap-3">
              <span className="text-[#caa76d] text-lg">✦</span>
              Professional Hygiene & Sanitization
            </li>
            <li className="flex items-center gap-3">
              <span className="text-[#caa76d] text-lg">✦</span>
              On-site bridal touch-ups & party services
            </li>
          </ul>
        </div>

        {/* RIGHT PRICE CARD */}
        <div className="min-w-70 bg-linear-to-b from-[#caa76d] to-yellow-600 text-black rounded-2xl p-10 text-center shadow-2xl hover:scale-105 transition duration-300">

          <div className="text-lg font-semibold uppercase tracking-wider">
            Bridal Packages from
          </div>

          <div className="text-4xl font-bold mt-4">
            ₹9,999
          </div>

          <a
            href="#packages"
            className="inline-block mt-8 px-6 py-3 bg-black text-[#caa76d] font-semibold rounded-xl border border-black hover:bg-yellow-400 hover:text-black transition duration-300 active:scale-95"
          >
            View Packages
          </a>
        </div>

      </div>
    </section>
  );
};

export default Section2;