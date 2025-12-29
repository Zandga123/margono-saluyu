import { ShieldCheck, Hammer, MapPin } from "lucide-react";

export default function FeatureSection() {
  // Data fitur kita simpan di array biar kodingan rapi
  const features = [
    {
      icon: <ShieldCheck className="w-10 h-10 text-brand-gold" />, 
      title: "Legalitas Terjamin",
      desc: "Dokumen properti SHM & IMB lengkap dan aman. Transaksi transparan tanpa rasa was-was."
    },
    {
      icon: <Hammer className="w-10 h-10 text-brand-gold" />, 
      title: "Konstruksi Jati Premium",
      desc: "Bangunan kokoh dengan sentuhan akhir kayu jati asli Klaten berkualitas tinggi, tahan lama dan artistik."
    },
    {
      icon: <MapPin className="w-10 h-10 text-brand-gold" />, 
      title: "Lokasi Strategis",
      desc: "Hunian di area berkembang Klaten dengan akses mudah ke fasilitas umum, jalan raya, dan lingkungan asri."
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        
        {/* Grid Container: 1 Kolom di HP, 3 Kolom di Laptop */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          
          {features.map((item, index) => (
            <div 
              key={index} 
              className="flex flex-col items-center text-center md:items-start md:text-left group hover:-translate-y-2 transition-transform duration-300 p-6 rounded-2xl hover:bg-slate-50 border border-transparent hover:border-slate-100"
            >
              {/* Icon Circle */}
              <div className="mb-6 p-4 bg-brand-cream rounded-full group-hover:bg-brand-gold/10 transition-colors">
                {item.icon}
              </div>
              
              {/* Text Content */}
              <h3 className="text-xl font-bold text-brand-navy mb-3">
                {item.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}