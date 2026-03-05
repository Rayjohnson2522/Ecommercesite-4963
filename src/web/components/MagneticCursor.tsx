import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export function MagneticCursor() {
  const dotRef  = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const stateRef = useRef<"default"|"hover"|"drag">("default");

  useEffect(() => {
    const dot   = dotRef.current!;
    const ring  = ringRef.current!;
    const label = labelRef.current!;

    const onMove = (e: MouseEvent) => {
      gsap.to(dot,  { x: e.clientX, y: e.clientY, duration: 0.08, ease: "none" });
      gsap.to(ring, { x: e.clientX, y: e.clientY, duration: 0.28, ease: "power2.out" });
      gsap.to(label,{ x: e.clientX + 18, y: e.clientY + 18, duration: 0.28, ease: "power2.out" });
    };

    const onEnter = (e: Event) => {
      const el = e.currentTarget as HTMLElement;
      const txt = el.dataset.cursor || "";
      stateRef.current = "hover";
      gsap.to(ring, { scale: 2.2, opacity: 0.7, borderColor:"#FF6B35", duration: 0.3 });
      gsap.to(dot,  { scale: 0.4, duration: 0.3 });
      if (txt) { label.textContent = txt; gsap.to(label, { opacity: 1, scale: 1, duration: 0.2 }); }
    };

    const onLeave = () => {
      stateRef.current = "default";
      gsap.to(ring, { scale: 1, opacity: 0.35, borderColor:"rgba(255,255,255,0.4)", duration: 0.3 });
      gsap.to(dot,  { scale: 1, duration: 0.3 });
      gsap.to(label,{ opacity: 0, scale: 0.8, duration: 0.15 });
    };

    const onDown = () => gsap.to([dot, ring], { scale: stateRef.current==="hover"?1.5:0.6, duration: 0.15 });
    const onUp   = () => {
      const s = stateRef.current === "hover";
      gsap.to(ring, { scale: s?2.2:1, duration: 0.2 });
      gsap.to(dot,  { scale: s?0.4:1, duration: 0.2 });
    };

    const attach = () => {
      document.querySelectorAll("[data-cursor], button, a, .product-card").forEach(el => {
        el.addEventListener("mouseenter", onEnter);
        el.addEventListener("mouseleave", onLeave);
      });
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup",   onUp);
    const t = setTimeout(attach, 800);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup",   onUp);
      clearTimeout(t);
    };
  }, []);

  return (
    <>
      <div ref={dotRef}  className="fixed top-0 left-0 w-2 h-2 bg-white rounded-full pointer-events-none z-[9998] -translate-x-1/2 -translate-y-1/2 mix-blend-difference" />
      <div ref={ringRef} className="fixed top-0 left-0 w-9 h-9 border border-white/40 rounded-full pointer-events-none z-[9998] -translate-x-1/2 -translate-y-1/2 mix-blend-difference" />
      <div ref={labelRef} className="fixed top-0 left-0 pointer-events-none z-[9999] opacity-0 scale-[0.8] origin-top-left">
        <span className="bg-[#FF6B35] text-white text-[10px] font-bold px-2 py-1 rounded-full tracking-wider uppercase whitespace-nowrap" />
      </div>
    </>
  );
}
