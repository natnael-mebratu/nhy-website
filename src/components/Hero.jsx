export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-zinc-950">
      {/* ── Background Image with Overlay ── */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=1800&q=80"
          alt=""
          className="w-full h-full object-cover opacity-20"
        />
        {/* gradient: dark at top/bottom, slight center reveal */}
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/80 via-zinc-950/50 to-zinc-950/90" />
        {/* subtle left vignette */}
        <div className="absolute inset-0 bg-gradient-to-r from-zinc-950/60 to-transparent" />
      </div>

      {/* ── Content ── */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 w-full pt-32 pb-24">
        <div className="max-w-4xl">
          {/* Eyebrow */}
          <p className="text-teal-400 text-xs font-semibold tracking-[0.25em] uppercase mb-7 animate-fade-up">
            Ethiopia's Premier Distribution Company
          </p>

          {/* Main Headline */}
          <h1
            className="font-condensed font-black uppercase leading-[0.95] tracking-tight text-white mb-8"
            style={{
              fontSize: "clamp(3rem, 8vw, 6.5rem)",
              animationDelay: "0.1s",
            }}
          >
            Food &amp; Beverage,
            <br />
            Cosmetics &amp;
            <br />
            <span className="text-teal-400">Confectioneries.</span>
          </h1>

          {/* Sub-text */}
          <p
            className="text-white/55 text-lg md:text-xl max-w-lg leading-relaxed mb-10 animate-fade-up"
            style={{ animationDelay: "0.2s" }}
          >
            Distributing world-class brands across Ethiopia with unmatched
            integrity, reach, and market excellence.
          </p>

          {/* CTA Row */}
          <div
            className="flex flex-wrap items-center gap-4 animate-fade-up"
            style={{ animationDelay: "0.3s" }}
          >
            <a
              href="#brands"
              className="bg-teal-600 hover:bg-teal-500 text-white text-sm font-semibold px-7 py-3.5 rounded-lg transition-all duration-200 shadow-xl hover:shadow-teal-500/30"
            >
              Explore Our Brands
            </a>
            <a
              href="#about"
              className="flex items-center gap-2 border border-white/25 hover:border-white/50 text-white/80 hover:text-white text-sm font-medium px-7 py-3.5 rounded-lg transition-all duration-200 backdrop-blur-sm"
            >
              Discover NHY Group
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </a>
          </div>
        </div>
      </div>

      {/* ── Scroll Indicator ── */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30">
        <span className="text-[10px] tracking-[0.3em] uppercase font-medium">
          Scroll
        </span>
        <div className="w-px h-10 bg-gradient-to-b from-white/40 to-transparent animate-pulse" />
      </div>
    </section>
  );
}
