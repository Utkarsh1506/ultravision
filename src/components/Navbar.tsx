"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Sustainability", href: "#sustainability" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav className="fixed w-full top-0 z-50 bg-white shadow-lg border-b-4 border-yellow-400">
      <div className="container-custom">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-yellow-400 via-orange-400 to-green-500 flex items-center justify-center shadow-xl transform hover:scale-110 transition-transform">
              <span className="text-white font-bold text-2xl drop-shadow-lg">UV</span>
            </div>
            <div className="hidden sm:block">
              <span className="text-2xl font-bold bg-gradient-to-r from-yellow-600 via-orange-500 to-green-600 bg-clip-text text-transparent">
                Ultra Vision
              </span>
              <p className="text-xs text-green-600 font-semibold">Solar Energy Solutions</p>
            </div>
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex gap-8 items-center">
            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-gray-700 hover:text-green-600 transition-colors font-medium text-base"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden md:flex gap-4">
            <a
              href="#contact"
              className="bg-gradient-to-r from-yellow-400 via-orange-500 to-green-500 text-white px-8 py-3 rounded-xl font-bold shadow-lg hover:shadow-2xl transition-all hover:scale-110 hover:from-yellow-500 hover:via-orange-600 hover:to-green-600"
            >
              🌞 Get Quote
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-gray-700 hover:text-green-600 transition-colors p-2"
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 shadow-lg">
          <div className="container-custom py-6 flex flex-col gap-4">
            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-gray-700 hover:text-green-600 transition-colors font-medium text-lg py-2"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <a
              href="#contact"
              className="bg-gradient-to-r from-yellow-400 via-orange-500 to-green-500 text-white px-8 py-3 rounded-xl font-bold text-center mt-2 hover:shadow-xl transition-all shadow-lg"
              onClick={() => setIsOpen(false)}
            >
              🌞 Get Quote
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
