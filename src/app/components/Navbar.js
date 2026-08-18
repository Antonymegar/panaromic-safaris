"use client";
import { useState, useRef, useEffect } from "react";
import Link from "next/link";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Destinations", href: "/" },
  { label: "Tours", href: "/" },
  { label: "About", href: "/" },
  { label: "Contact", href: "/" },
];

const bookingOptions = [
  {
    label: "Email",
    href:"mailto:info@panaromicsafaris.co.ke",
    icon: "M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
  },
  {
    label: "Facebook",
    href: "https://web.facebook.com/profile.php?id=61593066407012",
    icon: "M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/panaromicsafaris/",
    icon: "M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37zM17.5 6.5h.01M6.5 6.5A11.5 11.5 0 002 12a11.5 11.5 0 004.5 9h11A11.5 11.5 0 0022 12a11.5 11.5 0 00-4.5-9h-11z",
  },
];

function BookNowDropdown({ mobile = false, onSelect }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    function handleClickOutside(e) {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className={`relative ${mobile ? "w-full" : ""}`} ref={ref}>
      <button
        onClick={() => setOpen((o) => !o)}
        className={`bg-teal-700 text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-teal-800 transition-colors flex items-center justify-center gap-2 ${
          mobile ? "w-full" : ""
        }`}
      >
        Book Now
        <svg
          className={`w-3.5 h-3.5 transition-transform ${open ? "rotate-180" : ""}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {open && (
        <div
          className={`absolute ${
            mobile ? "left-0 right-0" : "right-0"
          } mt-2 w-full sm:w-48 bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden z-10`}
        >
          {bookingOptions.map((opt) => (
            <a
              key={opt.label}
              href={opt.href}
              target={opt.label === "Email" ? undefined : "_blank"}
              rel={opt.label === "Email" ? undefined : "noopener noreferrer"}
              onClick={() => {
                setOpen(false);
                onSelect?.();
              }}
              className="flex items-center gap-3 px-4 py-3 text-sm text-gray-600 hover:bg-gray-50 hover:text-teal-700 transition-colors"
            >
              <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={opt.icon} />
              </svg>
              {opt.label}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}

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
            <BookNowDropdown />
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
            <div className="px-2">
              <BookNowDropdown mobile onSelect={() => setMenuOpen(false)} />
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}