"use client"; // <--- WAJIB ADA: Biar tombolnya bisa diklik (Interaktif)

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react"; // Kita tambah ikon X untuk tombol close

export default function Navbar() {
  // STATE: Menyimpan status apakah menu sedang buka atau tutup
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-brand-navy/95 backdrop-blur border-b border-white/10 shadow-sm">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        
        {/* 1. LOGO (KIRI) */}
        <Link href="/" className="flex items-center gap-2">
          <div className="relative h-9 w-9 md:h-10 md:w-10">
            <Image 
              src="/images/logo.png" 
              alt="Logo" 
              fill
              className="object-contain"
            />
          </div>
          <div className="flex flex-col">
            <span className="text-lg font-bold text-white tracking-wide">
              MARGONO SALUYU
            </span>
          </div>
        </Link>

        {/* 2. MENU DESKTOP (TENGAH - Hidden di HP) */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-300">
          <Link href="#" className="hover:text-brand-gold transition-colors hover:scale-105 transform duration-200">
            Katalog Rumah
          </Link>
          <Link href="#" className="hover:text-brand-gold transition-colors hover:scale-105 transform duration-200">
            Mebel Jati
          </Link>
          <Link href="#" className="hover:text-brand-gold transition-colors hover:scale-105 transform duration-200">
            Testimoni
          </Link>
        </nav>

        {/* 3. TOMBOL AKSI (KANAN) */}
        <div className="flex items-center gap-4">
          <Button className="hidden md:flex bg-brand-gold hover:bg-amber-700 text-white rounded-full px-6 shadow-[0_0_15px_rgba(217,119,6,0.3)]">
            Hubungi Kami
          </Button>

          {/* TOMBOL HAMBURGER (Hanya di HP) */}
          <button 
            className="md:hidden text-white hover:text-brand-gold transition-colors p-2"
            onClick={() => setIsOpen(!isOpen)} // <-- INI OTAKNYA: Bolak-balik status true/false
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* 4. MENU MOBILE (DROPDOWN) */}
      {/* Hanya muncul jika isOpen = true */}
      {isOpen && (
        <div className="md:hidden absolute top-16 left-0 w-full bg-brand-navy border-b border-white/10 shadow-xl animate-in slide-in-from-top-5 duration-300">
          <div className="flex flex-col p-6 space-y-4 text-center">
            
            <Link 
              href="#" 
              className="text-gray-200 hover:text-brand-gold py-2 text-lg font-medium border-b border-white/5"
              onClick={() => setIsOpen(false)} // Tutup menu pas diklik
            >
              Katalog Rumah
            </Link>
            
            <Link 
              href="#" 
              className="text-gray-200 hover:text-brand-gold py-2 text-lg font-medium border-b border-white/5"
              onClick={() => setIsOpen(false)}
            >
              Mebel Jati
            </Link>
            
            <Link 
              href="#" 
              className="text-gray-200 hover:text-brand-gold py-2 text-lg font-medium border-b border-white/5"
              onClick={() => setIsOpen(false)}
            >
              Tentang Kami
            </Link>

            <Button className="w-full bg-brand-gold hover:bg-amber-700 text-white mt-4 py-6 text-lg rounded-xl">
              Hubungi via WhatsApp
            </Button>
            
          </div>
        </div>
      )}
    </header>
  );
}