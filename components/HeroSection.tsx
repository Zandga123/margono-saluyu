import Image from "next/image";
import { Button } from "@/components/ui/button";

export default function HeroSection() {
  return (
    <section className="relative w-full h-[85vh] md:h-screen flex items-center justify-center overflow-hidden">
      
      {/* 1. BACKGROUND IMAGE */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-bg.jpg" // Pastikan file ini ada!
          alt="Rumah Modern Margono Saluyu"
          fill
          className="object-cover"
          priority
        />
        {/* Overlay Hitam Transparan (Supaya teks putih terbaca) */}
        <div className="absolute inset-0 bg-black/40 md:bg-black/50" />
      </div>

      {/* 2. KONTEN TENGAH */}
      <div className="relative z-10 container px-6 text-center mt-10">
        <div className="max-w-2xl mx-auto flex flex-col items-center">
          
          {/* Headline (Judul Besar) */}
          <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight drop-shadow-md mb-6">
            Wujudkan <br />
            Hunian Asri & <br />
            <span className="text-brand-gold">Isi dengan <br className="md:hidden"/> Jati Abadi</span>
          </h1>

          {/* Dua Tombol Stacked (Atas Bawah) */}
          <div className="flex flex-col w-full max-w-xs gap-4 mt-4">
            {/* Tombol 1: Emas Solid */}
            <Button 
              size="lg" 
              className="w-full bg-brand-gold hover:bg-amber-600 text-white font-bold h-12 text-lg rounded-lg shadow-lg"
            >
              Lihat Katalog Rumah
            </Button>

            {/* Tombol 2: Outline Transparan */}
            <Button 
              variant="outline" 
              size="lg"
              className="w-full border-2 border-brand-gold text-brand-gold bg-black/20 hover:bg-brand-gold hover:text-white font-bold h-12 text-lg rounded-lg backdrop-blur-sm"
            >
              Koleksi Mebel
            </Button>
          </div>

        </div>
      </div>
    </section>
  );
}