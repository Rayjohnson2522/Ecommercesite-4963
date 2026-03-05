import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ProductCard3D } from "./ProductCard3D";

gsap.registerPlugin(ScrollTrigger);

const products = [
  {
    id: 1, name: "Air Phantom X1", category: "Footwear", price: 249, originalPrice: 320,
    badge: "New Drop", badgeColor: "#FF6B35", image: "/sneaker-dark.jpg", accentColor: "#FF6B35",
    description: "Ultra-light performance meets street-ready design.",
    tags: ["Running", "Limited"], rating: 4.8, reviews: 2341,
  },
  {
    id: 2, name: "Noir Essence", category: "Fragrance", price: 189, originalPrice: 240,
    badge: "Bestseller", badgeColor: "#00C2CB", image: "/perfume-dark.jpg", accentColor: "#00C2CB",
    description: "A bold statement for those who dare to be different.",
    tags: ["Luxury", "Unisex"], rating: 4.9, reviews: 1876,
  },
  {
    id: 3, name: "Chrono Elite", category: "Watches", price: 895, originalPrice: 1100,
    badge: "Sale", badgeColor: "#FFD700", image: "/watch-dark.jpg", accentColor: "#FFD700",
    description: "Precision engineering wrapped in timeless elegance.",
    tags: ["Premium", "Swiss"], rating: 4.7, reviews: 934,
  },
  {
    id: 4, name: "SoundSphere Pro", category: "Audio", price: 379, originalPrice: 499,
    badge: "Hot", badgeColor: "#FF3CAC", image: "/headphones-dark.jpg", accentColor: "#FF3CAC",
    description: "Immersive 3D audio with active noise cancellation.",
    tags: ["Wireless", "Hi-Fi"], rating: 4.9, reviews: 5621,
  },
];

const filters = ["All", "Footwear", "Fragrance", "Watches", "Audio"];

export function ProductsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".products-heading",
        { y: 50, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.8, ease: "power3.out",
          scrollTrigger: { trigger: ".products-heading", start: "top 85%" },
        }
      );

      gsap.fromTo(".products-filter",
        { y: 20, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.6, ease: "power2.out", stagger: 0.07,
          scrollTrigger: { trigger: ".products-filter", start: "top 88%" },
        }
      );

      gsap.fromTo(".product-card",
        { y: 80, opacity: 0, scale: 0.95 },
        {
          y: 0, opacity: 1, scale: 1,
          duration: 0.8, ease: "power3.out", stagger: 0.15,
          scrollTrigger: { trigger: ".products-grid", start: "top 80%" },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="collection" ref={sectionRef} className="relative py-32 px-6 bg-[#050810]">
      {/* Subtle section glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-1 bg-gradient-to-r from-transparent via-[#FF6B35]/30 to-transparent" />
      <div className="absolute top-1/2 right-0 w-[400px] h-[400px] rounded-full bg-[#FF6B35]/4 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="products-heading flex flex-col md:flex-row items-start md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-px bg-[#FF6B35]" />
              <span className="text-[#FF6B35] text-xs font-bold tracking-[0.35em] uppercase">Featured Collection</span>
            </div>
            <h2 className="font-display text-[clamp(2.2rem,5vw,4rem)] font-black text-white leading-tight">
              Curated For<br />
              <span className="text-white/20">The Elite.</span>
            </h2>
          </div>
          <p className="text-white/35 text-sm leading-relaxed max-w-xs">
            Each product is handpicked for quality, design, and exclusivity. Hover to interact.
          </p>
        </div>

        {/* Filter tabs */}
        <div className="flex items-center gap-2 mb-10 flex-wrap">
          {filters.map((f, i) => (
            <button key={f} className={`products-filter px-5 py-2 rounded-full text-xs font-semibold tracking-wider border transition-all duration-300 ${
              i === 0
                ? "bg-[#FF6B35] border-[#FF6B35] text-white shadow-lg shadow-[#FF6B35]/30"
                : "border-white/10 text-white/40 hover:border-white/25 hover:text-white/70"
            }`}>
              {f}
            </button>
          ))}
          <div className="ml-auto text-white/20 text-xs">{products.length} Products</div>
        </div>

        {/* Grid */}
        <div className="products-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map(p => (
            <ProductCard3D key={p.id} product={p} />
          ))}
        </div>

        {/* Load more */}
        <div className="mt-14 flex justify-center">
          <button
            data-cursor="Explore"
            className="group relative px-10 py-4 rounded-full border border-white/15 text-white/50 hover:text-white text-sm tracking-widest uppercase font-medium overflow-hidden transition-all duration-400 hover:border-[#FF6B35]/40"
          >
            <span className="relative z-10">View All Products</span>
            <div className="absolute inset-0 bg-gradient-to-r from-[#FF6B35]/10 to-[#00C2CB]/10 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
          </button>
        </div>
      </div>
    </section>
  );
}
