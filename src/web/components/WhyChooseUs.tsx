import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { value: 50000, suffix: "+", label: "Happy Clients", color: "#FF6B35" },
  { value: 200,   suffix: "+", label: "Products", color: "#00C2CB" },
  { value: 99,    suffix: "%", label: "Satisfaction Rate", color: "#FFD700" },
  { value: 4.9,   suffix: "★", label: "Average Rating", color: "#FF3CAC", decimal: true },
];

const features = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      </svg>
    ),
    title: "Premium Quality",
    desc: "Every product undergoes rigorous quality checks. We only carry what we'd proudly own ourselves.",
    color: "#FF6B35",
    bar: 97,
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="1" y="3" width="15" height="13" rx="2"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/>
        <circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>
      </svg>
    ),
    title: "Free Global Shipping",
    desc: "Orders over $100 ship free to 150+ countries. Express delivery available within 48 hours.",
    color: "#00C2CB",
    bar: 100,
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>
      </svg>
    ),
    title: "30-Day Returns",
    desc: "Not in love? Return it hassle-free within 30 days for a full refund, no questions asked.",
    color: "#FFD700",
    bar: 100,
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/>
        <path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
      </svg>
    ),
    title: "VIP Membership",
    desc: "Unlock exclusive drops, early access, and member-only discounts with our elite tier program.",
    color: "#FF3CAC",
    bar: 88,
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
      </svg>
    ),
    title: "24/7 Support",
    desc: "Our dedicated team is always here for you. Chat, email, or call — we respond within minutes.",
    color: "#A78BFA",
    bar: 94,
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
      </svg>
    ),
    title: "Exclusive Collections",
    desc: "Limited-run drops you won't find anywhere else. Be the first to own what others can only admire.",
    color: "#34D399",
    bar: 82,
  },
];

export function WhyChooseUs() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Heading
      gsap.fromTo(".why-heading",
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: "power3.out",
          scrollTrigger: { trigger: ".why-heading", start: "top 82%" } }
      );

      // Counter animation
      stats.forEach((stat, i) => {
        const el = document.querySelector(`.stat-val-${i}`);
        if (!el) return;
        const obj = { val: 0 };
        gsap.to(obj, {
          val: stat.value,
          duration: 2,
          ease: "power2.out",
          scrollTrigger: { trigger: `.stat-val-${i}`, start: "top 85%" },
          onUpdate: () => {
            el.textContent = stat.decimal
              ? obj.val.toFixed(1) + stat.suffix
              : Math.floor(obj.val).toLocaleString() + stat.suffix;
          },
        });
      });

      // Stats cards
      gsap.fromTo(".stat-card",
        { y: 40, opacity: 0, scale: 0.95 },
        { y: 0, opacity: 1, scale: 1, duration: 0.7, ease: "back.out(1.4)", stagger: 0.1,
          scrollTrigger: { trigger: ".stats-row", start: "top 82%" } }
      );

      // Feature cards
      gsap.fromTo(".feature-card",
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, ease: "power3.out", stagger: 0.1,
          scrollTrigger: { trigger: ".features-grid", start: "top 80%" } }
      );

      // Progress bars
      document.querySelectorAll<HTMLElement>(".progress-bar").forEach(bar => {
        const target = bar.dataset.target || "0";
        gsap.fromTo(bar,
          { width: "0%" },
          { width: `${target}%`, duration: 1.5, ease: "power2.out",
            scrollTrigger: { trigger: bar, start: "top 88%" } }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="why-us" ref={sectionRef} className="relative py-32 px-6 bg-[#050810] overflow-hidden">
      {/* BG elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-32 bg-gradient-to-b from-[#FF6B35]/40 to-transparent" />
      <div className="absolute top-1/3 left-0 w-[500px] h-[500px] rounded-full bg-[#00C2CB]/4 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-[#FF3CAC]/4 blur-[100px] pointer-events-none" />

      {/* Big BG text */}
      <div className="absolute top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2 text-[20rem] font-black font-display text-white/[0.015] pointer-events-none leading-none whitespace-nowrap">
        WHY US
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Heading */}
        <div className="why-heading text-center mb-20">
          <div className="flex items-center justify-center gap-3 mb-5">
            <div className="w-8 h-px bg-[#FF6B35]" />
            <span className="text-[#FF6B35] text-xs font-bold tracking-[0.35em] uppercase">Why Choose LUXE</span>
            <div className="w-8 h-px bg-[#FF6B35]" />
          </div>
          <h2 className="font-display text-[clamp(2.2rem,5vw,4rem)] font-black text-white leading-tight mb-5">
            The Standard Others<br />
            <span className="text-white/20">Are Measured By.</span>
          </h2>
          <p className="text-white/35 text-base max-w-lg mx-auto leading-relaxed">
            We don't just sell products — we deliver experiences that build loyalty and redefine what premium shopping feels like.
          </p>
        </div>

        {/* Stats */}
        <div className="stats-row grid grid-cols-2 lg:grid-cols-4 gap-4 mb-20">
          {stats.map((s, i) => (
            <div
              key={i}
              className="stat-card relative rounded-2xl p-6 border border-white/5 bg-[#0D1321] overflow-hidden group"
            >
              <div
                className="absolute top-0 left-0 right-0 h-[2px]"
                style={{ background: `linear-gradient(to right, transparent, ${s.color}, transparent)` }}
              />
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-400"
                style={{ background: `radial-gradient(circle at 50% 0%, ${s.color}10, transparent 60%)` }}
              />
              <div
                className={`stat-val-${i} font-display font-black text-4xl mb-1`}
                style={{ color: s.color }}
              >
                0{s.suffix}
              </div>
              <div className="text-white/40 text-xs tracking-wide">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Feature cards */}
        <div className="features-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f, i) => (
            <div
              key={i}
              className="feature-card group relative rounded-2xl p-7 border border-white/5 bg-[#0D1321] overflow-hidden transition-all duration-400 hover:border-white/10 hover:-translate-y-1"
            >
              {/* Hover glow */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-400 pointer-events-none"
                style={{ background: `radial-gradient(circle at 0% 100%, ${f.color}0F, transparent 60%)` }}
              />

              {/* Icon */}
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110"
                style={{ background: `${f.color}15`, color: f.color, border: `1px solid ${f.color}25` }}
              >
                {f.icon}
              </div>

              <h3 className="font-display font-bold text-white text-lg mb-2">{f.title}</h3>
              <p className="text-white/35 text-sm leading-relaxed mb-5">{f.desc}</p>

              {/* Progress bar */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-[10px]">
                  <span className="text-white/20 tracking-wider">PERFORMANCE</span>
                  <span style={{ color: f.color }} className="font-bold">{f.bar}%</span>
                </div>
                <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                  <div
                    className="progress-bar h-full rounded-full"
                    data-target={f.bar}
                    style={{ background: `linear-gradient(to right, ${f.color}88, ${f.color})`, width: "0%" }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
