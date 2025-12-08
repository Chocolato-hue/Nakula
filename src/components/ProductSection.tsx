"use client";

import { useRef, useState, useEffect } from "react";
import Image from "next/image";

const products = [
  "/products/product01.jpeg",
  "/products/product02.jpeg",
  "/products/product03.jpeg",
  "/products/product04.jpeg",
  "/products/product05.jpeg",
];

export default function ProductSection() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Update currentIndex based on scroll position
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    const handleScroll = () => {
      const scrollLeft = el.scrollLeft;
      const width = 256 + 24; // w-64 + gap
      const index = Math.round(scrollLeft / width);
      setCurrentIndex(index);
    };

    el.addEventListener("scroll", handleScroll, { passive: true });
    return () => el.removeEventListener("scroll", handleScroll);
  }, []);

  // Auto-slide carousel
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    const width = 256 + 24;
    const interval = setInterval(() => {
      const maxScroll = el.scrollWidth - el.clientWidth;
      if (el.scrollLeft >= maxScroll) {
        el.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        el.scrollBy({ left: width, behavior: "smooth" });
      }
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const scrollLeft = () => {
    if (scrollRef.current) scrollRef.current.scrollBy({ left: -320, behavior: "smooth" });
  };

  const scrollRight = () => {
    if (scrollRef.current) scrollRef.current.scrollBy({ left: 320, behavior: "smooth" });
  };

  return (
    <section id="product" className="bg-slate-950 text-slate-200 py-16 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-6 gap-1">
          <h2 className="text-3xl md:text-4xl font-serif text-white">Produk</h2>

          {/* Mobile instructions */}
          <div className="text-gray-300 text-xs sm:hidden leading-snug">
            <p>Ketuk untuk melihat ukuran penuh.</p>
            <p>Geser untuk melihat produk lainnya &rarr;</p>
          </div>

          {/* Desktop instructions */}
          <p className="hidden sm:block text-gray-400 text-sm">
            Ketuk untuk melihat ukuran penuh. Gunakan panah kiri/kanan untuk navigasi.
          </p>
        </div>

        {/* Carousel */}
        <div className="relative px-12 group">
          {/* Left Arrow */}
          <button
            onClick={scrollLeft}
            className="hidden sm:flex absolute -left-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 items-center justify-center
                      bg-white border border-gray-200 text-gray-700 rounded-full shadow-lg
                      hover:bg-gray-100 hover:scale-110 transition-all"
            aria-label="Scroll left"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
            </svg>
          </button>

          {/* Scrollable Products */}
          <div
            ref={scrollRef}
            className="flex space-x-6 overflow-x-auto scrollbar-hide py-4 scroll-smooth relative"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {products.map((src, index) => (
              <div
                key={index}
                className="flex-shrink-0 w-64 sm:w-72 h-52 bg-slate-900 rounded-xl shadow-md cursor-pointer relative overflow-hidden group/card"
                onClick={() => setActiveIndex(index)}
              >
                <div className="w-full h-full relative transition-transform duration-500 group-hover/card:scale-105">
                  <Image src={src} alt={`Product ${index + 1}`} fill style={{ objectFit: "contain" }} />
                </div>
              </div>
            ))}
          </div>

          {/* Right Arrow */}
          <button
            onClick={scrollRight}
            className="hidden sm:flex absolute -right-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 items-center justify-center
                      bg-white border border-gray-200 text-gray-700 rounded-full shadow-lg
                      hover:bg-gray-100 hover:scale-110 transition-all"
            aria-label="Scroll right"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
            </svg>
          </button>
        </div>

        {/* Mobile dots */}
        <div className="flex justify-center mt-3 space-x-1 sm:hidden">
          {products.map((_, i) => (
            <span
              key={i}
              className={`w-2 h-2 rounded-full transition-all ${i === currentIndex ? "bg-white" : "bg-gray-500"}`}
            ></span>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      {activeIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
          onClick={() => setActiveIndex(null)}
        >
          {/* Close */}
          <button
            onClick={() => setActiveIndex(null)}
            className="absolute top-6 right-6 text-white/70 hover:text-white p-2 z-50"
          >
            ✕
          </button>

          {/* Prev Arrow */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setActiveIndex((prev) => (prev !== null ? (prev - 1 + products.length) % products.length : 0));
            }}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-white p-4"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-10 h-10">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
            </svg>
          </button>

          {/* Next Arrow */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setActiveIndex((prev) => (prev !== null ? (prev + 1) % products.length : 0));
            }}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-white p-4"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-10 h-10">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
            </svg>
          </button>

          <div className="relative w-full max-w-5xl h-[80vh]" onClick={(e) => e.stopPropagation()}>
            <Image
              key={activeIndex}
              src={products[activeIndex]}
              alt="Product Full Screen"
              fill
							sizes="(max-width: 640px) 100vw, 18rem"
              style={{ objectFit: "contain" }}
            />
          </div>
        </div>
      )}
    </section>
  );
}
