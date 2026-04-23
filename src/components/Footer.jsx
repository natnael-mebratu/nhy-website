import nhypLogo from "../assets/nhyp.png";

const FOOTER_LINKS = {
  Company: ["About Us", "Our Story", "Leadership", "Careers", "Press"],
  Brands: [
    "NHY Earth & Wine|/earth-and-wine",
    "NHY Retail|#",
    "M.A.C Cosmetics|#",
    "London Cafe|/london-cafe",
  ],
  Services: [
    "Distribution",
    "Brand Management",
    "Logistics",
    "Import & Export",
    "Catering",
  ],
  Contact: [
    "Addis Ababa, Ethiopia",
    "+251 11 XXX XXXX",
    "info@nhygroup.com",
    "Mon–Fri 8am–6pm",
  ],
};

function FooterColumn({ heading, items }) {
  return (
    <div>
      <h5 className="text-white font-semibold text-sm tracking-wider uppercase mb-5">
        {heading}
      </h5>
      <ul className="space-y-3">
        {items.map((item) => {
          const [label, href] = item.includes("|")
            ? item.split("|")
            : [item, "#"];
          return (
            <li key={label}>
              <a
                href={href}
                className="text-white/45 hover:text-white text-sm transition-colors duration-200"
              >
                {label}
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="bg-zinc-950 border-t border-white/5" id="contact">
      {/* ── Top Section ── */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 lg:py-20">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-10 lg:gap-12">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-3 lg:col-span-1 lg:pr-8">
            <div className="flex items-center gap-2.5 mb-5">
              <img src={nhypLogo} alt="HHY Logo" className="w-8 h-8 rounded" />
              <span className="text-white font-bold text-lg tracking-widest uppercase">
                NHY
              </span>
            </div>
            <p className="text-white/40 text-sm leading-relaxed mb-6">
              Ethiopia's premier distribution company — bridging global
              excellence with local communities.
            </p>
            {/* Social Icons */}
            <div className="flex gap-3">
              {[
                { key: "L", label: "LinkedIn" },
                { key: "T", label: "Twitter" },
                { key: "I", label: "Instagram" },
                { key: "F", label: "Facebook" },
              ].map(({ key, label }) => (
                <a
                  key={key}
                  href="#"
                  aria-label={label}
                  className="w-9 h-9 rounded-lg border border-white/10 hover:border-teal-500/50 hover:bg-teal-600/10 flex items-center justify-center transition-all duration-200"
                >
                  <span className="text-white/40 hover:text-white text-xs font-bold">
                    {key}
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(FOOTER_LINKS).map(([heading, items]) => (
            <FooterColumn key={heading} heading={heading} items={items} />
          ))}
        </div>
      </div>

      {/* ── Bottom Bar ── */}
      <div className="border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-xs">
            © {new Date().getFullYear()} NHY Group. All rights reserved.
          </p>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Use", "Cookie Policy"].map((item) => (
              <a
                key={item}
                href="#"
                className="text-white/30 hover:text-white/60 text-xs transition-colors duration-200"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
