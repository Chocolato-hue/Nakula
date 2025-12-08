"use client";

import { useRef, useState, useEffect } from "react";
import Image from "next/image";

const certificates = [
  "/certificates/certificate01.jpeg",
  "/certificates/certificate02.jpeg",
  "/certificates/certificate03.jpeg",
  "/certificates/certificate04.jpeg",
];

export default function CertificateSection() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const scrollLeft = () => {
    if (scrollRef.current) scrollRef.current.scrollBy({ left: -320, behavior: "smooth" });
  };

  const scrollRight = () => {
    if (scrollRef.current) scrollRef.current.scrollBy({ left: 320, behavior: "smooth" });
  };

  // Update currentIndex based on scroll position (for mobile dots)
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    const handleScroll = () => {
      const scrollLeft = el.scrollLeft;
      const width = 288; // w-72 + space-x-6
      const index = Math.round(scrollLeft / width);
      setCurrentIndex(index);
    };

    el.addEventListener("scroll", handleScroll, { passive: true });
    return () => el.removeEventListener("scroll", handleScroll);
  }, []);
	
		// 2️⃣ Add this useEffect right after for auto-slide
	useEffect(() => {
		const el = scrollRef.current;
		if (!el) return;

		const width = 288; // card width + gap

		const interval = setInterval(() => {
			const maxScroll = el.scrollWidth - el.clientWidth;
			if (el.scrollLeft >= maxScroll) {
				el.scrollTo({ left: 0, behavior: "smooth" });
			} else {
				el.scrollBy({ left: width, behavior: "smooth" });
			}
		}, 3000); // slide every 3 seconds

		return () => clearInterval(interval);
	}, []);

  const scrollToIndex = (index: number) => {
    if (!scrollRef.current) return;
    const width = 288; // w-72 + space-x-6
    scrollRef.current.scrollTo({ left: index * width, behavior: "smooth" });
  };

  return (
    <section id="certificate" className="bg-gray-50 py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-6 gap-1">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
            Sertifikat
          </h2>

          {/* Mobile instructions - 2 baris */}
          <div className="text-gray-500 text-xs sm:hidden">
            Ketuk untuk melihat ukuran penuh. Geser untuk lihat lainnya &rarr;
          </div>

          {/* Desktop instructions - 1 kalimat */}
          <p className="hidden sm:block text-gray-500 text-sm">
            Ketuk untuk melihat ukuran penuh. Gunakan panah kiri dan kanan untuk navigasi.
          </p>
        </div>

        {/* Carousel Wrapper */}
        <div className="relative px-0 sm:px-12 group">
          
          {/* Left Arrow */}
          <button
						onClick={scrollLeft}
						className="hidden sm:flex absolute left-0 top-1/2 -translate-y-1/2 z-20 
											w-10 h-10 items-center justify-center
											bg-black/40 text-white rounded-full shadow-lg 
											hover:bg-black/60 hover:scale-110 transition-all"
						aria-label="Scroll left"
					>
						<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
							<path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
						</svg>
					</button>

          {/* Scrollable Area */}
          <div
            ref={scrollRef}
            className="flex space-x-6 overflow-x-auto scrollbar-hide py-4 scroll-smooth relative"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {certificates.map((src, index) => (
              <div
                key={index}
                className="flex-shrink-0 w-72 h-52 bg-white border border-gray-100 rounded-xl shadow-sm hover:shadow-md transition-shadow overflow-hidden relative cursor-pointer group/card"
                onClick={() => setActiveIndex(index)}
              >
                <Image
                  src={src}
                  alt={`Certificate ${index + 1}`}
                  fill
                  style={{ objectFit: "contain" }}
                  className="group-hover/card:scale-105 transition-transform duration-500"
                />
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-black/0 group-hover/card:bg-black/10 transition-colors flex items-center justify-center">
                   <span className="opacity-0 group-hover/card:opacity-100 bg-black/60 text-white text-xs px-2 py-1 rounded-md transition-opacity">
                     View
                   </span>
                </div>
              </div>
            ))}

            {/* Mobile gradient hint */}
            <div className="sm:hidden absolute top-0 right-0 h-full w-8 bg-gradient-to-l from-gray-50 to-transparent pointer-events-none"></div>
            <div className="sm:hidden absolute top-0 left-0 h-full w-8 bg-gradient-to-r from-gray-50 to-transparent pointer-events-none"></div>
          </div>

          {/* Right Arrow */}
          <button
						onClick={scrollRight}
						className="hidden sm:flex absolute right-0 top-1/2 -translate-y-1/2 z-20 
											w-10 h-10 items-center justify-center
											bg-black/40 text-white rounded-full shadow-lg 
											hover:bg-black/60 hover:scale-110 transition-all"
						aria-label="Scroll right"
					>
						<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
							<path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
						</svg>
					</button>
        </div>

        {/* Mobile dots indicator */}
        <div className="flex justify-center mt-3 space-x-1 sm:hidden">
          {certificates.map((_, i) => (
            <span
              key={i}
              onClick={() => scrollToIndex(i)}
              className={`w-2 h-2 rounded-full cursor-pointer transition-all ${i === currentIndex ? "bg-gray-900" : "bg-gray-400"}`}
            ></span>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      {activeIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveIndex(null)}
        >
          <button
            onClick={() => setActiveIndex(null)}
            className="absolute top-6 right-6 text-white/70 hover:text-white p-2 z-50"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-8 h-8">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* Prev Arrow */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setActiveIndex((prev) => (prev !== null ? (prev - 1 + certificates.length) % certificates.length : 0));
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
              setActiveIndex((prev) => (prev !== null ? (prev + 1) % certificates.length : 0));
            }}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-white p-4"
          >
             <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-10 h-10">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
            </svg>
          </button>

          <div className="relative w-full max-w-5xl h-[85vh]">
            <Image
              src={certificates[activeIndex]}
              alt="Certificate Full"
              fill
              style={{ objectFit: "contain" }}
              className="rounded-lg shadow-2xl"
            />
          </div>
        </div>
      )}
    </section>
  );
}
