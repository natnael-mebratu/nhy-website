const TEAM_MEMBERS = [
  {
    name: "Habtamu Tadesse",
    title: "Chairman & Founder",
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80",
  },
  {
    name: "Bethlehem Habtamu",
    title: "Chief Executive Officer",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80",
  },
  {
    name: "Yohannes Tadesse",
    title: "Chief Operations Officer",
    image:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80",
  },
  {
    name: "Samuel Ahmed",
    title: "Head of Sales & Distribution",
    image:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&q=80",
  },
  {
    name: "Helen Ayana",
    title: "Head of Marketing",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80",
  },
];

function TeamCard({ name, title, image }) {
  return (
    <div className="flex flex-col items-center text-center group">
      {/* Avatar */}
      <div className="relative w-36 h-36 mb-5 rounded-2xl overflow-hidden shadow-md ring-2 ring-transparent group-hover:ring-teal-400 transition-all duration-300">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-teal-600/0 group-hover:bg-teal-600/10 transition-colors duration-300" />
      </div>

      {/* Info */}
      <h4 className="text-slate-900 font-bold text-sm tracking-wide uppercase mb-1">
        {name}
      </h4>
      <p className="text-teal-600 text-xs font-medium tracking-wide">{title}</p>

      {/* Divider line on hover */}
      <div className="w-0 group-hover:w-8 h-0.5 bg-teal-500 mt-3 transition-all duration-300 rounded-full" />
    </div>
  );
}

export default function Team() {
  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 text-center">
        {/* ── Heading ── */}
        <p className="text-teal-600 text-xs font-bold tracking-[0.25em] uppercase mb-3">
          Leadership
        </p>
        <h2 className="font-condensed font-black text-4xl lg:text-5xl text-slate-900 mb-16">
          The Visionaries Behind NHY
        </h2>

        {/* ── Team Grid ── */}
        {/* First row: 3 members */}
        <div className="flex flex-wrap justify-center gap-x-14 gap-y-12 mb-12">
          {TEAM_MEMBERS.slice(0, 3).map((member) => (
            <TeamCard key={member.name} {...member} />
          ))}
        </div>

        {/* Second row: 2 members centered */}
        <div className="flex flex-wrap justify-center gap-x-14 gap-y-12">
          {TEAM_MEMBERS.slice(3).map((member) => (
            <TeamCard key={member.name} {...member} />
          ))}
        </div>
      </div>
    </section>
  );
}
