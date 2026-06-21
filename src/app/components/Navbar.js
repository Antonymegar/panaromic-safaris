"use client";
import { useState } from "react";
import Link from "next/link";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Destinations", href: "/" },
  { label: "Tours", href: "/" },
  { label: "About", href: "/" },
  { label: "Contact", href: "/" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <Link href="/" className="text-xl font-bold tracking-tight">
            <span className="text-teal-700">Panaromic</span>
            <span className="text-amber-500 m">Safaris</span>
          </Link>

          {/* <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-gray-600 hover:text-teal-700 font-medium text-sm transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div> */}

          <div className="hidden lg:flex items-center gap-3">
            <Link
              href="/#"
              className="bg-teal-700 text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-teal-800 transition-colors"
            >
              Book Now
            </Link>
          </div>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden p-2 text-gray-700 rounded-md"
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {menuOpen && (
          <div className="lg:hidden border-t border-gray-100 py-4 flex flex-col gap-4 pb-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-gray-600 hover:text-teal-700 font-medium px-2"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/"
              className="bg-teal-700 text-white px-5 py-2.5 rounded-full font-semibold text-center hover:bg-teal-800 mx-2"
            >
              Book Now
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
