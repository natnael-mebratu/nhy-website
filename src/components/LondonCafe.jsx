import { useState, useEffect, useRef } from "react";
import useInView from "../hooks/useInView";

/* ═══════════════════════════════════════════════════════
   CONSTANTS
═══════════════════════════════════════════════════════ */
const NAV_BG = "#0d1827";

const SCENES = [
  {
    id: 0,
    image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=1400&q=80",
    layout: "hero",
    bigText: "LONDON CAFE",
    italicSub: "Freshly Brewed.",
    eyebrow: "EST. 2010",
    textFrom: "bottom",
  },
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=1400&q=80",
    layout: "left-text",
    eyebrow: "OUR STORY",
    heading: "A Cozy Coffee\nShop in London.",
    body: "Whether you are stopping by for a quick espresso or settling in with friends, we are a neighbourhood café serving quality coffee, fresh bakes, and exceptionally friendly service.",
    textFrom: "left",
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=1400&q=80",
    layout: "right-text",
    eyebrow: "THE MENU",
    heading: "Explore our\nSeasonal Plates.",
    items: [
      { name: "The Best Espresso",      desc: "Freshly brewed coffee to fuel your mornings."        },
      { name: "Brunch in London",       desc: "Locally inspired breakfast and brunch favourites."   },
      { name: "Handmade Pastries Daily",desc: "House-made treats baked fresh at dawn."              },
    ],
    textFrom: "right",
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=1400&q=80",
    layout: "center-overlay",
    heading: "Located in the\nHeart of London",
    address: "Bole, Addis Ababa, Ethiopia",
    hours: "Open Monday to Sunday: 8:00 AM – 10:00 PM",
    textFrom: "bottom",
  },
];

/* ═══════════════════════════════════════════════════════
   HOOK — scroll progress within a ref element
═══════════════════════════════════════════════════════ */
function useScrollProgress(ref) {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const el = ref.current;
      if (!el) return;
      const rect   = el.getBoundingClientRect();
      const total  = el.offsetHeight - window.innerHeight;
      const scrolled = -rect.top;
      setProgress(Math.max(0, Math.min(1, scrolled / total)));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return progress;
}

/* ═══════════════════════════════════════════════════════
   LOGO BADGE
═══════════════════════════════════════════════════════ */
function LondonBadge({ size = 64 }) {
  return (
    <svg width={size} height={size * 1.1} viewBox="0 0 80 88" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M40 4L74 19V44C74 63 59 77 40 85C21 77 6 63 6 44V19L40 4Z"
        fill="#0d1827"
        stroke="#c9a96e"
        strokeWidth="2"
      />
      <text x="40" y="32" textAnchor="middle" fill="#c9a96e"
        fontSize="10" fontWeight="bold" fontFamily="sans-serif" letterSpacing="2">
        LONDON
      </text>
      <text x="40" y="52" textAnchor="middle" fill="#c9a96e" fontSize="18">
        ✈
      </text>
      <text x="40" y="68" textAnchor="middle" fill="#c9a96e"
        fontSize="5.5" fontFamily="sans-serif" letterSpacing="1">
        EST. 2010
      </text>
    </svg>
  );
}

