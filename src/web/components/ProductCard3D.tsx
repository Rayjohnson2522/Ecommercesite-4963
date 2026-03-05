import { useRef, useCallback, useState } from "react";
import { gsap } from "gsap";

interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  originalPrice: number;
  badge: string;
  badgeColor: string;
  image: string;
  accentColor: string;
  description: string;
  tags: string[];
  rating: number;
  reviews: number;
}

export function ProductCard3D({ product }: { product: Product }) {
  const cardRef    = useRef<HTMLDivElement>(null);
  const sceneRef   = useRef<HTMLDivElement>(null);
  const imageRef   = useRef<HTMLImageElement>(null);
  const glowRef    = useRef<HTMLDivElement>(null);
  const ctaRef     = useRef<HTMLDivElement>(null);
  const infoRef    = useRef<HTMLDivElement>(null);
  const shimmerRef = useRef<HTMLDivElement>(null);
  const rafRef     = useRef<number | null>(null);
  const [added, setAdded] = useState(false);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width  / 2;
    const cy = rect.height / 2;
    const tx = ((y - cy) / cy) * -10;
    const ty = ((x - cx) / cx) *  10;

    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      gsap.to(sceneRef.current, {
        rotateX: tx, rotateY: ty,
        duration: 0.35, ease: "power2.out",
        transformPerspective: 1000,
      });
      gsap.to(imageRef.current, {
        x: (x - cx) * 0.05,
        y: (y - cy) * 0.05,
        duration: 0.35, ease: "power2.out",
      });
      if (glowRef.current) {
        gsap.to(glowRef.current, {
          x: x - 120, y: y - 120,
          duration: 0.25, ease: "power2.out",
        });
      }
      // shimmer position
      const pct = (x / rect.width) * 100;
      if (shimmerRef.current) shimmerRef.current.style.backgroundPositionX = `${pct}%`;
    });
  }, []);

  const handleEnter = useCallback(() => {
    gsap.to(cardRef.current, {
      y: -14, scale: 1.03,
      boxShadow: `0 40px 80px -15px ${product.accentColor}35, 0 0 0 1px ${product.accentColor}18`,
      duration: 0.45, ease: "power3.out",
    });
    gsap.to(imageRef.current, { scale: 1.08, duration: 0.55, ease: "power2.out" });
    gsap.fromTo(ctaRef.current,
      { y: 24, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.38, ease: "back.out(1.7)" }
    );
    gsap.to(infoRef.current, { y: -6, duration: 0.4, ease: "power2.out" });
    gsap.to(glowRef.current, { opacity: 1, duration: 0.3 });
  }, [product.accentColor]);

  const handleLeave = useCallback(() => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    gsap.to(cardRef.current, {
      y: 0, scale: 1,
      boxShadow: "none",
      duration: 0.55, ease: "power3.out",
    });
    gsap.to(sceneRef.current, {
      rotateX: 0, rotateY: 0,
      duration: 0.55, ease: "power3.out",
    });
    gsap.to(imageRef.current, { scale: 1, x: 0, y: 0, duration: 0.5, ease: "power3.out" });
    gsap.to(ctaRef.current,   { y: 14, opacity: 0, duration: 0.22 });
    gsap.to(infoRef.current,  { y: 0, duration: 0.4, ease: "power2.out" });
    gsap.to(glowRef.current,  { opacity: 0, duration: 0.4 });
  }, []);

  const handleAddToCart = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    setAdded(true);
    gsap.fromTo(cardRef.current,
      { scale: 1 },
      { scale: 0.97, duration: 0.1, ease: "power2.in", yoyo: true, repeat: 1, onComplete: () => {
        setTimeout(() => setAdded(false), 2000);
      }}
    );
  }, []);

  const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);

  return (
    <div
      ref={cardRef}
      className="product-card relative cursor-pointer select-none"
      style={{ transformStyle: "preserve-3d" }}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
    >
      <div
        ref={sceneRef}
        className="rounded-2xl bg-[#0D1321] border border-white/5 overflow-hidden"
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Moving glow */}
        <div
          ref={glowRef}
          className="absolute w-[240px] h-[240px] rounded-full pointer-events-none z-10 opacity-0"
          style={{
            background: `radial-gradient(circle, ${product.accentColor}22 0%, transparent 70%)`,
            filter: "blur(25px)",
          }}
        />

        {/* Image container */}
        <div className="relative h-[280px] overflow-hidden bg-[#090E1A]">
          {/* Shimmer */}
          <div
            ref={shimmerRef}
            className="absolute inset-0 z-10 pointer-events-none"
            style={{
              background: `linear-gradient(105deg, transparent 30%, ${product.accentColor}12 50%, transparent 70%)`,
              backgroundSize: "300% 100%",
              opacity: 0.6,
            }}
          />

          {/* Color tint on hover */}
          <div
            className="absolute inset-0 z-10 pointer-events-none transition-opacity duration-300"
            style={{ background: `linear-gradient(to top, ${product.accentColor}18, transparent 60%)` }}
          />

          <img
            ref={imageRef}
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
            style={{ willChange: "transform" }}
          />

          {/* Badge */}
          <div
            className="absolute top-4 left-4 z-20 px-3 py-1 rounded-full text-xs font-black tracking-wider text-white"
            style={{ background: product.badgeColor, boxShadow: `0 4px 14px ${product.badgeColor}55` }}
          >
            {product.badge}
          </div>

          {/* Discount */}
          {discount > 0 && (
            <div className="absolute top-4 right-4 z-20 px-2.5 py-1 rounded-lg text-[11px] font-bold text-white bg-white/10 backdrop-blur-md border border-white/10">
              -{discount}%
            </div>
          )}

          {/* Quick add */}
          <div
            ref={ctaRef}
            className="absolute bottom-4 inset-x-4 z-20 opacity-0"
          >
            <button
              onClick={handleAddToCart}
              className="w-full py-3 rounded-xl text-white text-sm font-bold tracking-wider flex items-center justify-center gap-2 transition-all duration-200"
              style={{
                background: added
                  ? `linear-gradient(135deg, #22c55e, #16a34a)`
                  : `linear-gradient(135deg, ${product.accentColor}DD, ${product.accentColor})`,
                boxShadow: added
                  ? `0 8px 24px #22c55e50`
                  : `0 8px 24px ${product.accentColor}50`,
              }}
            >
              {added ? (
                <>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                  Added!
                </>
              ) : (
                <>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                    <circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/>
                    <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>
                  </svg>
                  Add to Cart
                </>
              )}
            </button>
          </div>
        </div>

        {/* Details */}
        <div ref={infoRef} className="p-5" style={{ willChange: "transform" }}>
          <p className="text-[10px] font-black tracking-[0.35em] uppercase mb-1.5" style={{ color: product.accentColor }}>
            {product.category}
          </p>
          <h3 className="font-display text-white font-bold text-lg leading-tight mb-1.5 tracking-tight">
            {product.name}
          </h3>
          <p className="text-white/30 text-xs leading-relaxed mb-3 line-clamp-1">
            {product.description}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5 mb-4">
            {product.tags.map(tag => (
              <span key={tag} className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold border"
                style={{ color: product.accentColor, borderColor: `${product.accentColor}30`, background: `${product.accentColor}0F` }}>
                {tag}
              </span>
            ))}
          </div>

          {/* Price + rating */}
          <div className="flex items-end justify-between">
            <div className="flex items-baseline gap-2">
              <span className="font-display font-black text-2xl text-white">${product.price}</span>
              <span className="text-white/25 text-sm line-through">${product.originalPrice}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} width="10" height="10" viewBox="0 0 24 24"
                    fill={i < Math.floor(product.rating) ? product.accentColor : "rgba(255,255,255,0.12)"}>
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                  </svg>
                ))}
              </div>
              <span className="text-white/40 text-[10px]">({(product.reviews/1000).toFixed(1)}k)</span>
            </div>
          </div>

          {/* Footer actions */}
          <div className="mt-4 pt-4 border-t border-white/5 flex items-center justify-between">
            <button className="flex items-center gap-1.5 text-white/25 hover:text-white/60 transition-colors text-xs">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
              </svg>
              Wishlist
            </button>
            <button className="flex items-center gap-1.5 text-white/25 hover:text-white/60 transition-colors text-xs">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>
              </svg>
              Preview
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
