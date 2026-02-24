import React, { useState, useEffect } from "react";
import Logo from "../../src/assets/logo.png";
import NavLinks from "./NavLinks";
import { HiOutlineMenu, HiX } from "react-icons/hi";

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showNavbar, setShowNavbar] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  // Hide navbar on scroll down
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > lastScrollY) {
        setShowNavbar(false);
      } else {
        setShowNavbar(true);
      }
      setLastScrollY(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <>
      {/* Navbar */}
      <header
        className={`fixed w-full z-50 transition-transform duration-300 ${
          showNavbar ? "translate-y-0" : "-translate-y-full"
        } bg-black border-b border-[#caa76d]/30`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">

          {/* Logo */}
          <div className="flex items-center gap-3">
            <img className="w-10" src={Logo} alt="Nick Makeovers Logo" />
            <div className="hidden sm:block">
              <h1 className="text-lg font-semibold text-[#caa76d]">
                Nick Makeovers
              </h1>
              <p className="text-xs text-gray-400">
                Bridal & Event Makeup — Bhopal
              </p>
            </div>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8 text-sm text-gray-300">
            <NavLinks />
          </div>

          {/* Desktop Buttons */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="tel:+917224050061"
              className="text-[#caa76d] hover:text-white transition"
            >
              Call Now
            </a>

            <a
              href="https://wa.me/917224050061"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#caa76d] text-black px-4 py-2 rounded-lg font-medium hover:bg-yellow-500 transition"
            >
              Book Trial
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-3xl text-[#caa76d]"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <HiX /> : <HiOutlineMenu />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      <div
        className={`fixed top-0 right-0 py-5 w-64 bg-black border-l border-[#caa76d]/30 z-50 transform transition-transform duration-300 ${
          mobileOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col mt-24 gap-8 px-8 text-lg text-center text-white">
          <a href="#packages" onClick={() => setMobileOpen(false)}>
            Packages
          </a>
          <a href="#gallery" onClick={() => setMobileOpen(false)}>
            Gallery
          </a>
          <a href="#reviews" onClick={() => setMobileOpen(false)}>
            Reviews
          </a>
          <a href="#contact" onClick={() => setMobileOpen(false)}>
            Contact
          </a>
        </div>
      </div>

      {/* Overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40"
          onClick={() => setMobileOpen(false)}
        />
      )}
    </>
  );
};

export default Header;