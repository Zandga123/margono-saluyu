import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import FeatureSection from "@/components/FeatureSection";
import ProductSection from "@/components/ProductSection";
import Footer from "@/components/Footer"; // <--- Import Footer

export default function Home() {
  return (
    <main className="min-h-screen bg-brand-light">
      <Navbar />
      <HeroSection />
      <FeatureSection />
      <ProductSection />
      
      {/* BAGIAN AKHIR */}
      <Footer />
      
    </main>
  );
}