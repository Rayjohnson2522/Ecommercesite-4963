import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const spotlightProducts = [
  {
    id: 1, name: "Air Phantom X1", category: "Footwear",
    price: 249, image: "/sneaker-dark.jpg", accentColor: "#FF6B35",
    features: ["Carbon fiber sole", "Adaptive arch support", "Water-resistant upper"],
  },
  {
    id: 2, name: "Chrono Elite", category: "Timepiece",
    price: 895, image: "/watch-dark.jpg", accentColor: "#FFD700",
    features: ["Swiss movement", "Sapphire crystal", "100m water resistant"],
  },
  {
    id: 3, name: "SoundSphere Pro", category: "Audio",
    price: 379, image: "/headphones-dark.jpg", accentColor: "#FF3CAC",
    features: ["40hr battery life", "Active noise cancel", "Hi-Res Audio certified"],
  },
];

export function Product3DSpotlight() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const modelRef   = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);
  const lastX      = useRef(0);
  const rotY       = useRef(0);
  const autoRotRef = useRef<gsap.core.Tween | null>(null);
  const [active, setActive] = useState(0);

  const product = spotlightProducts[active];

  // Auto-rotate
  const startAutoRotate = () => {
    autoRotRef.current?.kill();
    autoRotRef.current = gsap.to(rotY, {
      duration: 0,
      onUpdate: () => {
        rotY.current += 0.3;
        if (modelRef.current) {
          gsap.set(modelRef.current, { rotateY: rotY.current });
        }
      },
      repeat: -1,
    });
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".spotlight-text",
        { x: -60, opacity: 0 },
        {
          x: 0, opacity: 1, duration: 0.9, ease: "power3.out", stagger: 0.1,
          scrollTrigger: { trigger: sectionRef.current, start: "top 70%" },
        }
      );
      gsap.fromTo(modelRef.current,
        { scale: 0.7, opacity: 0 },
        {
          scale: 1, opacity: 1, duration: 1, ease: "back.out(1.2)",
          scrollTrigger: { trigger: sectionRef.current, start: "top 70%" },
        }
      );
    }, sectionRef);

    startAutoRotate();

    // Drag to rotate
    const el = modelRef.current;
    if (!el) return;

    const onDown = (e: MouseEvent | TouchEvent) => {
      isDragging.current = true;
      autoRotRef.current?.kill();
      lastX.current = "touches" in e ? e.touches[0].clientX : e.clientX;
    };
    const onMove = (e: MouseEvent | TouchEvent) => {
      if (!isDragging.current) return;
      const cx = "touches" in e ? e.touches[0].clientX : e.clientX;
      const dx = cx - lastX.current;
      lastX.current = cx;
      rotY.current += dx * 0.8;
      gsap.set(el, { rotateY: rotY.current, transformPerspective: 1000 });
    };
    const onUp = () => {
      isDragging.current = false;
      startAutoRotate();
    };

    el.addEventListener("mousedown",  onDown);
    el.addEventListener("touchstart", onDown, { passive: true });
    window.addEventListener("mousemove",  onMove);
    window.addEventListener("touchmove",  onMove, { passive: true });
    window.addEventListener("mouseup",    onUp);
    window.addEventListener("touchend",   onUp);

    return () => {
      ctx.revert();
      autoRotRef.current?.kill();
      el.removeEventListener("mousedown", onDown);
      el.removeEventListener("touchstart", onDown);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("touchmove", onMove);
      window.removeEventListener("mouseup",   onUp);
      window.removeEventListener("touchend",  onUp);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Swap product animation
  const switchProduct = (idx: number) => {
    if (idx === active) return;
    gsap.to(modelRef.current, {
      scale: 0.85, opacity: 0, rotateY: rotY.current + 90, duration: 0.35, ease: "power2.in",
      onComplete: () => {
        setActive(idx);
        rotY.current = 0;
        gsap.fromTo(modelRef.current,
          { scale: 0.85, opacity: 0, rotateY: -90 },
          { scale: 1, opacity: 1, rotateY: 0, duration: 0.5, ease: "back.out(1.4)" }
        );
      }
    });
  };

  return (
    <section id="spotlight" className="relative py-32 px-6 bg-[#080C18] overflow-hidden" ref={sectionRef}>
      {/* BG decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 -translate-y-1/2 left-0 w-[600px] h-[600px] rounded-full"
          style={{ background: `radial-gradient(circle, ${product.accentColor}06 0%, transparent 70%)`, transition: "background 0.5s" }} />
        <div className="absolute -right-20 top-1/2 -translate-y-1/2 text-[18rem] font-black font-display text-white/[0.02] pointer-events-none leading-none">
          3D
        </div>
      </div>

      <div className="max-w-7xl mx-auto">
        {/* Label */}
        <div className="flex items-center gap-3 mb-16 spotlight-text">
          <div className="w-8 h-px bg-[#00C2CB]" />
          <span className="text-[#00C2CB] text-xs font-bold tracking-[0.35em] uppercase">Interactive 3D Showcase</span>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left info */}
          <div>
            <h2 className="spotlight-text font-display text-[clamp(2rem,4.5vw,3.8rem)] font-black text-white leading-tight mb-6">
              Drag. Rotate.<br />
              <span style={{ color: product.accentColor, transition: "color 0.4s" }}>Feel It.</span>
            </h2>
            <p className="spotlight-text text-white/35 text-base leading-relaxed mb-8 max-w-sm">
              Interact with our products in full 3D before you buy. Drag the model, spin it around, see every angle.
            </p>

            {/* Product selector */}
            <div className="flex gap-3 mb-10 spotlight-text">
              {spotlightProducts.map((p, i) => (
                <button
                  key={p.id}
                  onClick={() => switchProduct(i)}
                  className="px-5 py-2.5 rounded-xl text-sm font-semibold border transition-all duration-300"
                  style={active === i
                    ? { background: p.accentColor, borderColor: p.accentColor, color: "#fff", boxShadow: `0 6px 20px ${p.accentColor}45` }
                    : { background: "transparent", borderColor: "rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.4)" }
                  }
                >
                  {p.category}
                </button>
              ))}
            </div>

            {/* Product details */}
            <div className="spotlight-text space-y-4 mb-10">
              <div className="text-white/20 text-xs tracking-widest uppercase">{product.category}</div>
              <div className="font-display font-black text-3xl text-white">{product.name}</div>
              <div className="font-display font-black text-4xl" style={{ color: product.accentColor }}>
                ${product.price}
              </div>
            </div>

            {/* Features */}
            <ul className="spotlight-text space-y-3 mb-10">
              {product.features.map((f, i) => (
                <li key={i} className="flex items-center gap-3 text-white/50 text-sm">
                  <span className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ background: `${product.accentColor}20`, border: `1px solid ${product.accentColor}40` }}>
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke={product.accentColor} strokeWidth="3">
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                  </span>
                  {f}
                </li>
              ))}
            </ul>

            <button
              className="spotlight-text px-8 py-4 rounded-full font-bold text-sm text-white tracking-wider transition-all duration-300"
              style={{
                background: `linear-gradient(135deg, ${product.accentColor}, ${product.accentColor}AA)`,
                boxShadow: `0 10px 30px ${product.accentColor}35`,
              }}
            >
              Add to Cart — ${product.price}
            </button>
          </div>

          {/* Right — 3D Model */}
          <div className="flex flex-col items-center gap-6">
            <div
              className="relative w-full max-w-md h-[420px] flex items-center justify-center"
              style={{ perspective: "1000px" }}
            >
              {/* Ring decorations */}
              <div
                className="absolute w-72 h-72 rounded-full border opacity-20 animate-spin"
                style={{ borderColor: product.accentColor, animationDuration: "12s" }}
              />
              <div
                className="absolute w-96 h-96 rounded-full border opacity-10 animate-spin"
                style={{ borderColor: product.accentColor, animationDuration: "25s", animationDirection: "reverse" }}
              />
              {/* Reflection shadow */}
              <div
                className="absolute bottom-4 left-1/2 -translate-x-1/2 w-48 h-6 rounded-full blur-2xl opacity-40"
                style={{ background: product.accentColor }}
              />

              {/* Draggable 3D model */}
              <div
                ref={modelRef}
                className="relative z-10 cursor-grab active:cursor-grabbing"
                style={{ transformStyle: "preserve-3d" }}
                data-cursor="Drag"
              >
                {/* Front face */}
                <div style={{ transform: "translateZ(30px)" }}>
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-72 h-72 object-cover rounded-3xl select-none"
                    style={{
                      filter: `drop-shadow(0 30px 60px ${product.accentColor}50)`,
                      transition: "filter 0.4s",
                    }}
                    draggable={false}
                  />
                </div>
                {/* Side face (depth illusion) */}
                <div
                  className="absolute inset-0 rounded-3xl"
                  style={{
                    transform: "translateZ(-30px)",
                    background: `linear-gradient(135deg, ${product.accentColor}15, transparent)`,
                    border: `1px solid ${product.accentColor}20`,
                  }}
                />
              </div>
            </div>

            {/* Drag hint */}
            <div className="flex items-center gap-2 text-white/25 text-xs">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M18 11V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v0M14 10V4a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v0m-4 8V6a2 2 0 0 1 2-2v0a2 2 0 0 1 2 2v4"/>
                <path d="M18 11a2 2 0 1 1 4 0v3a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/>
              </svg>
              Drag to rotate the model
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
