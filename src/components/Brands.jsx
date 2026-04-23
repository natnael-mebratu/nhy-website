const BRANDS = [
  {
    id: 1,
    name: "NHY Earth and Wine",
    category: "Wine & Spirits",
    image:
      "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=900&q=80",
    span: "large", // takes left column, full height
  },
  {
    id: 2,
    name: "NHY Retail",
    category: "Luxury Retail",
    image:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=700&q=80",
    span: "small",
  },
  {
    id: 3,
    name: "M.A.K. Cosmetics",
    category: "Beauty & Cosmetics",
    image:
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=700&q=80",
    span: "small",
  },
  {
    id: 4,
    name: "Golden Gate & Catering",
    category: "Fine Dining & Events",
    image:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&q=80",
    span: "wide",
  },
  {
    id: 5,
    name: "NHY Export",
    category: "Global Trade & Export",
    image:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1200&q=80",
    span: "full",
  },
];

function BrandCard({ name, category, image, heightClass }) {
  return (
    <div
      className={`relative group rounded-2xl overflow-hidden shadow-md cursor-pointer ${heightClass}`}
    >
      {/* Background image */}
      <img
        src={image}
        alt={name}
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-in-out"
      />

      {/* Dark gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />

      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 p-5 lg:p-6">
        <p className="text-white/55 text-xs font-semibold tracking-[0.18em] uppercase mb-1.5">
          {category}
        </p>
        <h3 className="text-white font-bold text-base lg:text-lg leading-tight">
          {name}
        </h3>
      </div>

      {/* Hover arrow badge */}
      <div className="absolute top-4 right-4 w-9 h-9 bg-white/0 group-hover:bg-white/15 border border-white/0 group-hover:border-white/30 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
        <svg
          className="w-4 h-4 text-white"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M7 17L17 7M17 7H7M17 7v10"
          />
        </svg>
      </div>
    </div>
  );
}

export default function Brands() {
  return (
    <section className="py-24 bg-white" id="brands">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* ── Heading ── */}
        <div className="mb-12">
          <p className="text-teal-600 text-xs font-bold tracking-[0.25em] uppercase mb-3">
            Our Portfolio
          </p>
          <h2 className="font-condensed font-black text-4xl lg:text-5xl text-slate-900">
            A Multi-Brand Powerhouse.
          </h2>
        </div>

        {/* ── Grid Layout ──
            Row 1: [Large left (rows 1-2)] | [small] 
                                           | [small]
            Row 2: [wide spanning 2 cols]
            Row 3: [full spanning 2 cols]
        ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Row 1: Large card + stacked smalls */}
          <BrandCard {...BRANDS[0]} heightClass="h-80 md:h-[480px]" />
          <div className="grid grid-rows-2 gap-4">
            <BrandCard {...BRANDS[1]} heightClass="h-56 md:h-auto" />
            <BrandCard {...BRANDS[2]} heightClass="h-56 md:h-auto" />
          </div>

          {/* Row 2: Wide card spanning both columns */}
          <div className="md:col-span-2">
            <BrandCard {...BRANDS[3]} heightClass="h-64 md:h-72" />
          </div>

          {/* Row 3: Full-width card */}
          <div className="md:col-span-2">
            <BrandCard {...BRANDS[4]} heightClass="h-56 md:h-64" />
          </div>
        </div>
      </div>
    </section>
  );
}
