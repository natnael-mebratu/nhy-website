import { useState, useEffect } from "react";
import useInView from "../hooks/useInView";
import nhypLogo from "../assets/nhyp.png";

/* ═══════════════════════════════════════════════════════
   DATA
═══════════════════════════════════════════════════════ */
const BOTTLES = [
  {
    id: 1,
    from: "left",
    batch: "Reserve Collection",
    name: "Château Margaux Grand Cru",
    year: "2018",
    region: "Bordeaux, France",
    description:
      "An extraordinary expression of Margaux terroir. Deep garnet with violet hues, layers of blackcurrant, cedar, and subtle tobacco. A wine built for decades in the cellar.",
    price: "12,400 ETB",
    image:
      "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=800&q=80",
    tag: "Limited — 24 bottles",
  },
  {
    id: 2,
    from: "right",
    batch: "Rare Spirits",
    name: "Johnnie Walker Blue Label",
    year: "Blended",
    region: "Scotland",
    description:
      "One of the world's most exclusive Scotch whiskies. Velvety smooth with notes of dark chocolate, sweet spice, and a long, warming finish that lingers with sophistication.",
    price: "8,900 ETB",
    image:
      "https://images.unsplash.com/photo-1569529465841-dfecdab7503b?w=800&q=80",
    tag: "Exclusive Import",
  },
  {
    id: 3,
    from: "left",
    batch: "Prestige Champagne",
    name: "Moët & Chandon Impérial",
    year: "NV",
    region: "Champagne, France",
    description:
      "The benchmark Champagne — bright, lively, and endlessly refined. Apple and citrus on the nose, brioche and white peach on the palate. Perfect for celebration.",
    price: "5,200 ETB",
    image:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
    tag: "House Favourite",
  },
  {
    id: 4,
    from: "right",
    batch: "Single Malt",
    name: "Glenfiddich 21 Year",
    year: "21 Year",
    region: "Speyside, Scotland",
    description:
      "Finished in Caribbean rum casks, this single malt delivers an incomparable depth — toffee, dried fruit, cinnamon, and a smooth, enduring warmth that defines luxury.",
    price: "15,800 ETB",
    image:
      "https://images.unsplash.com/photo-1527281400683-1aae777175f8?w=800&q=80",
    tag: "Collector's Piece",
  },
];

const FEATURES = [
  {
    icon: (
      <svg
        className="w-6 h-6"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
        />
      </svg>
    ),
    title: "Provenance DNA",
    text: "Every bottle traced from vineyard to cellar to your hands.",
  },
  {
    icon: (
      <svg
        className="w-6 h-6"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
        />
      </svg>
    ),
    title: "Private Release",
    text: "Access bottles that never reach public auction or retail.",
  },
  {
    icon: (
      <svg
        className="w-6 h-6"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
        />
      </svg>
    ),
    title: "Expert Curated",
    text: "Hand-selected by master sommeliers with over 20 years of expertise.",
  },
  {
    icon: (
      <svg
        className="w-6 h-6"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064"
        />
      </svg>
    ),
    title: "Global Sourcing",
    text: "Direct partnerships with estates in France, Scotland, Italy, and beyond.",
  },
];

/* ═══════════════════════════════════════════════════════
   MINI NAVBAR (back to main site)
═══════════════════════════════════════════════════════ */
function EWNavbar() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-zinc-950/95 backdrop-blur-md border-b border-white/5 shadow-2xl"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex items-center justify-between h-20">
          {/* Back to NHY */}
          <a
            href="/"
            className="flex items-center gap-2 text-white/50 hover:text-white text-sm font-medium transition-colors duration-200 group"
          >
            <svg
              className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform duration-200"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
            NHY Group
          </a>

          {/* Brand */}
          <div className="flex items-center gap-3">
            <img src={nhypLogo} alt="HHY Logo" className="w-7 h-7 rounded" />
            <span className="text-white font-bold text-sm tracking-widest uppercase">
              Earth &amp; Wine
            </span>
          </div>

          {/* CTA */}
          <a
            href="#collection"
            className="hidden md:block bg-teal-600 hover:bg-teal-500 text-white text-xs font-semibold px-4 py-2 rounded-lg transition-all duration-200"
          >
            View Collection
          </a>
        </div>
      </div>
    </header>
  );
}

