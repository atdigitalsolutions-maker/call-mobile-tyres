import { useEffect } from "react";
import { Link } from "react-router-dom";
import { siteArticles } from "../../data/articles";
import { locationMicrosites } from "../../data/locations";

export default function GuidesHub() {
  useEffect(() => {
    document.title = "Mobile Tyre Services & Safety Guides | Call Mobile Tyres Edinburgh";
  }, []);
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <header className="sticky top-0 z-50 bg-slate-950 text-white px-4 py-4 border-b border-slate-800">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Link to="/" className="font-extrabold text-xl">Call <span className="text-cyan-400">Mobile Tyres</span></Link>
          <a href="tel:01313818852" className="bg-cyan-500 text-slate-950 font-bold px-4 py-2 rounded-xl text-sm">Call 24/7: 0131 381 8852</a>
        </div>
      </header>
      <section className="bg-slate-950 text-white py-14 px-4">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl sm:text-5xl font-extrabold mb-4">Mobile Tyre Services &amp; Safety Guides</h1>
          <p className="text-slate-300 max-w-2xl">Expert advice on 24/7 emergency tyre fitting, EV tyres, highway breakdowns, and safety standards across Edinburgh & The Lothians.</p>
        </div>
      </section>
      <main className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {siteArticles.map((a) => (
            <article key={a.slug} className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
              <span className="text-xs font-bold text-cyan-600 block mb-2">{a.category}</span>
              <h2 className="text-xl font-bold mb-2"><Link to={/guides/ + a.slug}>{a.title}</Link></h2>
              <p className="text-gray-600 text-sm mb-4">{a.summary}</p>
              <Link to={/guides/ + a.slug} className="text-cyan-600 font-semibold text-sm">Read full guide -&gt;</Link>
            </article>
          ))}
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {locationMicrosites.slice(0, 12).map((loc) => (
            <Link key={loc.slug} to={/mobile-tyre-fitting- + loc.slug} className="bg-white border border-gray-200 px-3 py-2 rounded-xl text-sm">{loc.name}</Link>
          ))}
        </div>
      </main>
    </div>
  );
}