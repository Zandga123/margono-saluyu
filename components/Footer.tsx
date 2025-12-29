import Link from "next/link";
import { Facebook, Instagram, Phone, MapPin, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-brand-navy text-white pt-16 pb-8 border-t-4 border-brand-gold">
      <div className="container mx-auto px-6">
        
        {/* GRID UTAMA: 3 KOLOM */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          
          {/* KOLOM 1: BRAND */}
          <div>
            <h3 className="text-2xl font-bold text-brand-gold mb-4">
              MARGONO SALUYU
            </h3>
            <p className="text-gray-300 leading-relaxed mb-6">
              Mitra terpercaya Anda dalam mewujudkan hunian impian dan melengkapi keindahan rumah dengan furnitur jati berkualitas asli Klaten.
            </p>
            {/* Sosmed Icons */}
            <div className="flex gap-4">
              <Link href="#" className="p-2 bg-white/10 rounded-full hover:bg-brand-gold transition-colors">
                <Facebook className="w-5 h-5" />
              </Link>
              <Link href="#" className="p-2 bg-white/10 rounded-full hover:bg-brand-gold transition-colors">
                <Instagram className="w-5 h-5" />
              </Link>
            </div>
          </div>

          {/* KOLOM 2: LINK CEPAT */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-brand-cream">Link Cepat</h4>
            <ul className="space-y-3 text-gray-300">
              <li>
                <Link href="#" className="hover:text-brand-gold transition-colors">Beranda</Link>
              </li>
              <li>
                <Link href="#" className="hover:text-brand-gold transition-colors">Katalog Properti</Link>
              </li>
              <li>
                <Link href="#" className="hover:text-brand-gold transition-colors">Mebel Jati</Link>
              </li>
              <li>
                <Link href="#" className="hover:text-brand-gold transition-colors">Tentang Kami</Link>
              </li>
            </ul>
          </div>

          {/* KOLOM 3: KONTAK */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-brand-cream">Hubungi Kami</h4>
            <ul className="space-y-4 text-gray-300">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-brand-gold shrink-0 mt-1" />
                <span>Jl. Kita masih panjang</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-brand-gold shrink-0" />
                <span>+6285817980808</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-brand-gold shrink-0" />
                <span>info@margonosaluyu.com</span>
              </li>
            </ul>
          </div>

        </div>

        {/* GARIS PEMBATAS & COPYRIGHT */}
        <div className="border-t border-white/10 pt-8 text-center text-gray-400 text-sm">
          <p>&copy; {new Date().getFullYear()} Margono Saluyu. All rights reserved.</p>
        </div>

      </div>
    </footer>
  );
}