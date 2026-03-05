import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const footerLinks = {
  Shop: ["New Arrivals", "Bestsellers", "Sale", "Collections", "Brands"],
  Company: ["About Us", "Careers", "Press", "Blog", "Contact"],
  Support: ["Help Center", "Shipping Info", "Returns", "Track Order", "Size Guide"],
  Legal: ["Privacy Policy", "Terms of Service", "Cookie Policy", "Accessibility"],
};

export function Footer() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".footer-col",
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, ease: "power2.out", stagger: 0.1,
          scrollTrigger: { trigger: ".footer-col", start: "top 90%" } }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <footer ref={sectionRef} className="relative bg-[#030609] border-t border-white/5 pt-20 pb-10 px-6 overflow-hidden">
      {/* BG gradient */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[#FF6B35]/4 blur-[100px] pointer-events-none" />

      {/* Newsletter CTA */}
      <div className="max-w-7xl mx-auto mb-16">
        <div className="relative rounded-3xl border border-white/8 bg-[#0D1321] p-10 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-[#FF6B35]/5 to-[#00C2CB]/5" />
          <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div>
              <h3 className="font-display font-black text-2xl text-white mb-2">Join the Inner Circle</h3>
              <p className="text-white/35 text-sm">Early access to drops, exclusive deals, and curator picks — straight to your inbox.</p>
            </div>
            <div className="flex gap-2 w-full md:w-auto">
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 md:w-64 bg-white/5 border border-white/10 rounded-full px-5 py-3 text-white text-sm placeholder:text-white/25 outline-none focus:border-[#FF6B35]/50 transition-colors"
              />
              <button className="px-6 py-3 bg-[#FF6B35] rounded-full text-white text-sm font-bold whitespace-nowrap hover:bg-[#FF6B35]/90 transition-colors shadow-lg shadow-[#FF6B35]/30">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Links grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-5 gap-10 mb-14">
        {/* Brand col */}
        <div className="footer-col col-span-2 md:col-span-1">
          <div className="flex items-center gap-2 mb-5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#FF6B35] to-[#FF3CAC] flex items-center justify-center">
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                <path d="M8 1L15 8L8 15L1 8L8 1Z" fill="white"/>
              </svg>
            </div>
            <span className="font-display font-bold text-xl text-white">LUXE<span className="text-[#FF6B35]">.</span></span>
          </div>
          <p className="text-white/30 text-xs leading-relaxed mb-5">
            Premium products curated for the discerning. Quality without compromise.
          </p>
          <div className="flex gap-3">
            {["instagram", "twitter", "youtube", "tiktok"].map(social => (
              <button key={social} className="w-8 h-8 rounded-full bg-white/5 border border-white/8 flex items-center justify-center text-white/30 hover:text-white hover:border-white/20 transition-all duration-200">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  {social === "instagram" && <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>}
                  {social === "twitter" && <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/>}
                  {social === "youtube" && <><path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02"/></>}
                  {social === "tiktok" && <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/>}
                </svg>
              </button>
            ))}
          </div>
        </div>

        {/* Link columns */}
        {Object.entries(footerLinks).map(([title, links]) => (
          <div key={title} className="footer-col">
            <h4 className="font-display font-bold text-white text-sm mb-4">{title}</h4>
            <ul className="space-y-2.5">
              {links.map(link => (
                <li key={link}>
                  <a href="#" className="text-white/30 text-xs hover:text-white/70 transition-colors duration-200 tracking-wide">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Bottom bar */}
      <div className="max-w-7xl mx-auto pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-white/20 text-xs">© 2026 LUXE Inc. All rights reserved.</p>
        <div className="flex items-center gap-6">
          {["Visa", "Mastercard", "PayPal", "Apple Pay"].map(pay => (
            <span key={pay} className="text-white/20 text-[10px] font-bold tracking-wider border border-white/8 rounded px-2 py-0.5">
              {pay}
            </span>
          ))}
        </div>
        <p className="text-white/15 text-xs">Designed with ✦ by LUXE</p>
      </div>
    </footer>
  );
}
