function SectionLabel({ text }) {
  return (
    <div className="inline-flex items-center gap-3 mb-5">
      <div className="w-10 h-0.5 bg-teal-500" />
      <span className="text-teal-600 text-xs font-bold tracking-[0.22em] uppercase">
        {text}
      </span>
    </div>
  );
}

const VISION_TEXT = `To be recognized as the world's finest distributor of premium food, 
beverage, cosmetics, and confectionery products — connecting global excellence 
with Ethiopian communities through integrity, innovation, and a relentless 
commitment to quality.`;

const MISSION_TEXT = `To provide the finest imported brands and world-class distribution 
solutions to the widest number of Ethiopians, making premium quality accessible 
while upholding the highest standards of business ethics, service excellence, 
and sustainable growth.`;

export default function VisionMission() {
  return (
    <section className="py-24 bg-white" id="services">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* ── Two Column Grid ── */}
        <div className="grid md:grid-cols-2 gap-12 lg:gap-24">

          {/* Vision */}
          <div className="relative pl-0 md:pr-12 lg:pr-20">
            <SectionLabel text="Vision" />
            <h3 className="font-condensed font-black text-3xl lg:text-4xl text-slate-900 mb-5 leading-tight">
              Our Vision
            </h3>
            <p className="text-slate-500 text-base lg:text-lg leading-relaxed">
              {VISION_TEXT}
            </p>
            {/* Decorative quote mark */}
            <div className="absolute -top-4 -left-4 text-teal-50 font-condensed font-black text-[8rem] leading-none select-none pointer-events-none hidden lg:block">
              "
            </div>
          </div>

          {/* Mission */}
          <div className="relative md:border-l md:border-slate-100 md:pl-12 lg:pl-20">
            <SectionLabel text="Mission" />
            <h3 className="font-condensed font-black text-3xl lg:text-4xl text-slate-900 mb-5 leading-tight">
              Our Mission
            </h3>
            <p className="text-slate-500 text-base lg:text-lg leading-relaxed">
              {MISSION_TEXT}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
