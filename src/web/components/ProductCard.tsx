import { useRef, useCallback } from "react";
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

export function ProductCard({ product }: { product: Product }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const detailsRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const shimmerRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef({ x: 0, y: 0 });
  const rafRef = useRef<number | null>(null);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const card = cardRef.current;
      if (!card) return;

      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const tiltX = ((y - centerY) / centerY) * -8;
      const tiltY = ((x - centerX) / centerX) * 8;

      // Throttle with rAF
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        tiltRef.current = { x: tiltX, y: tiltY };

        gsap.to(card, {
          rotateX: tiltX,
          rotateY: tiltY,
          duration: 0.4,
          ease: "power2.out",
          transformPerspective: 900,
        });

        // Parallax image
        gsap.to(imageRef.current, {
          x: (x - centerX) * 0.04,
          y: (y - centerY) * 0.04,
          duration: 0.4,
          ease: "power2.out",
        });

        // Dynamic glow follows mouse
        if (glowRef.current) {
          gsap.to(glowRef.current, {
            x: x - 100,
            y: y - 100,
            duration: 0.3,
            ease: "power2.out",
          });
        }

        // Shimmer
        if (shimmerRef.current) {
          const pct = (x / rect.width) * 100;
          gsap.to(shimmerRef.current, {
            backgroundPosition: `${pct}% 50%`,
            duration: 0.2,
          });
        }
      });
    },
    []
  );

  const handleMouseEnter = useCallback(() => {
    const card = cardRef.current;
    if (!card) return;

    // Card lift
    gsap.to(card, {
      y: -12,
      scale: 1.03,
      boxShadow: `0 30px 60px -10px ${product.accentColor}30, 0 0 0 1px ${product.accentColor}20`,
      duration: 0.5,
      ease: "power3.out",
    });

    // Image zoom
    gsap.to(imageRef.current, {
      scale: 1.1,
      duration: 0.6,
      ease: "power2.out",
    });

    // Overlay reveal
    gsap.to(overlayRef.current, {
      opacity: 1,
      duration: 0.4,
    });

    // CTA slide up
    gsap.fromTo(
      ctaRef.current,
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.4, ease: "back.out(1.7)" }
    );

    // Details slide up
    gsap.to(detailsRef.current, {
      y: -6,
      duration: 0.4,
      ease: "power2.out",
    });

    // Badge pulse
    gsap.to(badgeRef.current, {
      scale: 1.1,
      duration: 0.3,
      ease: "back.out(2)",
    });

    // Glow appear
    gsap.to(glowRef.current, {
      opacity: 1,
      duration: 0.3,
    });
  }, [product.accentColor]);

  const handleMouseLeave = useCallback(() => {
    const card = cardRef.current;
    if (!card) return;

    if (rafRef.current) cancelAnimationFrame(rafRef.current);

    gsap.to(card, {
      y: 0,
      scale: 1,
      rotateX: 0,
      rotateY: 0,
      boxShadow: "0 0px 0px 0px transparent",
      duration: 0.6,
      ease: "power3.out",
    });

    gsap.to(imageRef.current, {
      scale: 1,
      x: 0,
      y: 0,
      duration: 0.5,
      ease: "power3.out",
    });

    gsap.to(overlayRef.current, {
      opacity: 0,
      duration: 0.3,
    });

    gsap.to(ctaRef.current, {
      y: 12,
      opacity: 0,
      duration: 0.25,
    });

    gsap.to(detailsRef.current, {
      y: 0,
      duration: 0.4,
      ease: "power2.out",
    });

    gsap.to(badgeRef.current, {
      scale: 1,
      duration: 0.3,
    });

    gsap.to(glowRef.current, {
      opacity: 0,
      duration: 0.4,
    });
  }, []);

  const handleClick = useCallback(() => {
    const card = cardRef.current;
    if (!card) return;

    gsap.to(card, {
      scale: 0.97,
      duration: 0.1,
      ease: "power2.in",
      yoyo: true,
      repeat: 1,
    });
  }, []);

  const discount = Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100
  );

  return (
    <div
      ref={cardRef}
      className="relative group cursor-pointer select-none"
      style={{ transformStyle: "preserve-3d", willChange: "transform" }}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
    >
      {/* Card Body */}
      <div className="relative rounded-2xl bg-[#111827] border border-white/5 overflow-hidden">
        {/* Dynamic glow spot */}
        <div
          ref={glowRef}
          className="absolute w-[200px] h-[200px] rounded-full pointer-events-none z-10 opacity-0"
          style={{
            background: `radial-gradient(circle, ${product.accentColor}25 0%, transparent 70%)`,
            filter: "blur(20px)",
          }}
        />

        {/* Image Area */}
        <div className="relative h-[260px] overflow-hidden bg-[#0D1321]">
          {/* Shimmer overlay */}
          <div
            ref={shimmerRef}
            className="absolute inset-0 z-10 pointer-events-none opacity-30"
            style={{
              background: `linear-gradient(105deg, transparent 40%, ${product.accentColor}18 50%, transparent 60%)`,
              backgroundSize: "200% 100%",
            }}
          />

          {/* Hover overlay tint */}
          <div
            ref={overlayRef}
            className="absolute inset-0 z-10 opacity-0 pointer-events-none"
            style={{
              background: `linear-gradient(to top, ${product.accentColor}18 0%, transparent 60%)`,
            }}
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
            ref={badgeRef}
            className="absolute top-4 left-4 z-20 px-3 py-1 rounded-full text-xs font-bold tracking-wider text-white"
            style={{ background: product.badgeColor }}
          >
            {product.badge}
          </div>

          {/* Discount pill */}
          {discount > 0 && (
            <div className="absolute top-4 right-4 z-20 px-2 py-1 rounded-md text-[10px] font-bold text-white bg-white/10 backdrop-blur-sm border border-white/10">
              -{discount}%
            </div>
          )}

          {/* Add to cart CTA - slides up on hover */}
          <div
            ref={ctaRef}
            className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 opacity-0"
            style={{ width: "calc(100% - 32px)" }}
          >
            <button
              className="w-full py-3 rounded-xl text-white text-sm font-bold tracking-wider flex items-center justify-center gap-2"
              style={{
                background: `linear-gradient(135deg, ${product.accentColor}DD, ${product.accentColor})`,
                boxShadow: `0 8px 24px ${product.accentColor}50`,
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <circle cx="8" cy="21" r="1" />
                <circle cx="19" cy="21" r="1" />
                <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
              </svg>
              Add to Cart
            </button>
          </div>
        </div>

        {/* Details */}
        <div
          ref={detailsRef}
          className="p-5"
          style={{ willChange: "transform" }}
        >
          {/* Category */}
          <p
            className="text-[10px] font-bold tracking-[0.3em] uppercase mb-2"
            style={{ color: product.accentColor }}
          >
            {product.category}
          </p>

          {/* Name */}
          <h3 className="text-white font-bold text-base leading-tight mb-1 tracking-tight">
            {product.name}
          </h3>

          {/* Description */}
          <p className="text-white/35 text-xs leading-relaxed mb-3 line-clamp-2">
            {product.description}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-1 mb-4">
            {product.tags.map((tag) => (
              <span
                key={tag}
                className="px-2 py-0.5 rounded-full text-[10px] font-medium border"
                style={{
                  color: product.accentColor,
                  borderColor: `${product.accentColor}30`,
                  background: `${product.accentColor}0F`,
                }}
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Price Row */}
          <div className="flex items-center justify-between">
            <div className="flex items-baseline gap-2">
              <span className="text-white font-black text-xl">
                ${product.price}
              </span>
              <span className="text-white/25 text-sm line-through">
                ${product.originalPrice}
              </span>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-1">
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill={product.accentColor}
              >
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
              </svg>
              <span className="text-white/50 text-xs font-semibold">
                {product.rating}
              </span>
              <span className="text-white/20 text-xs">
                ({(product.reviews / 1000).toFixed(1)}k)
              </span>
            </div>
          </div>

          {/* Wishlist row */}
          <div
            className="mt-4 pt-4 border-t flex items-center justify-between"
            style={{ borderColor: "rgba(255,255,255,0.05)" }}
          >
            <button className="flex items-center gap-1.5 text-white/30 hover:text-white/70 transition-colors text-xs">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
              Wishlist
            </button>
            <button className="flex items-center gap-1.5 text-white/30 hover:text-white/70 transition-colors text-xs">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="18" cy="5" r="3" />
                <circle cx="6" cy="12" r="3" />
                <circle cx="18" cy="19" r="3" />
                <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
                <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
              </svg>
              Share
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
