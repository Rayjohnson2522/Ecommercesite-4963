import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

const links = ["Home", "Collection", "About", "Why Us", "Contact"];

export function Navbar() {
  const navRef = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartCount] = useState(3);

  useEffect(() => {
    // Entry animation
    gsap.fromTo(".nav-item",
      { y: -30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, ease: "power3.out", stagger: 0.08, delay: 0.2 }
    );

    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-[500] transition-all duration-500 ${
        scrolled ? "bg-[#050810]/90 backdrop-blur-xl border-b border-white/5 py-3" : "py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <div className="nav-item flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#FF6B35] to-[#FF3CAC] flex items-center justify-center shadow-lg shadow-[#FF6B35]/30">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M8 1L15 8L8 15L1 8L8 1Z" fill="white"/>
            </svg>
          </div>
          <span className="font-bold text-xl tracking-tight text-white font-display">
            LUXE<span className="text-[#FF6B35]">.</span>
          </span>
        </div>

        {/* Desktop links */}
        <div className="nav-item hidden md:flex items-center gap-8">
          {links.map(link => (
            <a
              key={link}
              href={`#${link.toLowerCase().replace(" ", "-")}`}
              className="text-white/45 text-sm hover:text-white transition-colors duration-200 tracking-wide relative group"
            >
              {link}
              <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-[#FF6B35] group-hover:w-full transition-all duration-300" />
            </a>
          ))}
        </div>

        {/* Actions */}
        <div className="nav-item flex items-center gap-4">
          <button className="text-white/45 hover:text-white transition-colors" aria-label="Search">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
            </svg>
          </button>
          <button className="relative text-white/45 hover:text-white transition-colors" aria-label="Cart">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
              <line x1="3" y1="6" x2="21" y2="6"/>
              <path d="M16 10a4 4 0 0 1-8 0"/>
            </svg>
            <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-[#FF6B35] rounded-full text-[9px] flex items-center justify-center text-white font-bold shadow-md shadow-[#FF6B35]/50">
              {cartCount}
            </span>
          </button>
          <button
            className="md:hidden text-white/45 hover:text-white transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {menuOpen
                ? <><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></>
                : <><line x1="3" y1="6"  x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></>
              }
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-[#080C18]/95 backdrop-blur-xl border-t border-white/5 px-6 py-6">
          {links.map(link => (
            <a
              key={link}
              href={`#${link.toLowerCase().replace(" ", "-")}`}
              className="block py-3 text-white/60 hover:text-white border-b border-white/5 text-sm tracking-wide transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              {link}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
