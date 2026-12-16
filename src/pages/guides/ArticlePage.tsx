import { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { siteArticles } from "../../data/articles";
import { locationMicrosites } from "../../data/locations";

export default function ArticlePage() {
  const { slug } = useParams<{ slug: string }>();
  const article = siteArticles.find((a) => a.slug === slug) || siteArticles[0];
  useEffect(() => { document.title = article.metaTitle; window.scrollTo(0, 0); }, [article]);
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <header className="sticky top-0 z-50 bg-slate-950 text-white px-4 py-4 border-b border-slate-800">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <Link to="/" className="font-extrabold text-xl">Call <span className="text-cyan-400">Mobile Tyres</span></Link>
          <a href="tel:01313818852" className="bg-cyan-500 text-slate-950 font-bold px-4 py-2 rounded-xl text-sm">Call 24/7: 0131 381 8852</a>
        </div>
      </header>
      <article className="max-w-4xl mx-auto px-4 py-12">
        <Link to="/guides" className="text-sm text-cyan-600 font-semibold mb-4 inline-block">&lt;- Back to All Guides</Link>
        <h1 className="text-3xl sm:text-4xl font-extrabold mb-4">{article.title}</h1>
        <p className="text-lg text-gray-600 mb-8">{article.summary}</p>
        <div className="space-y-6 bg-white border border-gray-200 rounded-xl p-6 sm:p-10 mb-10">
          {article.sections.map((sec) => (<section key={sec.heading}><h2 className="text-2xl font-bold mb-2">{sec.heading}</h2><p className="text-gray-700">{sec.body}</p></section>))}
          <section className="pt-6 border-t border-gray-200">
            <h2 className="text-2xl font-bold mb-4">Frequently Asked Questions</h2>
            {article.faqs.map((f) => (<div key={f.question} className="mb-3"><h3 className="font-bold">{f.question}</h3><p className="text-sm text-gray-600">{f.answer}</p></div>))}
          </section>
        </div>
        <div className="flex flex-wrap gap-2">
          {locationMicrosites.slice(0, 8).map((loc) => (<Link key={loc.slug} to={/mobile-tyre-fitting- + loc.slug} className="text-xs bg-white border px-3 py-1.5 rounded-full">Mobile Tyres {loc.name}</Link>))}
        </div>
      </article>
    </div>
  );
}