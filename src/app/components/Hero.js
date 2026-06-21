"use client";
import { useState } from "react";
import Image from "next/image";

const heroSlides = [
  {
    src: "https://images.unsplash.com/photo-1564760055775-d63b17a55c44?w=1920&q=90",
    alt: "Big Five animals on the Amboseli plains with Mt. Kilimanjaro and a golden sunrise at the horizon",
  },
  {
    src: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1920&q=90",
    alt: "Pristine Kenyan coastal beach with tall coconut palm trees and turquoise waters",
  },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((i) => (i - 1 + heroSlides.length) % heroSlides.length);
  const next = () => setCurrent((i) => (i + 1) % heroSlides.length);

  return (
    <section className="relative h-screen min-h-[680px] overflow-hidden">

      {/* ── Slides ── */}
      {heroSlides.map((slide, i) => (
        <div
          key={i}
          className={`absolute inset-0 transition-opacity duration-700 ${
            i === current ? "opacity-100 z-0" : "opacity-0 -z-10"
          }`}
        >
          <Image
            src={slide.src}
            alt={slide.alt}
            fill
            className="object-cover"
            priority={i === 0}
          />
        </div>
      ))}

      {/* ── Gradient overlays ── */}
      <div className="absolute inset-0 bg-gradient-to-b from-sky-900/25 via-transparent to-amber-800/50 pointer-events-none z-10" />
      <div className="absolute inset-0 bg-black/45 pointer-events-none z-10" />

      {/* ── Hero text ── */}
      <div className="relative z-20 h-full flex flex-col items-center justify-center text-center text-white px-4">
        <span className="inline-block bg-amber-500 text-white text-xs font-bold px-4 py-1.5 rounded-full mb-6 tracking-widest uppercase">
          Discover Kenya
        </span>

        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6 drop-shadow-lg max-w-4xl">
          Experience the Wild<br />
          Heart of <span className="text-amber-400">Kenya</span>
        </h1>

        <p className="text-lg md:text-xl text-white/85 mb-10 max-w-2xl leading-relaxed">
          From the snow-capped peak of Kilimanjaro and the Big Five on the savanna, to
          palm-fringed coral coastlines — Kenya is the adventure of a lifetime
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="/#"
            className="bg-amber-500 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-amber-600 transition-colors shadow-lg"
          >
            Explore Our Tours
          </a>
          <a
            href="/#"
            className="border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-gray-900 transition-colors"
          >
            View Destinations
          </a>
        </div>

        {/* Mini stats */}
        <div className="flex flex-wrap justify-center gap-6 sm:gap-10 mt-12 text-white/80">
          {[
            { value: "30+", label: "Safari Parks" },
            { value: "500km", label: "Coastline" },
            { value: "5K+", label: "Happy Travelers" },
          ].map((s, i) => (
            <div key={s.label} className="flex items-center gap-2">
              {i > 0 && <span className="w-px h-4 bg-white/30 hidden sm:block" />}
              <span className="text-amber-400 font-bold text-lg">{s.value}</span>
              <span className="text-sm">{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ── Prev arrow ── */}
      <button
        onClick={prev}
        className="absolute left-4 sm:left-6 top-1/2 -translate-y-1/2 z-30 bg-black/40 hover:bg-black/70 text-white p-3 rounded-full transition-colors backdrop-blur-sm border border-white/20"
        aria-label="Previous slide"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      {/* ── Next arrow ── */}
      <button
        onClick={next}
        className="absolute right-4 sm:right-6 top-1/2 -translate-y-1/2 z-30 bg-black/40 hover:bg-black/70 text-white p-3 rounded-full transition-colors backdrop-blur-sm border border-white/20"
        aria-label="Next slide"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* ── Dot indicators ── */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-30 flex gap-2.5">
        {heroSlides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`rounded-full transition-all duration-300 ${
              i === current
                ? "bg-amber-400 w-6 h-2.5"
                : "bg-white/50 hover:bg-white/80 w-2.5 h-2.5"
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>

      {/* Slide counter */}
      <div className="absolute bottom-10 right-6 z-30 text-white/60 text-sm font-medium">
        {current + 1} / {heroSlides.length}
      </div>
    </section>
  );
}
