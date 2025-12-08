"use client";
import { useEffect } from "react";
import { FaWhatsapp } from "react-icons/fa";
import Image from "next/image";
import { motion } from "framer-motion";
import ProductSection from "@/components/ProductSection";
import CertificateSection from "@/components/CertificateSection";


export default function Home() {
  useEffect(() => {
    // scroll to top on page load
    window.scrollTo(0, 0);
  }, []);
  return (
    <main className="min-h-screen bg-white text-black">
      {/* Header */}
      <header className="bg-gray-800 w-full text-white">
        <div className="flex flex-wrap items-center justify-between px-4 sm:px-6 py-4">
          {/* Logo */}
          <div className="flex items-center">
            <Image
              src="/Logo.png"
              alt="Company Logo"
              width={140}
              height={44}
              className="object-contain"
              priority
            />
          </div>

          {/* Navigation */}
          <nav className="flex gap-4 sm:gap-6 text-xs sm:text-sm font-medium mt-3 sm:mt-0">
            <a href="#product" className="hover:opacity-70">Produk</a>
            <a href="#certificate" className="hover:opacity-70">Sertifikat</a>
            <a href="#contact" className="hover:opacity-70">Kontak</a>
          </nav>
        </div>
      </header>

      {/* Hero Section - Responsive Image */}
      <section className="relative w-full min-h-[60vh] sm:min-h-screen bg-gray-900">
        <Image
          src="/Nakula01.jpeg"
          alt="Hero background"
          fill
          priority
          quality={100}
          className="object-contain bg-gray-900"
        />
      </section>

      <ProductSection />
      <CertificateSection />

      {/* Footer / Contact */}
      <footer id="contact" className="bg-black text-white py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <h3 className="text-xl sm:text-2xl font-bold mb-8 text-center sm:text-left">
          Kontak Kami
        </h3>

        <div className="flex flex-col sm:flex-row justify-between gap-8 text-gray-400 text-sm sm:text-base">
          
          {/* Left Column - Contact */}
          <div className="text-center sm:text-left">
            <p>
              Telp:{" "}
              <a href="tel:+622126962069" className="text-blue-400 underline">
                021-26962069
              </a>
            </p>

            <p className="flex items-center justify-center sm:justify-start gap-2 mt-2">
              <FaWhatsapp className="text-green-500" />
              <a
                href="https://wa.me/+6285722133347"
                target="_blank"
                rel="noopener noreferrer"
                className="text-green-500 underline"
              >
                0857-2213-3347
              </a>
            </p>
          </div>

          {/* Right Column - Address */}
          <div className="text-center sm:text-right">
            <p>PT. Nakula Agri Perkasa</p>
            <p>Kampung Cibuang RT 013 RW 005, Desa Sawangan</p>
            <p>Kecamatan Cipeundeuy, Kab. Subang, Jawa Barat 41272</p>
          </div>

        </div>
      </div>
    </footer>

    </main>
  );
}
