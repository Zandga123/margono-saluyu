import Image from "next/image";
import { Button } from "@/components/ui/button";

export default function ProductSection() {
  return (
    <section className="py-10 bg-brand-light">
      <div className="container mx-auto px-6">
        
        {/* Judul Section */}
        <h2 className="text-3xl font-bold text-brand-navy text-center mb-10">
          Produk Unggulan
        </h2>

        <div className="flex flex-col gap-8">
          
          {/* 1. KARTU PROPERTI (Nuansa Gelap/Navy) */}
          <div className="relative h-64 md:h-80 w-full rounded-3xl overflow-hidden group cursor-pointer shadow-xl">
            {/* Background Image */}
            <Image
              src="/images/properti.jpg" // Pastikan gambar ini ada!
              alt="Katalog Rumah"
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-700"
            />
            {/* Overlay Gradient Navy */}
            <div className="absolute inset-0 bg-brand-navy/60 group-hover:bg-brand-navy/50 transition-colors" />
            
            {/* Teks & Tombol */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4">
              <h3 className="text-2xl md:text-4xl font-bold text-white mb-2 tracking-wider">
                PROPERTI & KAVLING
              </h3>
              <p className="text-gray-200 mb-6 text-sm md:text-base max-w-md">
                Hunian modern dengan legalitas SHM aman di lokasi strategis Klaten.
              </p>
              <Button className="bg-brand-gold hover:bg-amber-600 text-white rounded-full px-8">
                Jelajahi Properti
              </Button>
            </div>
          </div>

          {/* 2. KARTU MEBEL (Nuansa Hangat/Kayu) */}
          <div className="relative h-64 md:h-80 w-full rounded-3xl overflow-hidden group cursor-pointer shadow-xl">
            {/* Background Image */}
            <Image
              src="/images/mebel.jpg" // Pastikan gambar ini ada!
              alt="Katalog Mebel Jati"
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-700"
            />
            {/* Overlay Gradient Coklat/Gold */}
            <div className="absolute inset-0 bg-amber-900/60 group-hover:bg-amber-900/50 transition-colors" />
            
            {/* Teks & Tombol */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4">
              <h3 className="text-2xl md:text-4xl font-bold text-white mb-2 tracking-wider">
                MEBEL JATI ASLI
              </h3>
              <p className="text-gray-200 mb-6 text-sm md:text-base max-w-md">
                Koleksi furnitur jati kualitas ekspor untuk mempercantik hunian Anda.
              </p>
              <Button variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-brand-navy rounded-full px-8">
                Lihat Koleksi Mebel
              </Button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}