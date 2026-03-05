import { MagneticCursor } from "@/components/MagneticCursor";
import { Navbar }         from "@/components/Navbar";
import { HeroBanner }     from "@/components/HeroBanner";
import { ProductsSection } from "@/components/ProductsSection";
import { Product3DSpotlight } from "@/components/Product3DSpotlight";
import { WhyChooseUs }    from "@/components/WhyChooseUs";
import { AboutUs }        from "@/components/AboutUs";
import { Testimonials }   from "@/components/Testimonials";
import { Footer }         from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#050810] text-white overflow-hidden">
      <MagneticCursor />
      <Navbar />
      <HeroBanner />
      <ProductsSection />
      <Product3DSpotlight />
      <WhyChooseUs />
      <AboutUs />
      <Testimonials />
      <Footer />
    </div>
  );
}
