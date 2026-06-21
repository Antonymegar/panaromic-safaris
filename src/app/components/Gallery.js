"use client";
import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";

const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=1200&q=85",
    alt: "Wildebeest crossing the Mara River during the Great Migration",
    tall: true,
  },
  {
    src: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=85",
    alt: "Pristine white-sand beach on the Kenyan coast, Diani",
    tall: false,
  },
  {
    src: "https://images.unsplash.com/photo-1564760055775-d63b17a55c44?w=1200&q=85",
    alt: "Elephant herd at sunset in Amboseli National Park",
    tall: false,
  },
  {
    src: "https://images.unsplash.com/photo-1546182990-dffeafbe841d?w=1200&q=85",
    alt: "Lion resting on a rocky outcrop in Tsavo",
    tall: false,
  },
  {
    src: "https://images.unsplash.com/photo-1499678329028-101435549a4e?w=1200&q=85",
    alt: "Crystal-clear turquoise waters off Lamu Island",
    tall: false,
  },
  {
    src: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=1200&q=85",
    alt: "Golden sunrise over the Masai Mara savanna",
    tall: true,
  },
];

export default function Gallery() {
  const [lightbox, setLightbox] = useState(null);

  const close = useCallback(() => setLightbox(null), []);
  const prev = useCallback(
    () => setLightbox((i) => (i - 1 + galleryImages.length) % galleryImages.length),
    []
  );
  const next = useCallback(
    () => setLightbox((i) => (i + 1) % galleryImages.length),
    []
  );

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [lightbox, close, prev, next]);

  return (
    <>
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-teal-700 font-semibold text-xs uppercase tracking-widest">
              Travel Gallery
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-3 mb-4">
              Kenya Through Our Lens
            </h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">
              Click any image to explore in full — a glimpse of the extraordinary Kenya awaiting you
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {galleryImages.map((img, i) => (
              <button
                key={i}
                onClick={() => setLightbox(i)}
                className={`relative overflow-hidden rounded-2xl group cursor-zoom-in focus:outline-none focus:ring-2 focus:ring-teal-500 ${
                  img.tall ? "row-span-2 aspect-[3/4]" : "aspect-square"
                }`}
                aria-label={`View: ${img.alt}`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/35 transition-colors duration-300 flex items-center justify-center">
                  <div className="bg-white/90 text-teal-700 p-3 rounded-full opacity-0 group-hover:opacity-100 transition-all scale-75 group-hover:scale-100 duration-300 shadow-lg">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                    </svg>
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* <div className="text-center mt-10">
            <Link
              href="/gallery"
              className="border-2 border-teal-700 text-teal-700 px-8 py-3 rounded-full font-semibold hover:bg-teal-700 hover:text-white transition-all inline-block"
            >
              View Full Gallery
            </Link>
          </div> */}
        </div>
      </section>

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-md flex items-center justify-center p-4"
          onClick={close}
          role="dialog"
          aria-modal="true"
          aria-label="Image lightbox"
        >
          {/* Counter */}
          <div className="absolute top-5 left-5 bg-black/60 text-white text-xs px-3 py-1.5 rounded-full">
            {lightbox + 1} / {galleryImages.length}
          </div>

          {/* Close */}
          <button
            onClick={close}
            className="absolute top-5 right-5 bg-black/60 hover:bg-white/20 text-white p-2.5 rounded-full transition-colors"
            aria-label="Close lightbox"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* Prev */}
          <button
            onClick={(e) => { e.stopPropagation(); prev(); }}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/60 hover:bg-white/20 text-white p-3 rounded-full transition-colors"
            aria-label="Previous image"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          {/* Image */}
          <div
            className="relative w-full max-w-5xl max-h-[85vh]"
            style={{ aspectRatio: "16/10" }}
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={galleryImages[lightbox].src}
              alt={galleryImages[lightbox].alt}
              fill
              className="object-contain"
              priority
            />
          </div>

          {/* Next */}
          <button
            onClick={(e) => { e.stopPropagation(); next(); }}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/60 hover:bg-white/20 text-white p-3 rounded-full transition-colors"
            aria-label="Next image"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* Caption */}
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent px-6 py-5 text-center">
            <p className="text-white/90 text-sm max-w-2xl mx-auto">
              {galleryImages[lightbox].alt}
            </p>
            {/* Thumbnail dots */}
            <div className="flex justify-center gap-2 mt-3">
              {galleryImages.map((_, i) => (
                <button
                  key={i}
                  onClick={(e) => { e.stopPropagation(); setLightbox(i); }}
                  className={`w-2 h-2 rounded-full transition-all ${
                    i === lightbox ? "bg-amber-400 w-4" : "bg-white/40 hover:bg-white/70"
                  }`}
                  aria-label={`Go to image ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