/* ═══════════════════════════════════════════════════════
   NAVBAR
═══════════════════════════════════════════════════════ */
function LCNavbar() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{ background: scrolled ? "rgba(13,24,39,0.97)" : "transparent",
               backdropFilter: scrolled ? "blur(12px)" : "none",
               borderBottom: scrolled ? "1px solid rgba(255,255,255,0.05)" : "none" }}
    >
      <div className="max-w-screen-xl mx-auto px-8 lg:px-14 flex items-center justify-between h-20">
        {/* Left links */}
        <nav className="flex items-center gap-10">
          {["STORY", "MENU"].map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`}
              className="text-white/70 hover:text-white text-xs font-bold tracking-[0.2em] transition-colors">
              {l}
            </a>
          ))}
        </nav>

        {/* Center badge */}
        <a href="#" className="absolute left-1/2 -translate-x-1/2 top-2">
          <LondonBadge size={56} />
        </a>

        {/* Right links */}
        <div className="flex items-center gap-8">
          <a href="#visit"
            className="text-white/70 hover:text-white text-xs font-bold tracking-[0.2em] transition-colors">
            VISIT
          </a>
          <a href="#order"
            className="border border-white/40 hover:border-white text-white text-xs font-bold tracking-[0.2em] px-6 py-2.5 rounded-full transition-all duration-200 hover:bg-white/5">
            ORDER
          </a>
        </div>
      </div>
    </header>
  );
}

/* ═══════════════════════════════════════════════════════
   SCENE 0 — Hero: big text behind image, italic over
═══════════════════════════════════════════════════════ */
function SceneHero({ active }) {
  const scene = SCENES[0];
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center"
      style={{ opacity: active ? 1 : 0, transition: "opacity 0.9s ease" }}>

      {/* BIG background text — behind image */}
      <div className="relative w-full flex flex-col items-center justify-center" style={{ height: "100vh" }}>

        {/* Large faded lettermark */}
        <h1
          className="absolute select-none pointer-events-none font-bold uppercase tracking-widest text-center"
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(5rem, 14vw, 13rem)",
            color: "rgba(180,155,110,0.18)",
            letterSpacing: "0.12em",
            lineHeight: 1,
            zIndex: 1,
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            whiteSpace: "nowrap",
            opacity: active ? 1 : 0,
            transition: "opacity 1.2s ease 0.3s",
          }}
        >
          LONDON CAFE
        </h1>

        {/* Centered image card */}
        <div
          className="relative rounded-2xl overflow-hidden shadow-2xl"
          style={{
            width: "min(820px, 88vw)",
            height: "min(480px, 58vh)",
            zIndex: 2,
            transform: active ? "translateY(0) scale(1)" : "translateY(30px) scale(0.97)",
            opacity: active ? 1 : 0,
            transition: "all 1s cubic-bezier(0.16,1,0.3,1) 0.1s",
          }}
        >
          <img src={scene.image} alt="London Cafe" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

          {/* Italic overlay text */}
          <div className="absolute bottom-0 left-0 right-0 px-8 pb-10"
            style={{
              transform: active ? "translateY(0)" : "translateY(20px)",
              opacity: active ? 1 : 0,
              transition: "all 0.9s cubic-bezier(0.16,1,0.3,1) 0.5s",
            }}>
            <p style={{
              fontFamily: "'Playfair Display', serif",
              fontStyle: "italic",
              fontWeight: 700,
              fontSize: "clamp(2rem, 5vw, 4rem)",
              color: "white",
              lineHeight: 1.1,
            }}>
              Freshly Brewed.
            </p>
          </div>
        </div>

        {/* Discover cue */}
        <div className="absolute bottom-10 flex flex-col items-center gap-2 z-10"
          style={{ opacity: active ? 1 : 0, transition: "opacity 0.8s ease 0.8s" }}>
          <p className="text-white/40 text-[10px] tracking-[0.35em] font-medium uppercase">Discover</p>
          <div className="w-8 h-12 border border-white/20 rounded-full flex items-start justify-center pt-2">
            <div className="w-1 h-3 bg-white/40 rounded-full animate-bounce" />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   SCENE 1 — Left text, right image
═══════════════════════════════════════════════════════ */
function SceneLeftText({ active }) {
  const scene = SCENES[1];
  return (
    <div className="absolute inset-0 flex items-center"
      style={{ opacity: active ? 1 : 0, transition: "opacity 0.8s ease" }}>
      <div className="max-w-screen-xl mx-auto px-8 lg:px-14 w-full grid grid-cols-2 gap-10 items-center">

        {/* Left text */}
        <div style={{
          transform: active ? "translateX(0)" : "translateX(-50px)",
          opacity: active ? 1 : 0,
          transition: "all 0.9s cubic-bezier(0.16,1,0.3,1) 0.15s",
        }}>
          <div className="flex items-center gap-4 mb-6">
            <div className="w-10 h-px" style={{ background: "#c9a96e" }} />
            <span className="text-[11px] font-bold tracking-[0.25em]" style={{ color: "#c9a96e" }}>
              {scene.eyebrow}
            </span>
          </div>
          <h2 style={{
            fontFamily: "'Playfair Display', serif",
            fontWeight: 700,
            fontSize: "clamp(2.2rem, 4.5vw, 4rem)",
            color: "white",
            lineHeight: 1.15,
            marginBottom: "1.5rem",
            whiteSpace: "pre-line",
          }}>
            {scene.heading}
          </h2>
          <p className="text-white/50 text-base leading-relaxed max-w-md">
            {scene.body}
          </p>
        </div>

        {/* Right image */}
        <div style={{
          transform: active ? "translateX(0)" : "translateX(50px)",
          opacity: active ? 1 : 0,
          transition: "all 0.9s cubic-bezier(0.16,1,0.3,1) 0.3s",
        }}>
          <div className="rounded-2xl overflow-hidden shadow-2xl" style={{ height: "min(480px, 55vh)" }}>
            <img src={scene.image} alt={scene.eyebrow} className="w-full h-full object-cover" />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   SCENE 2 — Left image, right text + menu list
═══════════════════════════════════════════════════════ */
function SceneRightText({ active }) {
  const scene = SCENES[2];
  return (
    <div className="absolute inset-0 flex items-center"
      style={{ opacity: active ? 1 : 0, transition: "opacity 0.8s ease" }}>
      <div className="max-w-screen-xl mx-auto px-8 lg:px-14 w-full grid grid-cols-2 gap-10 items-center">

        {/* Left image */}
        <div style={{
          transform: active ? "translateX(0)" : "translateX(-50px)",
          opacity: active ? 1 : 0,
          transition: "all 0.9s cubic-bezier(0.16,1,0.3,1) 0.3s",
        }}>
          <div className="rounded-2xl overflow-hidden shadow-2xl" style={{ height: "min(480px, 55vh)" }}>
            <img src={scene.image} alt={scene.eyebrow} className="w-full h-full object-cover" />
          </div>
        </div>

        {/* Right text */}
        <div style={{
          transform: active ? "translateX(0)" : "translateX(50px)",
          opacity: active ? 1 : 0,
          transition: "all 0.9s cubic-bezier(0.16,1,0.3,1) 0.15s",
        }}>
          <div className="flex items-center gap-4 mb-6">
            <div className="w-10 h-px" style={{ background: "#c9a96e" }} />
            <span className="text-[11px] font-bold tracking-[0.25em]" style={{ color: "#c9a96e" }}>
              {scene.eyebrow}
            </span>
          </div>
          <h2 style={{
            fontFamily: "'Playfair Display', serif",
            fontWeight: 700,
            fontSize: "clamp(2rem, 4vw, 3.5rem)",
            color: "white",
            lineHeight: 1.15,
            marginBottom: "2rem",
            whiteSpace: "pre-line",
          }}>
            {scene.heading}
          </h2>
          <div className="space-y-5">
            {scene.items.map((item, i) => (
              <div key={item.name} className="border-t border-white/8 pt-4"
                style={{ borderColor: "rgba(255,255,255,0.07)",
                  transitionDelay: active ? `${0.3 + i * 0.12}s` : "0s" }}>
                <p style={{
                  fontFamily: "'Playfair Display', serif",
                  fontWeight: 700,
                  fontSize: "clamp(1.1rem, 2vw, 1.5rem)",
                  color: i === 0 ? "#c9a96e" : "rgba(255,255,255,0.35)",
                  marginBottom: "0.25rem",
                }}>
                  {item.name}
                </p>
                <p className="text-white/40 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   SCENE 3 — Centered image with overlay text + badge
═══════════════════════════════════════════════════════ */
function SceneCenterOverlay({ active }) {
  const scene = SCENES[3];
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-8"
      style={{ opacity: active ? 1 : 0, transition: "opacity 0.8s ease" }}>

      {/* Badge above image */}
      <div style={{
        transform: active ? "translateY(0)" : "translateY(-20px)",
        opacity: active ? 1 : 0,
        transition: "all 0.8s cubic-bezier(0.16,1,0.3,1) 0.1s",
        zIndex: 3,
        marginBottom: "-28px",
      }}>
        <LondonBadge size={72} />
      </div>

      {/* Image card with overlay text */}
      <div
        className="relative rounded-2xl overflow-hidden shadow-2xl"
        style={{
          width: "min(750px, 85vw)",
          height: "min(420px, 52vh)",
          zIndex: 2,
          transform: active ? "translateY(0)" : "translateY(30px)",
          opacity: active ? 1 : 0,
          transition: "all 1s cubic-bezier(0.16,1,0.3,1) 0.2s",
        }}
      >
        <img src={scene.image} alt="Visit us" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/55" />

        {/* Overlay text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-8"
          style={{
            transform: active ? "translateY(0)" : "translateY(20px)",
            opacity: active ? 1 : 0,
            transition: "all 0.9s cubic-bezier(0.16,1,0.3,1) 0.45s",
          }}>
          <h2 style={{
            fontFamily: "'Playfair Display', serif",
            fontWeight: 700,
            fontSize: "clamp(1.8rem, 4vw, 3.2rem)",
            color: "white",
            lineHeight: 1.15,
            whiteSpace: "pre-line",
            marginBottom: "1.25rem",
          }}>
            {scene.heading}
          </h2>
          <p className="text-white/70 text-sm mb-1">{scene.address}</p>
          <p className="text-white/50 text-sm">{scene.hours}</p>
        </div>
      </div>

      {/* Visit Us button */}
      <div style={{
        transform: active ? "translateY(0)" : "translateY(20px)",
        opacity: active ? 1 : 0,
        transition: "all 0.8s cubic-bezier(0.16,1,0.3,1) 0.6s",
        zIndex: 2,
      }}>
        <a
          href="#visit"
          className="inline-block px-12 py-4 rounded-full text-xs font-bold tracking-[0.25em] uppercase transition-all duration-300 hover:scale-105"
          style={{
            background: "rgba(180,155,110,0.25)",
            border: "1px solid rgba(180,155,110,0.4)",
            color: "#c9a96e",
            backdropFilter: "blur(8px)",
          }}
        >
          VISIT US
        </a>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   SCROLL STORY — 4 sticky scenes
═══════════════════════════════════════════════════════ */
function ScrollStory() {
  const containerRef = useRef(null);
  const progress = useScrollProgress(containerRef);

  /* Which scene is active based on progress quartile */
  const sceneIndex = Math.min(3, Math.floor(progress * 4));

  return (
    <div ref={containerRef} style={{ height: "500vh" }} className="relative">
      <div
        className="sticky top-0 overflow-hidden"
        style={{ height: "100vh", background: "#0d1827" }}
      >
        <SceneHero        active={sceneIndex === 0} />
        <SceneLeftText    active={sceneIndex === 1} />
        <SceneRightText   active={sceneIndex === 2} />
        <SceneCenterOverlay active={sceneIndex === 3} />
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   STATS SECTION
═══════════════════════════════════════════════════════ */
function StatsSection() {
  const [ref, visible] = useInView();
  return (
    <section
      ref={ref}
      className="py-28"
      style={{ background: "#0d1827", borderTop: "1px solid rgba(255,255,255,0.05)" }}
      id="story"
    >
      <div className="max-w-screen-xl mx-auto px-8 lg:px-14">
        <div className="grid md:grid-cols-2 gap-16 items-center">

          {/* Left stat */}
          <div style={{
            transform: visible ? "translateY(0)" : "translateY(40px)",
            opacity: visible ? 1 : 0,
            transition: "all 0.9s cubic-bezier(0.16,1,0.3,1)",
          }}>
            <p className="text-[11px] font-bold tracking-[0.25em] uppercase mb-4"
              style={{ color: "#c9a96e" }}>
              London Satellite Café
            </p>
            <div style={{
              fontFamily: "'Playfair Display', serif",
              fontWeight: 900,
              fontSize: "clamp(5rem, 12vw, 10rem)",
              color: "white",
              lineHeight: 0.9,
              marginBottom: "0.75rem",
            }}>
              12M
            </div>
            <p className="text-white/40 text-sm tracking-[0.15em] uppercase font-medium">
              Serves 12M Travelers Annually
            </p>
          </div>

          {/* Right description */}
          <div style={{
            transform: visible ? "translateY(0)" : "translateY(40px)",
            opacity: visible ? 1 : 0,
            transition: "all 0.9s cubic-bezier(0.16,1,0.3,1) 0.2s",
          }}>
            <div className="w-10 h-px mb-6" style={{ background: "#c9a96e" }} />
            <h3 style={{
              fontFamily: "'Playfair Display', serif",
              fontWeight: 700,
              fontSize: "clamp(1.6rem, 3vw, 2.5rem)",
              color: "white",
              lineHeight: 1.3,
              marginBottom: "1.25rem",
            }}>
              London Cafe
            </h3>
            <p className="text-white/50 text-base leading-relaxed">
              Serves high quality pastry and fast food with hot and soft beverages
              in collaboration with the catering business — bringing a taste of
              global hospitality to every traveller and local guest.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════
   BRANCH LOCATIONS
═══════════════════════════════════════════════════════ */
const BRANCHES = [
  {
    name: "Bole Addis Ababa International Airport",
    rating: 4.0,
    reviews: "7.6K",
    type: "International Airport",
    status: "Open 24/7",
    location: "Addis Ababa, Ethiopia",
    note: "The most famous branch for travellers, located inside the terminal and open around the clock.",
    image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&q=80",
    badge: "24/7",
  },
  {
    name: "Alemenesh Plaza",
    subtitle: "Bole Medhanialem",
    rating: 4.5,
    reviews: "90",
    type: "Business Centre",
    status: "Open",
    location: "Urael, Addis Ababa",
    note: "A refined café experience in one of Bole's premier business and lifestyle destinations.",
    image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=800&q=80",
    badge: "New",
  },
];

function StarRating({ rating }) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((s) => (
        <svg key={s} className="w-3.5 h-3.5" fill={s <= Math.round(rating) ? "#c9a96e" : "rgba(255,255,255,0.2)"} viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
        </svg>
      ))}
    </div>
  );
}

function BranchCard({ branch, index }) {
  const [ref, visible] = useInView();
  return (
    <div
      ref={ref}
      className="group rounded-2xl overflow-hidden"
      style={{
        background: "rgba(255,255,255,0.04)",
        border: "1px solid rgba(255,255,255,0.07)",
        transform: visible ? "translateY(0)" : "translateY(40px)",
        opacity: visible ? 1 : 0,
        transition: `all 0.9s cubic-bezier(0.16,1,0.3,1) ${index * 0.15}s`,
      }}
    >
      {/* Image */}
      <div className="h-52 overflow-hidden relative">
        <img
          src={branch.image}
          alt={branch.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
        {/* Badge */}
        <div className="absolute top-4 right-4 px-3 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase"
          style={{ background: "#c9a96e", color: "#0d1827" }}>
          {branch.badge}
        </div>
        {/* Status */}
        <div className="absolute bottom-4 left-4 flex items-center gap-1.5">
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
          <span className="text-white text-xs font-medium">{branch.status}</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div>
            <h4 style={{
              fontFamily: "'Playfair Display', serif",
              fontWeight: 700,
              color: "white",
              fontSize: "1.1rem",
              lineHeight: 1.3,
              marginBottom: branch.subtitle ? "0.2rem" : 0,
            }}>
              {branch.name}
            </h4>
            {branch.subtitle && (
              <p className="text-[11px] font-semibold tracking-wider uppercase" style={{ color: "#c9a96e" }}>
                {branch.subtitle}
              </p>
            )}
          </div>
          <span className="text-white/30 text-xs mt-1 flex-shrink-0">{branch.type}</span>
        </div>

        {/* Rating row */}
        <div className="flex items-center gap-2 mb-4">
          <span className="text-sm font-bold text-white">{branch.rating}</span>
          <StarRating rating={branch.rating} />
          <span className="text-white/30 text-xs">({branch.reviews})</span>
        </div>

        <p className="text-white/40 text-xs leading-relaxed mb-4">{branch.note}</p>

        <div className="flex items-center gap-1.5 text-white/30 text-xs">
          <svg className="w-3.5 h-3.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
          </svg>
          {branch.location}
        </div>
      </div>
    </div>
  );
}

function LocationSection() {
  const [ref, visible] = useInView();
  return (
    <section
      className="py-24"
      style={{ background: "#0a1520", borderTop: "1px solid rgba(255,255,255,0.05)" }}
      id="visit"
    >
      <div className="max-w-screen-xl mx-auto px-8 lg:px-14">
        <div
          ref={ref}
          className="mb-14"
          style={{
            transform: visible ? "translateY(0)" : "translateY(30px)",
            opacity: visible ? 1 : 0,
            transition: "all 0.8s ease",
          }}
        >
          <p className="text-[11px] font-bold tracking-[0.25em] uppercase mb-3"
            style={{ color: "#c9a96e" }}>
            Branch Locations
          </p>
          <h2 style={{
            fontFamily: "'Playfair Display', serif",
            fontWeight: 700,
            fontSize: "clamp(2rem, 4vw, 3.5rem)",
            color: "white",
            lineHeight: 1.2,
          }}>
            Find Us Across the Bole Area.
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-3xl">
          {BRANCHES.map((branch, i) => (
            <BranchCard key={branch.name} branch={branch} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════
   FOOTER
═══════════════════════════════════════════════════════ */
function LCFooter() {
  return (
    <footer
      className="py-10 border-t"
      style={{ background: "#0d1827", borderColor: "rgba(255,255,255,0.05)" }}
    >
      <div className="max-w-screen-xl mx-auto px-8 lg:px-14 flex flex-col md:flex-row items-center justify-between gap-6">

        <div className="flex items-center gap-4">
          <LondonBadge size={44} />
          <div>
            <p style={{ fontFamily: "'Playfair Display', serif", color: "white", fontWeight: 700, fontSize: "1rem" }}>
              London Cafe
            </p>
            <p className="text-white/30 text-xs">Part of NHY Group</p>
          </div>
        </div>

        <div className="flex items-center gap-8 text-white/30 text-xs">
          {["Story", "Menu", "Visit", "Order"].map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`}
              className="hover:text-white transition-colors uppercase tracking-widest font-medium text-[10px]">
              {l}
            </a>
          ))}
        </div>

        <a
          href="/"
          className="flex items-center gap-2 text-white/30 hover:text-white text-xs transition-colors"
        >
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to NHY Group
        </a>
      </div>

      <div className="max-w-screen-xl mx-auto px-8 lg:px-14 mt-8 pt-6"
        style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}>
        <p className="text-white/20 text-xs text-center">
          © {new Date().getFullYear()} London Cafe — NHY Group. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

/* ═══════════════════════════════════════════════════════
   PAGE ROOT
═══════════════════════════════════════════════════════ */
export default function LondonCafe() {
  return (
    <div className="font-sans" style={{ background: "#0d1827" }}>
      <LCNavbar />
      <ScrollStory />
      <StatsSection />
      <LocationSection />
      <LCFooter />
    </div>
  );
}
