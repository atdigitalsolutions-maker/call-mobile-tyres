import { Link } from "react-router-dom";

const footerLinks = {
  Services: [
    { label: "Emergency Fitting", href: "/#services" },
    { label: "Home & Driveway", href: "/#services" },
    { label: "Office Fitting", href: "/#services" },
    { label: "Puncture Repair", href: "/#services" },
    { label: "Wheel Balancing", href: "/#services" },
    { label: "Fleet & Commercial", href: "/#services" },
  ],
  Coverage: [
    { label: "Edinburgh City Centre", href: "/mobile-tyre-fitting-edinburgh-city-centre" },
    { label: "Livingston", href: "/mobile-tyre-fitting-livingston" },
    { label: "Bathgate", href: "/mobile-tyre-fitting-bathgate" },
    { label: "Linlithgow", href: "/mobile-tyre-fitting-linlithgow" },
    { label: "Broxburn", href: "/mobile-tyre-fitting-broxburn" },
    { label: "All Edinburgh Areas", href: "/areas" },
  ],
  Company: [
    { label: "All 100 Locations", href: "/areas" },
    { label: "24/7 Emergency Call-Out", href: "tel:01313818852" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="inline-flex items-center gap-2 font-extrabold text-2xl text-white tracking-tight">
              <span>
                Call <span className="text-amber-400">Mobile Tyres</span>
              </span>
            </Link>
            <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
              24/7 mobile tyre fitting, puncture repairs, and locking wheel nut removal across Edinburgh &amp; The Lothians. We come directly to your home, workplace, or roadside.
            </p>
            <div className="text-sm text-slate-300 space-y-1 pt-1">
              <p className="font-semibold text-white">Call Mobile Tyres</p>
              <p>66 Dumbryden Gardens, Edinburgh, EH14 2NU</p>
              <p>
                24/7 Dispatch:{" "}
                <a href="tel:01313818852" className="text-amber-400 font-bold hover:underline">
                  0131 381 8852
                </a>
              </p>
            </div>
          </div>

          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-4">
                {heading}
              </h3>
              <ul className="space-y-2.5 text-sm">
                {links.map((item) => (
                  <li key={item.label}>
                    {item.href.startsWith("tel:") ? (
                      <a href={item.href} className="text-slate-400 hover:text-white transition">
                        {item.label}
                      </a>
                    ) : (
                      <Link to={item.href} className="text-slate-400 hover:text-white transition">
                        {item.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} Call Mobile Tyres. All rights reserved.</p>
          <p>66 Dumbryden Gardens, Edinburgh, EH14 2NU | Tel: 0131 381 8852</p>
        </div>
      </div>
    </footer>
  );
}