/* ═══════════════════════════════════════════════════════
   HERO
═══════════════════════════════════════════════════════ */
function Hero() {
  return (
    <section className="relative min-h-screen flex items-center bg-zinc-950 overflow-hidden">
      {/* BG image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=1800&q=80"
          alt=""
          className="w-full h-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/80 to-zinc-950/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-zinc-950/60" />
      </div>

      {/* Decorative orb */}
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-teal-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 w-full pt-32 pb-24">
        <div className="max-w-3xl">
          <p className="text-teal-400 text-xs font-bold tracking-[0.3em] uppercase mb-6 animate-fade-up">
            NHY Earth &amp; Wine — Distilled Vintage
          </p>
          <h1
            className="font-condensed font-black uppercase leading-[0.92] tracking-tight text-white mb-4"
            style={{ fontSize: "clamp(3.5rem, 9vw, 7.5rem)" }}
          >
            The Art of
            <br />
            <span className="text-teal-400">The Rare.</span>
          </h1>
          <p className="text-white/50 text-lg lg:text-xl max-w-lg leading-relaxed mt-6 mb-10">
            Beyond the bottle lies a decade of weather, wood, and craftsmanship.
            We curate the world's most invisible spirits — ghost distilleries
            and private collections for the discerning palate.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="#collection"
              className="bg-teal-600 hover:bg-teal-500 text-white font-semibold text-sm px-7 py-3.5 rounded-lg shadow-xl hover:shadow-teal-500/30 transition-all duration-200"
            >
              Explore the Archive
            </a>
            <a
              href="#enquire"
              className="border border-white/20 hover:border-white/40 text-white/75 hover:text-white text-sm font-medium px-7 py-3.5 rounded-lg transition-all duration-200"
            >
              Inquire for Rare Finds
            </a>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/25">
        <span className="text-[10px] tracking-[0.3em] uppercase">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-white/40 to-transparent animate-pulse" />
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════
   AUTHENTICITY SECTION
═══════════════════════════════════════════════════════ */
function Authenticity() {
  const [ref, visible] = useInView();

  return (
    <section className="py-24 bg-zinc-950" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image — slides from left */}
          <div
            className={`transition-all duration-1000 ease-out ${
              visible
                ? "opacity-100 translate-x-0"
                : "opacity-0 -translate-x-16"
            }`}
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1474722883778-792e7fb1f4b4?w=900&q=80"
                alt="Wine cellar"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/60 to-transparent" />
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-6 -right-6 hidden lg:flex bg-teal-600 rounded-2xl px-6 py-4 shadow-2xl flex-col">
              <span className="text-white/70 text-xs font-medium">
                Verified Bottles
              </span>
              <span className="text-white font-black text-2xl">2,400+</span>
            </div>
          </div>

          {/* Text — slides from right */}
          <div
            className={`transition-all duration-1000 ease-out delay-200 ${
              visible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-16"
            }`}
          >
            <p className="text-teal-400 text-xs font-bold tracking-[0.25em] uppercase mb-4">
              The Alchemist's Archive
            </p>
            <h2 className="font-condensed font-black text-white text-4xl lg:text-5xl leading-tight mb-6">
              Authenticity is
              <br />
              Our Only Vintage.
            </h2>
            <p className="text-white/50 text-base lg:text-lg leading-relaxed mb-10">
              Every vessel in our catalog is personally verified by master
              sommeliers. We don't just track bottles — we track their storage
              history, sunlight exposure, and provenance to ensure the liquid
              you pour is exactly what the distiller intended.
            </p>

            {/* Features grid */}
            <div className="grid grid-cols-2 gap-5">
              {FEATURES.map((f) => (
                <div key={f.title} className="flex flex-col gap-2">
                  <div className="w-10 h-10 bg-teal-600/15 border border-teal-500/20 rounded-xl flex items-center justify-center text-teal-400">
                    {f.icon}
                  </div>
                  <p className="text-white font-semibold text-sm">{f.title}</p>
                  <p className="text-white/40 text-xs leading-snug">{f.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════
   BOTTLE CARD — alternating left/right
═══════════════════════════════════════════════════════ */
function BottleCard({ bottle, index }) {
  const [ref, visible] = useInView();
  const fromLeft = bottle.from === "left";

  return (
    <div
      ref={ref}
      className={`grid lg:grid-cols-2 gap-10 lg:gap-16 items-center py-16 border-b border-white/5 last:border-0 ${
        !fromLeft ? "lg:[&>*:first-child]:order-2" : ""
      }`}
    >
      {/* Image — slides from its side */}
      <div
        className={`transition-all duration-1000 ease-out ${
          visible
            ? "opacity-100 translate-x-0"
            : `opacity-0 ${fromLeft ? "-translate-x-20" : "translate-x-20"}`
        }`}
        style={{ transitionDelay: "0ms" }}
      >
        <div className="relative group rounded-2xl overflow-hidden shadow-2xl">
          <img
            src={bottle.image}
            alt={bottle.name}
            className="w-full h-80 lg:h-[420px] object-cover group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-transparent to-transparent" />

          {/* Price tag */}
          <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
            <div>
              <p className="text-white/50 text-xs mb-0.5">{bottle.tag}</p>
              <p className="text-teal-400 font-black font-condensed text-2xl">
                {bottle.price}
              </p>
            </div>
            <a
              href="#enquire"
              className="bg-teal-600 hover:bg-teal-500 text-white text-xs font-semibold px-4 py-2 rounded-lg transition-all duration-200"
            >
              Inquire
            </a>
          </div>
        </div>
      </div>

      {/* Text — slides from opposite side */}
      <div
        className={`transition-all duration-1000 ease-out ${
          visible
            ? "opacity-100 translate-x-0"
            : `opacity-0 ${fromLeft ? "translate-x-20" : "-translate-x-20"}`
        }`}
        style={{ transitionDelay: "150ms" }}
      >
        {/* Batch label */}
        <div className="flex items-center gap-3 mb-5">
          <div className="w-8 h-px bg-teal-500" />
          <span className="text-teal-400 text-xs font-bold tracking-[0.2em] uppercase">
            {bottle.batch}
          </span>
        </div>

        {/* Name */}
        <h3 className="font-condensed font-black text-white text-3xl lg:text-4xl leading-tight mb-2">
          {bottle.name}
        </h3>

        {/* Meta */}
        <div className="flex items-center gap-4 mb-6">
          <span className="text-white/40 text-sm">{bottle.year}</span>
          <span className="text-white/20">·</span>
          <span className="text-white/40 text-sm">{bottle.region}</span>
        </div>

        {/* Description */}
        <p className="text-white/55 text-base leading-relaxed mb-8">
          {bottle.description}
        </p>

        {/* Number */}
        <div className="flex items-center gap-4">
          <span className="text-white/10 font-condensed font-black text-7xl leading-none select-none">
            {String(index + 1).padStart(2, "0")}
          </span>
          <div className="flex flex-col gap-1">
            <div className="w-16 h-0.5 bg-teal-600" />
            <div className="w-8 h-0.5 bg-teal-600/40" />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   COLLECTION SECTION
═══════════════════════════════════════════════════════ */
function Collection() {
  const [ref, visible] = useInView();

  return (
    <section className="bg-zinc-950 pt-10 pb-24" id="collection">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Heading */}
        <div
          ref={ref}
          className={`mb-4 transition-all duration-700 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <p className="text-teal-400 text-xs font-bold tracking-[0.25em] uppercase mb-3">
            Current Editions
          </p>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <h2 className="font-condensed font-black text-white text-4xl lg:text-5xl">
              Exceptional Spirits
              <br />
              <span className="text-white/30">for Modern Collectors.</span>
            </h2>
            <p className="text-white/30 text-xs tracking-widest uppercase font-medium">
              Scroll to Portfolio ↓
            </p>
          </div>
          <div className="w-full h-px bg-white/5 mt-8" />
        </div>

        {/* Alternating bottle cards */}
        {BOTTLES.map((bottle, i) => (
          <BottleCard key={bottle.id} bottle={bottle} index={i} />
        ))}
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════
   QUOTE SECTION
═══════════════════════════════════════════════════════ */
function Quote() {
  const [ref, visible] = useInView();

  return (
    <section
      className="py-28 bg-zinc-900 border-y border-white/5 overflow-hidden"
      ref={ref}
    >
      <div className="max-w-5xl mx-auto px-6 lg:px-10 text-center">
        <div
          className={`transition-all duration-1000 ease-out ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
          }`}
        >
          {/* Opening mark */}
          <div className="text-teal-600/30 font-condensed font-black text-[10rem] leading-none select-none mb-[-3rem]">
            "
          </div>
          <blockquote className="font-condensed font-black text-white text-3xl md:text-4xl lg:text-5xl leading-tight mb-8">
            Spirits are the only art you can consume, experiencing the very
            weather of a decade past.
          </blockquote>
          <div className="flex items-center justify-center gap-4">
            <div className="w-10 h-px bg-teal-500" />
            <p className="text-white/40 text-sm tracking-widest uppercase">
              Curator — NHY Group
            </p>
            <div className="w-10 h-px bg-teal-500" />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════
   ENQUIRY CTA
═══════════════════════════════════════════════════════ */
function EnquiryCTA() {
  const [ref, visible] = useInView();

  return (
    <section className="py-24 bg-zinc-950" id="enquire" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div
          className={`grid md:grid-cols-2 gap-6 transition-all duration-700 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          {/* Join collectors */}
          <div className="bg-teal-600 rounded-2xl p-8 lg:p-10">
            <p className="text-teal-200/70 text-xs font-bold tracking-[0.2em] uppercase mb-4">
              Members Only
            </p>
            <h3 className="font-condensed font-black text-white text-3xl leading-tight mb-4">
              Join The
              <br />
              Founders Table
            </h3>
            <p className="text-teal-100/70 text-sm leading-relaxed mb-8">
              Become a member for first rights on all ghost distillery cask
              openings and private releases before they reach the market.
            </p>
            <a
              href="#"
              className="inline-block bg-white text-teal-700 font-bold text-sm px-6 py-3 rounded-xl hover:bg-teal-50 transition-colors duration-200"
            >
              Apply Now
            </a>
          </div>

          {/* Contact form */}
          <div className="bg-zinc-900 border border-white/5 rounded-2xl p-8 lg:p-10">
            <p className="text-white/40 text-xs font-bold tracking-[0.2em] uppercase mb-4">
              Collection Enquiry
            </p>
            <h3 className="font-condensed font-black text-white text-3xl leading-tight mb-6">
              Request a<br />
              Private Viewing
            </h3>
            <div className="space-y-3">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full bg-zinc-800 border border-white/10 focus:border-teal-500 text-white placeholder-white/20 px-4 py-3 rounded-xl text-sm outline-none transition-colors duration-200"
              />
              <input
                type="email"
                placeholder="Email Address"
                className="w-full bg-zinc-800 border border-white/10 focus:border-teal-500 text-white placeholder-white/20 px-4 py-3 rounded-xl text-sm outline-none transition-colors duration-200"
              />
              <textarea
                rows={3}
                placeholder="What are you looking for?"
                className="w-full bg-zinc-800 border border-white/10 focus:border-teal-500 text-white placeholder-white/20 px-4 py-3 rounded-xl text-sm outline-none resize-none transition-colors duration-200"
              />
              <button className="w-full bg-teal-600 hover:bg-teal-500 text-white font-semibold text-sm py-3 rounded-xl transition-all duration-200">
                Send Enquiry
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════
   MINI FOOTER
═══════════════════════════════════════════════════════ */
function EWFooter() {
  return (
    <footer className="bg-zinc-950 border-t border-white/5 py-10">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2.5">
          <img src={nhypLogo} alt="HHY Logo" className="w-7 h-7 rounded" />
          <div>
            <span className="text-white font-bold text-sm tracking-widest uppercase">
              NHY
            </span>
            <span className="text-white/30 block text-[10px] tracking-widest">
              Earth &amp; Wine
            </span>
          </div>
        </div>

        <div className="flex items-center gap-6 text-white/30 text-xs">
          {[
            "The Vault",
            "Rare Whiskies",
            "Ghost Distilleries",
            "Investment Portfolios",
            "Private Auctions",
          ].map((item) => (
            <a
              key={item}
              href="#"
              className="hover:text-white transition-colors duration-200"
            >
              {item}
            </a>
          ))}
        </div>

        <a
          href="/"
          className="text-white/30 hover:text-white text-xs font-medium transition-colors duration-200 flex items-center gap-2"
        >
          <svg
            className="w-3.5 h-3.5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
          Back to NHY Group
        </a>
      </div>
    </footer>
  );
}

/* ═══════════════════════════════════════════════════════
   PAGE ROOT
═══════════════════════════════════════════════════════ */
export default function EarthAndWine() {
  return (
    <div className="font-sans bg-zinc-950 min-h-screen">
      <EWNavbar />
      <Hero />
      <Authenticity />
      <Collection />
      <Quote />
      <EnquiryCTA />
      <EWFooter />
    </div>
  );
}
