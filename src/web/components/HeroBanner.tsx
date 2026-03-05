import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function HeroBanner() {
  const sectionRef  = useRef<HTMLDivElement>(null);
  const modelRef    = useRef<HTMLDivElement>(null);
  const imgRef      = useRef<HTMLImageElement>(null);
  const overlayRef  = useRef<HTMLDivElement>(null);
  const mousePos    = useRef({ x: 0, y: 0 });
  const rafRef      = useRef<number | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Entry timeline
      const tl = gsap.timeline({ delay: 0.3 });
      tl.fromTo(".hero-tag",
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, ease: "power3.out" }
      )
      .fromTo(".hero-word",
        { y: 90, opacity: 0, rotateX: -40 },
        { y: 0, opacity: 1, rotateX: 0, duration: 0.9, ease: "power3.out", stagger: 0.12 },
        "-=0.4"
      )
      .fromTo(".hero-sub",
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, ease: "power2.out" },
        "-=0.5"
      )
      .fromTo(".hero-btn",
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: "back.out(1.5)", stagger: 0.1 },
        "-=0.4"
      )
      .fromTo(".hero-stat",
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: "power2.out", stagger: 0.1 },
        "-=0.3"
      )
      .fromTo(modelRef.current,
        { scale: 0.8, opacity: 0, y: 40 },
        { scale: 1, opacity: 1, y: 0, duration: 1.2, ease: "power3.out" },
        "-=1.0"
      );

      // Scroll parallax
      if (imgRef.current) {
        gsap.to(imgRef.current, {
          yPercent: 20,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      // Scroll model scale
      gsap.to(modelRef.current, {
        scale: 0.85,
        opacity: 0.4,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "60% top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, sectionRef);

    // Mouse parallax
    const onMove = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY };
      if (!rafRef.current) {
        rafRef.current = requestAnimationFrame(tick);
      }
    };

    const tick = () => {
      rafRef.current = null;
      const { innerWidth: W, innerHeight: H } = window;
      const nx = (mousePos.current.x / W - 0.5) * 2;
      const ny = (mousePos.current.y / H - 0.5) * 2;

      gsap.to(modelRef.current, {
        rotateY: nx * 18,
        rotateX: -ny * 10,
        x: nx * 24,
        y: ny * 12,
        duration: 0.8,
        ease: "power2.out",
        transformPerspective: 1200,
      });
      gsap.to(".hero-glow", {
        x: nx * 40,
        y: ny * 40,
        duration: 1,
        ease: "power2.out",
      });
      gsap.to(".hero-word", {
        x: nx * -8,
        y: ny * -4,
        duration: 1,
        ease: "power2.out",
        stagger: 0.03,
      });
    };

    window.addEventListener("mousemove", onMove);
    return () => {
      ctx.revert();
      window.removeEventListener("mousemove", onMove);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-screen flex flex-col overflow-hidden bg-[#050810]"
    >
      {/* BG image parallax */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          ref={imgRef}
          src="/hero-model.jpg"
          alt=""
          className="absolute inset-0 w-full h-[120%] object-cover object-top opacity-10 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050810] via-[#050810]/85 to-[#050810]/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050810] via-transparent to-transparent" />
      </div>

      {/* Atmospheric glows */}
      <div className="hero-glow absolute top-1/3 right-1/4 w-[500px] h-[500px] rounded-full bg-[#FF6B35]/8 blur-[120px] pointer-events-none glow-pulse" />
      <div className="hero-glow absolute top-1/2 right-1/3 w-[300px] h-[300px] rounded-full bg-[#00C2CB]/6 blur-[100px] pointer-events-none" />

      {/* Animated grid lines */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage:`
            linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)`,
          backgroundSize: "80px 80px",
        }}
      />

      {/* Content */}
      <div className="relative z-10 flex-1 max-w-7xl mx-auto w-full px-6 pt-36 pb-20 flex items-center">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 w-full">

          {/* Left — text */}
          <div className="flex-1 max-w-2xl">
            <div className="hero-tag inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-[#FF6B35]/30 bg-[#FF6B35]/8 mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF6B35] animate-pulse" />
              <span className="text-[#FF6B35] text-xs font-semibold tracking-[0.3em] uppercase">Spring / Summer 2026</span>
            </div>

            <div className="overflow-hidden mb-2" style={{ perspective: "800px" }}>
              <h1 className="font-display text-[clamp(3rem,7vw,6.5rem)] font-black leading-[0.9] tracking-tight">
                <span className="hero-word inline-block text-white">Redefine</span>
              </h1>
            </div>
            <div className="overflow-hidden mb-2" style={{ perspective: "800px" }}>
              <h1 className="font-display text-[clamp(3rem,7vw,6.5rem)] font-black leading-[0.9] tracking-tight">
                <span className="hero-word inline-block shimmer-text">Luxury.</span>
              </h1>
            </div>
            <div className="overflow-hidden mb-8" style={{ perspective: "800px" }}>
              <h1 className="font-display text-[clamp(3rem,7vw,6.5rem)] font-black leading-[0.9] tracking-tight">
                <span className="hero-word inline-block text-white/20">Own It.</span>
              </h1>
            </div>

            <p className="hero-sub text-white/45 text-base md:text-lg leading-relaxed max-w-md mb-10">
              Curated premium products for the discerning few — where design meets obsession and every detail tells a story.
            </p>

            <div className="flex flex-wrap items-center gap-4 mb-16">
              <button
                data-cursor="Shop"
                className="hero-btn group relative px-8 py-4 bg-[#FF6B35] rounded-full text-white font-bold text-sm tracking-wider overflow-hidden shadow-2xl shadow-[#FF6B35]/30"
              >
                <span className="relative z-10">Shop Collection</span>
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />
              </button>
              <button
                data-cursor="Watch"
                className="hero-btn group flex items-center gap-3 px-6 py-4 rounded-full border border-white/15 text-white/70 hover:text-white hover:border-white/30 text-sm tracking-wide transition-all duration-300"
              >
                <span className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-[#FF6B35]/20 transition-colors">
                  <svg width="12" height="14" viewBox="0 0 12 14" fill="white">
                    <path d="M0 0L12 7L0 14V0Z"/>
                  </svg>
                </span>
                Watch Story
              </button>
            </div>

            {/* Stats */}
            <div className="flex items-center gap-8">
              {[
                { value: "50K+", label: "Happy Clients" },
                { value: "200+", label: "Products" },
                { value: "4.9★", label: "Avg Rating" },
              ].map((s, i) => (
                <div key={i} className={`hero-stat ${i > 0 ? "pl-8 border-l border-white/8" : ""}`}>
                  <div className="font-display font-black text-2xl text-white">{s.value}</div>
                  <div className="text-white/35 text-xs tracking-wide mt-0.5">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — 3D product float */}
          <div
            ref={modelRef}
            className="flex-1 max-w-md w-full flex items-center justify-center relative"
            style={{ transformStyle: "preserve-3d" }}
          >
            {/* Glow ring */}
            <div className="absolute w-80 h-80 rounded-full border border-[#FF6B35]/15 animate-spin" style={{ animationDuration: "20s" }} />
            <div className="absolute w-96 h-96 rounded-full border border-[#00C2CB]/8 animate-spin" style={{ animationDuration: "35s", animationDirection: "reverse" }} />

            {/* Shadow under product */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-48 h-8 bg-[#FF6B35]/20 blur-2xl rounded-full" />

            {/* Product */}
            <div className="float-anim relative z-10">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-t from-[#FF6B35]/20 to-transparent rounded-2xl blur-xl" />
                <img
                  src="/sneaker-dark.jpg"
                  alt="Featured Product"
                  className="relative w-80 h-80 object-cover rounded-2xl"
                  style={{
                    filter: "drop-shadow(0 40px 80px rgba(255,107,53,0.3))",
                  }}
                />
              </div>

              {/* Floating badge */}
              <div className="absolute -top-4 -right-4 bg-[#FF6B35] text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg shadow-[#FF6B35]/40 animate-bounce">
                NEW
              </div>

              {/* Price chip */}
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-[#0D1321]/90 backdrop-blur-sm border border-white/10 rounded-2xl px-5 py-3 flex items-center gap-4 whitespace-nowrap">
                <div>
                  <div className="text-[10px] text-white/40 tracking-wider">Starting from</div>
                  <div className="font-display font-black text-white text-lg">$249</div>
                </div>
                <button className="w-9 h-9 rounded-xl bg-[#FF6B35] flex items-center justify-center shadow-lg shadow-[#FF6B35]/40">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                    <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="relative z-10 flex flex-col items-center gap-2 pb-10">
        <span className="text-white/20 text-[10px] tracking-[0.3em] uppercase">Scroll to explore</span>
        <div className="w-px h-12 bg-gradient-to-b from-white/20 to-transparent relative overflow-hidden">
          <div className="w-full bg-[#FF6B35] scroll-dot absolute top-0" style={{ height: "40%" }} />
        </div>
      </div>

      {/* Ticker strip */}
      <div className="relative z-10 border-t border-white/5 bg-[#080C18]/60 backdrop-blur-sm py-3 overflow-hidden">
        <div className="marquee-track">
          {[...Array(8)].fill(["✦ FREE SHIPPING WORLDWIDE", "✦ PREMIUM QUALITY", "✦ 30-DAY RETURNS", "✦ EXCLUSIVE DROPS", "✦ MEMBERS ONLY DEALS"]).flat().map((t, i) => (
            <span key={i} className="px-8 text-white/25 text-xs tracking-widest uppercase">{t}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
