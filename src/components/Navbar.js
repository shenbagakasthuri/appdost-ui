import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import logo from "../assets/logo.png"; // Make sure this exists in src/assets/

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { name: "Home", href: "#home" },
    { name: "Services", href: "#services" },
    { name: "About", href: "#about" },
    { name: "Portfolio", href: "#portfolio" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav
      className={`fixed w-full z-50 top-0 transition-all duration-700 ${
        isScrolled
          ? "bg-white/90 shadow-md backdrop-blur-md py-2"
          : "bg-gradient-to-r from-[#6FAED6] via-[#6278B6] to-[#8966B6] py-4 shadow-sm"
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        {/* ---------- Left: Logo + Name ---------- */}
        <div className="flex items-center gap-3">
          <img
            src={logo}
            alt="AppDost Logo"
            className="w-16 h-auto object-contain border border-white/40 rounded-md shadow-lg transition-transform duration-300 hover:scale-105"
          />
          <div>
            <h3
              className={`text-xl md:text-2xl font-bold tracking-wide transition-colors ${
                isScrolled ? "text-[#6278B6]" : "text-white"
              }`}
            >
              AppDost
            </h3>
            <p
              className={`text-xs md:text-sm transition-colors ${
                isScrolled ? "text-gray-600" : "text-white/90"
              }`}
            >
              Complete IT Solution
            </p>
          </div>
        </div>

        {/* ---------- Desktop Links ---------- */}
        <ul
          className={`hidden md:flex space-x-8 font-semibold transition-colors ${
            isScrolled ? "text-[#6278B6]" : "text-white"
          }`}
        >
          {links.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                className="relative group transition-all duration-300"
              >
                {link.name}
                <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-white group-hover:w-full transition-all duration-300"></span>
              </a>
            </li>
          ))}
        </ul>

        {/* ---------- Mobile Toggle ---------- */}
        <button
          className={`md:hidden transition-colors ${
            isScrolled ? "text-[#6278B6]" : "text-white"
          }`}
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* ---------- Mobile Menu ---------- */}
      {isOpen && (
        <div className="md:hidden bg-gradient-to-r from-[#6FAED6] via-[#6278B6] to-[#8966B6] text-white shadow-lg rounded-b-2xl py-5 mt-2 animate-slideDown">
          <ul className="flex flex-col items-center space-y-4 font-medium">
            {links.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  className="hover:text-white/80 transition-all duration-300"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
