/* ─ Partner logo data ─────────────────────────────────────────── */
const PARTNERS = [
  { name: "Diageo",           logo: null },
  { name: "L'Oréal",          logo: null },
  { name: "Nestlé",           logo: null },
  { name: "Moët Hennessy",    logo: null },
  { name: "Unilever",         logo: null },
  { name: "Johnnie Walker",   logo: null },
  { name: "Smirnoff",         logo: null },
  { name: "Baileys",          logo: null },
];

/* Renders a single partner pill */
function PartnerPill({ name }) {
  return (
    <div className="flex items-center justify-center px-10 py-2 select-none">
      <span className="text-slate-400 hover:text-slate-700 font-bold text-sm tracking-widest uppercase transition-colors duration-300 whitespace-nowrap cursor-default">
        {name}
      </span>
    </div>
  );
}

export default function PartnersBar() {
  /* Duplicate the list so the marquee looks seamless */
  const doubled = [...PARTNERS, ...PARTNERS];

  return (
    <section className="py-14 bg-white border-y border-slate-100" id="partners">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* Heading */}
        <p className="text-center text-slate-400 text-[11px] font-semibold tracking-[0.22em] uppercase mb-10">
          Distributing World-Class Excellences
        </p>

        {/* Marquee track */}
        <div className="relative overflow-hidden">
          {/* Left fade */}
          <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
          {/* Right fade */}
          <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

          <div className="flex animate-marquee">
            {doubled.map((partner, i) => (
              <PartnerPill key={`${partner.name}-${i}`} name={partner.name} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
