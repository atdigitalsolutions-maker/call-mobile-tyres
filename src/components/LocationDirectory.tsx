import { Link } from "react-router-dom";
import { locationMicrosites } from "../data/locations";

export default function LocationDirectory() {
  const regions = ["Edinburgh", "West Lothian", "Midlothian", "East Lothian"] as const;
  return (
    <section className="bg-slate-950 text-white py-16 px-4 border-t border-slate-800">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-center mb-2">
          Areas We Cover Across Edinburgh & The Lothians
        </h2>
        <p className="text-gray-400 text-center mb-10 text-sm sm:text-base">
          Click any town or district below for 24/7 local mobile tyre fitting & roadside call-out (0131 381 8852)
        </p>
        <div className="mb-12 bg-slate-900 border border-slate-800 rounded-xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4"><div><h3 className="text-lg font-bold text-white">Tyre Safety Guides &amp; Specialist Services</h3><p className="text-gray-400 text-sm">Explore our 15 guides on EV tyres, highway breakdowns, commercial fleets, puncture repairs, and tread laws.</p></div><Link to="/guides" className="bg-blue-600 hover:bg-blue-500 text-white font-bold px-5 py-2.5 rounded-xl text-sm whitespace-nowrap">Browse All 15 Guides</Link></div>
          <div className="space-y-10">
          {regions.map((region) => (
            <div key={region}>
              <h3 className="text-lg font-bold text-amber-400 mb-3 border-b border-slate-800 pb-2">
                {region} Mobile Tyre Fitting
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2.5">
                {locationMicrosites
                  .filter((loc) => loc.region === region)
                  .map((loc) => (
                    <Link
                      key={loc.slug}
                      to={`/mobile-tyre-fitting-${loc.slug}`}
                      className="bg-slate-900 hover:bg-gray-800 border border-slate-800 px-3 py-2 rounded text-xs sm:text-sm text-gray-300 hover:text-white transition truncate"
                    >
                      {loc.name}
                    </Link>
                  ))}
              </div>
            </div>
          ))}
        </div>
      <div className="mt-12 pt-8 border-t border-gray-800 flex flex-wrap items-center justify-center gap-6 text-xs sm:text-sm text-gray-400"><Link to="/about" className="hover:text-white">About Us</Link><Link to="/recent-jobs" className="hover:text-white">Recent Local Jobs</Link><Link to="/guides" className="hover:text-white">Tyre Guides</Link><Link to="/tools/tyre-size-calculator" className="hover:text-white">Tyre Size Calculator</Link><Link to="/areas" className="hover:text-white">All 100 Areas</Link><Link to="/privacy-policy" className="hover:text-white">Privacy Policy</Link><Link to="/terms" className="hover:text-white">Terms of Service</Link></div>
        <div className="mt-12 pt-8 border-t border-gray-800 text-center space-y-2"><p className="text-white font-bold text-base">Call Mobile Tyres</p><p className="text-gray-300 text-sm">66 Dumbryden Gardens, Edinburgh, EH14 2NU | Tel: <a href="tel:0131 381 8852" className="text-blue-400 font-semibold hover:underline">0131 381 8852</a> | <a href="https://callmobiletyres.co.uk" className="text-gray-400 hover:text-white">callmobiletyres.co.uk</a></p></div>
        </div>
    </section>
  );
}
