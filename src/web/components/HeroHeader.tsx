import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export function HeroHeader() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.1 });

      tl.fromTo(
        ".hero-eyebrow",
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" }
      )
        .fromTo(
          ".hero-title span",
          { y: 60, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, ease: "power3.out", stagger: 0.1 },
          "-=0.3"
        )
        .fromTo(
          ".hero-subtitle",
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" },
          "-=0.4"
        )
        .fromTo(
          ".hero-nav-item",
          { y: -20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5, ease: "power2.out", stagger: 0.08 },
          0
        );
    }, ref);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref}>
      {/* Nav */}
      <nav className="flex items-center justify-between px-6 py-6 max-w-7xl mx-auto">
        <div className="hero-nav-item flex items-center gap-2">
          <div className="w-7 h-7 rounded-md bg-gradient-to-br from-[#FF6B35] to-[#FF3CAC] flex items-center justify-center">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M7 1L13 7L7 13L1 7L7 1Z" fill="white" />
            </svg>
          </div>
          <span className="font-bold text-lg tracking-tight text-white">
            LUXE<span className="text-[#FF6B35]">.</span>
          </span>
        </div>

        <div className="hero-nav-item hidden md:flex items-center gap-8">
          {["Collections", "New In", "Sale", "Brands"].map((item) => (
            <button
              key={item}
              className="text-white/50 text-sm hover:text-white transition-colors duration-200 tracking-wide"
            >
              {item}
            </button>
          ))}
        </div>

        <div className="hero-nav-item flex items-center gap-4">
          <button className="text-white/50 hover:text-white transition-colors">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
          </button>
          <button className="relative text-white/50 hover:text-white transition-colors">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#FF6B35] rounded-full text-[9px] flex items-center justify-center text-white font-bold">
              3
            </span>
          </button>
        </div>
      </nav>

      {/* Hero Text */}
      <div className="relative px-6 pt-10 pb-16 max-w-7xl mx-auto">
        {/* Background glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[#FF6B35]/5 blur-[100px] rounded-full pointer-events-none" />
        <div className="absolute top-20 left-1/4 w-[300px] h-[200px] bg-[#00C2CB]/5 blur-[80px] rounded-full pointer-events-none" />

        <p className="hero-eyebrow text-[#FF6B35] text-xs tracking-[0.4em] uppercase font-semibold mb-5">
          ✦ Spring / Summer 2026
        </p>

        <h1 className="hero-title text-[clamp(2.5rem,6vw,5rem)] font-black leading-[0.95] tracking-tight mb-6 overflow-hidden">
          <span className="inline-block">Hover.</span>{" "}
          <span className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-[#FF6B35] via-[#FF3CAC] to-[#00C2CB]">
            Discover.
          </span>{" "}
          <span className="inline-block">Own.</span>
        </h1>

        <p className="hero-subtitle text-white/40 text-base max-w-md leading-relaxed">
          Experience products like never before — interactive hover animations that let you feel every detail before you buy.
        </p>
      </div>
    </div>
  );
}
