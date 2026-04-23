const STATS = [
  {
    value: "22M+",
    label: "Consumers Reached",
    detail: "Across major Ethiopian cities and regions",
  },
  {
    value: "12M+",
    label: "Units Distributed",
    detail: "Premium products delivered annually",
  },
  {
    value: "500+",
    label: "Retail Partners",
    detail: "Hotels, restaurants, bars & retailers",
  },
];

function StatItem({ value, label, detail }) {
  return (
    <div className="border-l-2 border-teal-500 pl-5">
      <div className="font-condensed font-black text-4xl lg:text-5xl text-slate-900 leading-none mb-1">
        {value}
      </div>
      <div className="text-sm font-semibold text-slate-700 mb-1">{label}</div>
      <div className="text-xs text-slate-400 leading-snug max-w-[160px]">
        {detail}
      </div>
    </div>
  );
}

export default function Stats() {
  return (
    <section className="py-24 bg-slate-50" id="about">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-14 xl:gap-20 items-center">
          {/* ── Left: Image ── */}
          <div className="relative">
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=900&q=80"
                alt="NHY Group team"
                className="w-full h-[480px] lg:h-[520px] object-cover"
              />
            </div>
            {/* Decorative accent block */}
            <div className="absolute -bottom-5 -right-5 w-52 h-52 rounded-2xl bg-teal-500/10 -z-10" />
            <div className="absolute -top-5 -left-5 w-28 h-28 rounded-2xl bg-slate-200 -z-10" />
          </div>

          {/* ── Right: Content ── */}
          <div>
            <p className="text-teal-600 text-xs font-semibold tracking-[0.22em] uppercase mb-4">
              Our Impact
            </p>
            <h2 className="font-condensed font-black text-4xl lg:text-5xl text-slate-900 leading-tight mb-6">
              Bridging The World
              <br />
              with Ethiopian Integrity.
            </h2>
            <p className="text-slate-500 text-base lg:text-lg leading-relaxed mb-12 max-w-md">
              NHY Group is Ethiopia's leading distribution company, bringing the
              world's most respected brands to local communities through deep
              market expertise and unwavering business integrity.
            </p>

            {/* Stats grid */}
            <div className="grid grid-cols-3 gap-6 lg:gap-8">
              {STATS.map((s) => (
                <StatItem key={s.value} {...s} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
