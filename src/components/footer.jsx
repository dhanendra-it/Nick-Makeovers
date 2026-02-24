const Footer = () => {
  return (
    <footer id="footer" className="bg-black text-white pt-20 pb-10 px-6 border-t border-[#caa76d]/30">
      <div className="max-w-6xl mx-auto">

        {/* Top Section */}
        <div className="grid md:grid-cols-3 gap-12">

          {/* Contact Info */}
          <div>
            <h4 className="text-xl font-semibold text-[#caa76d] mb-4">
              Nick Makeovers
            </h4>
            <p className="text-sm text-gray-400 leading-relaxed">
              Shop No.11, Raj Avenue-2, Minal Shopping Street,<br />
              Minal Residency, Bhopal
            </p>

            <p className="mt-4 text-sm">
              <span className="text-[#caa76d] font-medium">Phone:</span>{" "}
              <a
                href="tel:+917224050061"
                className="text-gray-300 hover:text-[#caa76d]"
              >
                7224050061
              </a>
            </p>

            <p className="mt-2 text-sm text-gray-400">
              Mon–Sat 10:00–20:00 <br />
              Sun 10:00–18:00
            </p>

            {/* Buttons */}
            <div className="mt-5 flex gap-4 flex-wrap">
              <a
                href="https://wa.me/917224050061?text=Hello%20Nick%20Makeovers%2C%20I%20need%20information%20about%20packages"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 bg-[#caa76d] text-black text-sm font-semibold rounded-lg hover:bg-yellow-500 transition"
              >
                WhatsApp
              </a>

              <a
                href="https://www.google.com/maps/place/Nick+Makeovers+%7C+Salon+%26+Makeup+Studio/@23.2711584,77.460102,574m/data=!3m1!1e3!4m15!1m8!3m7!1s0x397c697b43596fd3:0x85ebed625f35557f!2sNick+Makeovers+%7C+Salon+%26+Makeup+Studio!8m2!3d23.2718263!4d77.4591926!10e1!16s%2Fg%2F11ynk60ywm!3m5!1s0x397c697b43596fd3:0x85ebed625f35557f!8m2!3d23.2718263!4d77.4591926!16s%2Fg%2F11ynk60ywm?entry=ttu&g_ep=EgoyMDI2MDIxOC4wIKXMDSoASAFQAw%3D%3D"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 border border-[#caa76d] text-[#caa76d] text-sm rounded-lg hover:bg-[#caa76d] hover:text-black transition"
              >
                Google Maps
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-[#caa76d] mb-4">
              Quick Links
            </h4>
            <div className="flex flex-col gap-3 text-sm">
              <a href="#packages" className="text-gray-400 hover:text-[#caa76d]">
                Packages
              </a>
              <a href="#gallery" className="text-gray-400 hover:text-[#caa76d]">
                Gallery
              </a>
              <a href="#reviews" className="text-gray-400 hover:text-[#caa76d]">
                Reviews
              </a>
            </div>
          </div>

          {/* Socials */}
          <div>
            <h4 className="text-lg font-semibold text-[#caa76d] mb-4">
              Follow Us
            </h4>
            <div className="flex flex-col gap-3 text-sm">
              <a
                href="https://www.instagram.com/nick_makeovers/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-[#caa76d]"
              >
                Instagram
              </a>
              <a
                href=""
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-[#caa76d]"
              >
                Facebook
              </a>
              <a
                href="https://wa.me/917224050061"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-[#caa76d]"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-14 pt-6 border-t border-[#caa76d]/20 text-center text-xs text-gray-500">
          © {new Date().getFullYear()} Nick Makeovers — All Rights Reserved.
        </div>

      </div>
    </footer>
  );
};

export default Footer;