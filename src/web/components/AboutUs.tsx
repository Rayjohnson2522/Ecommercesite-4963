import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const milestones = [
  { year: "2018", title: "Founded", desc: "Started from a single garage with a vision to redefine luxury." },
  { year: "2020", title: "10K Members", desc: "Reached 10,000 loyal members across 40+ countries." },
  { year: "2022", title: "Global Expansion", desc: "Opened flagship experience centers in NY, London & Tokyo." },
  { year: "2026", title: "The Future", desc: "Pioneering AR try-on and AI-powered personal styling." },
];

const team = [
  { name: "Aria Chen", role: "Creative Director", img: "/about-editorial.jpg" },
  { name: "Marcus Webb", role: "Head of Curation", img: "/hero-model.jpg" },
  { name: "Sofia Nkosi", role: "Brand Strategist", img: "/about-editorial.jpg" },
];

export function AboutUs() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const imgRef     = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Image parallax
      gsap.to(imgRef.current, {
        yPercent: -15,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      // Stagger text reveals
      gsap.fromTo(".about-left > *",
        { x: -50, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.8, ease: "power3.out", stagger: 0.12,
          scrollTrigger: { trigger: ".about-left", start: "top 75%" } }
      );

      // Timeline items
      gsap.fromTo(".timeline-item",
        { x: 40, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.65, ease: "power3.out", stagger: 0.15,
          scrollTrigger: { trigger: ".timeline-list", start: "top 78%" } }
      );

      // Timeline line draw
      gsap.fromTo(".timeline-line",
        { scaleY: 0 },
        { scaleY: 1, duration: 1.5, ease: "power2.out", transformOrigin: "top",
          scrollTrigger: { trigger: ".timeline-list", start: "top 78%" } }
      );

      // Team cards
      gsap.fromTo(".team-card",
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, ease: "power3.out", stagger: 0.1,
          scrollTrigger: { trigger: ".team-row", start: "top 80%" } }
      );

      // Image reveal clip
      gsap.fromTo(".about-img-wrap",
        { clipPath: "inset(100% 0 0 0)" },
        { clipPath: "inset(0% 0 0 0)", duration: 1.2, ease: "power3.out",
          scrollTrigger: { trigger: ".about-img-wrap", start: "top 80%" } }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="relative py-32 px-6 bg-[#080C18] overflow-hidden">
      {/* Top border glow */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/8 to-transparent" />
      <div className="absolute top-1/4 right-0 w-[600px] h-[600px] rounded-full bg-[#FF6B35]/4 blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Top editorial layout */}
        <div className="grid lg:grid-cols-2 gap-16 items-start mb-24">
          {/* Left text */}
          <div className="about-left">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-px bg-[#FF6B35]" />
              <span className="text-[#FF6B35] text-xs font-bold tracking-[0.35em] uppercase">Our Story</span>
            </div>

            <h2 className="font-display text-[clamp(2.2rem,5vw,4rem)] font-black text-white leading-tight mb-6">
              Born From<br />
              <span className="font-serif italic text-[#FF6B35]">Obsession.</span>
            </h2>

            <p className="text-white/50 text-base leading-relaxed mb-5">
              LUXE was built by obsessives, for obsessives. We scour the world for products that don't just function beautifully — they make a statement about who you are and what you stand for.
            </p>
            <p className="text-white/35 text-sm leading-relaxed mb-8">
              Every single item in our catalog passes through the hands of our curation team, who evaluate design, quality, craftsmanship, and that undefinable "it factor" before it earns a place in our store.
            </p>

            <div className="grid grid-cols-2 gap-4 mb-8">
              {[
                { label: "Countries Served", val: "150+" },
                { label: "Brand Partners", val: "80+" },
                { label: "Products Curated", val: "2,000+" },
                { label: "Years of Excellence", val: "8+" },
              ].map((item, i) => (
                <div key={i} className="bg-[#0D1321] border border-white/5 rounded-xl p-4">
                  <div className="font-display font-black text-2xl text-white mb-0.5">{item.val}</div>
                  <div className="text-white/30 text-xs">{item.label}</div>
                </div>
              ))}
            </div>

            <button className="group flex items-center gap-3 text-white/60 hover:text-white text-sm transition-colors duration-200">
              <span className="w-10 h-10 rounded-full border border-white/15 group-hover:border-[#FF6B35]/50 flex items-center justify-center transition-colors">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="5" y1="12" x2="19" y2="12"/>
                  <polyline points="12 5 19 12 12 19"/>
                </svg>
              </span>
              Read Our Full Story
            </button>
          </div>

          {/* Right image */}
          <div className="about-img-wrap relative h-[500px] rounded-3xl overflow-hidden">
            <img
              ref={imgRef}
              src="/about-editorial.jpg"
              alt="About LUXE"
              className="w-full h-[120%] object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#080C18]/80 to-transparent" />
            {/* Overlay card */}
            <div className="absolute bottom-6 left-6 right-6 bg-[#0D1321]/80 backdrop-blur-md border border-white/10 rounded-2xl p-5">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-[#FF6B35] flex items-center justify-center">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                  </svg>
                </div>
                <div>
                  <div className="font-display font-bold text-white text-sm">"Excellence is our minimum standard."</div>
                  <div className="text-white/40 text-xs mt-0.5">— LUXE Founding Manifesto</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Timeline */}
        <div className="mb-24">
          <h3 className="font-display font-black text-2xl text-white mb-12 text-center">
            Our Journey
          </h3>
          <div className="relative timeline-list">
            {/* Vertical line */}
            <div className="timeline-line absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[#FF6B35]/50 via-[#00C2CB]/50 to-transparent origin-top" />

            <div className="space-y-12">
              {milestones.map((m, i) => (
                <div
                  key={i}
                  className={`timeline-item relative flex items-start gap-8 ${i % 2 === 0 ? "flex-row" : "flex-row-reverse"}`}
                >
                  <div className={`flex-1 ${i % 2 === 0 ? "text-right" : "text-left"}`}>
                    <div className="inline-block bg-[#0D1321] border border-white/8 rounded-2xl px-6 py-4">
                      <div className="font-display font-black text-3xl text-white mb-1">{m.year}</div>
                      <div className="text-[#FF6B35] font-bold text-sm mb-1">{m.title}</div>
                      <div className="text-white/35 text-xs max-w-xs">{m.desc}</div>
                    </div>
                  </div>
                  {/* Center dot */}
                  <div className="absolute left-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-[#FF6B35] border-4 border-[#080C18] z-10 top-5 shadow-lg shadow-[#FF6B35]/40" />
                  <div className="flex-1" />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Team */}
        <div>
          <h3 className="font-display font-black text-2xl text-white mb-10 text-center">
            The Curators
          </h3>
          <div className="team-row grid grid-cols-1 sm:grid-cols-3 gap-6">
            {team.map((member, i) => (
              <div key={i} className="team-card group relative rounded-2xl overflow-hidden border border-white/5">
                <div className="h-[320px] overflow-hidden">
                  <img
                    src={member.img}
                    alt={member.name}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="absolute bottom-0 inset-x-0 p-5 bg-gradient-to-t from-[#050810] via-[#050810]/80 to-transparent">
                  <div className="font-display font-bold text-white">{member.name}</div>
                  <div className="text-[#FF6B35] text-xs tracking-wider">{member.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
