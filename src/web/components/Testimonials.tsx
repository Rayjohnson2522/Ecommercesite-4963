import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const reviews = [
  { name: "Alex M.", location: "New York, USA", rating: 5, text: "The Chrono Elite is absolutely stunning. Packaging was luxurious, delivery was fast. LUXE has earned a lifelong customer.", product: "Chrono Elite", color: "#FFD700" },
  { name: "Zara K.", location: "London, UK", rating: 5, text: "Never thought I'd spend $379 on headphones, but SoundSphere Pro is worth every penny. The noise cancellation is godlike.", product: "SoundSphere Pro", color: "#FF3CAC" },
  { name: "James L.", location: "Tokyo, JP", rating: 5, text: "My third pair of Air Phantom X1. I keep coming back. Comfort, style, and that colorway — unmatched.", product: "Air Phantom X1", color: "#FF6B35" },
  { name: "Camille D.", location: "Paris, FR", rating: 5, text: "Noir Essence is haunting in the best way. I've gotten more compliments in 2 weeks than in the past year. Pure luxury.", product: "Noir Essence", color: "#00C2CB" },
  { name: "Raj P.", location: "Mumbai, IN", rating: 5, text: "LUXE's customer service is as premium as their products. Had a sizing issue and it was resolved same day. Flawless.", product: "Air Phantom X1", color: "#FF6B35" },
  { name: "Maria S.", location: "Milan, IT", rating: 5, text: "I've shopped luxury online for 10 years. LUXE's curation is second to none. Each product feels individually chosen for me.", product: "Noir Essence", color: "#00C2CB" },
];

function StarRating({ n, color }: { n: number; color: string }) {
  return (
    <div className="flex gap-0.5">
      {[...Array(5)].map((_, i) => (
        <svg key={i} width="12" height="12" viewBox="0 0 24 24" fill={i < n ? color : "rgba(255,255,255,0.1)"}>
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
        </svg>
      ))}
    </div>
  );
}

export function Testimonials() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".test-heading",
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: "power3.out",
          scrollTrigger: { trigger: ".test-heading", start: "top 82%" } }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const doubled = [...reviews, ...reviews];

  return (
    <section ref={sectionRef} className="relative py-28 bg-[#050810] overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 mb-14">
        <div className="test-heading text-center">
          <div className="flex items-center justify-center gap-3 mb-5">
            <div className="w-8 h-px bg-[#FF6B35]" />
            <span className="text-[#FF6B35] text-xs font-bold tracking-[0.35em] uppercase">Client Love</span>
            <div className="w-8 h-px bg-[#FF6B35]" />
          </div>
          <h2 className="font-display text-[clamp(2rem,4.5vw,3.5rem)] font-black text-white leading-tight mb-4">
            What the Elite Say.
          </h2>
          <p className="text-white/30 text-sm">50,000+ happy customers can't be wrong.</p>
        </div>
      </div>

      {/* Row 1 — left to right */}
      <div className="overflow-hidden mb-4">
        <div className="marquee-track" style={{ animationDuration: "40s" }}>
          {doubled.map((r, i) => (
            <div key={`r1-${i}`} className="w-72 flex-shrink-0 mx-3 bg-[#0D1321] border border-white/5 rounded-2xl p-5">
              <StarRating n={r.rating} color={r.color} />
              <p className="text-white/55 text-xs leading-relaxed mt-3 mb-4 line-clamp-3">"{r.text}"</p>
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-bold text-white text-sm">{r.name}</div>
                  <div className="text-white/25 text-[10px]">{r.location}</div>
                </div>
                <span className="text-[10px] px-2 py-0.5 rounded-full border font-semibold" style={{ color: r.color, borderColor: `${r.color}30`, background: `${r.color}10` }}>
                  {r.product}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Row 2 — right to left */}
      <div className="overflow-hidden">
        <div className="marquee-track" style={{ animationDuration: "50s", animationDirection: "reverse" }}>
          {[...doubled].reverse().map((r, i) => (
            <div key={`r2-${i}`} className="w-72 flex-shrink-0 mx-3 bg-[#0D1321] border border-white/5 rounded-2xl p-5">
              <StarRating n={r.rating} color={r.color} />
              <p className="text-white/55 text-xs leading-relaxed mt-3 mb-4 line-clamp-3">"{r.text}"</p>
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-bold text-white text-sm">{r.name}</div>
                  <div className="text-white/25 text-[10px]">{r.location}</div>
                </div>
                <span className="text-[10px] px-2 py-0.5 rounded-full border font-semibold" style={{ color: r.color, borderColor: `${r.color}30`, background: `${r.color}10` }}>
                  {r.product}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
