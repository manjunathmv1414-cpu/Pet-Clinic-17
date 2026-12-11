import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, Search, Share2 } from 'lucide-react';
import { KNOWLEDGE_ARTICLES, type HealthArticle } from '../data/clinicData';
import { EditorialImage } from '../components/MedicalGraphics';

const ALL_CATEGORIES: Array<'All' | HealthArticle['category']> = [
  'All',
  'Preventive Care',
  'Pet Nutrition',
  'Vaccination Guide',
  'Dog Health',
  'Cat Health',
  'Veterinary Advice',
];

export const BlogPage: React.FC = () => {
  const [selectedCat, setSelectedCat] = useState<'All' | HealthArticle['category']>('All');
  const [query, setQuery] = useState('');

  const filtered = KNOWLEDGE_ARTICLES.filter((article) => {
    const matchesCat = selectedCat === 'All' || article.category === selectedCat;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      article.title.toLowerCase().includes(q) ||
      article.excerpt.toLowerCase().includes(q) ||
      article.category.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  return (
    <div className="pt-28 pb-24">
      <section className="max-w-7xl mx-auto px-5 sm:px-8 pb-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-2xl space-y-4">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#173F35]/70">
              Pet Health Library
            </p>
            <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight text-[#173F35] leading-[1.08]">
              Veterinary Guidance for{' '}
              <span className="font-serif italic font-normal">Thoughtful Pet Parents.</span>
            </h1>
            <p className="text-base text-[#252C2A]/80 leading-relaxed">
              Practical articles written by our clinical team covering nutrition, preventive diagnostics, vaccination schedules, and stress-free care at home.
            </p>
          </div>

          <div className="relative w-full lg:w-80">
            <Search className="w-4 h-4 text-[#173F35]/60 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search articles…"
              aria-label="Search veterinary articles"
              className="w-full rounded-full bg-white border border-[#173F35]/15 pl-11 pr-4 py-3 text-sm text-[#252C2A] placeholder:text-[#252C2A]/45 focus:outline-none focus:ring-2 focus:ring-[#F2B9A5]"
            />
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {ALL_CATEGORIES.map((cat) => {
            const active = selectedCat === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCat(cat)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#173F35] text-[#FAF7EF]'
                    : 'bg-white text-[#252C2A] border border-[#173F35]/15 hover:border-[#173F35]/40'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-5 sm:px-8">
        {filtered.length === 0 ? (
          <div className="bg-white rounded-3xl border border-[#173F35]/10 p-12 text-center space-y-3">
            <p className="text-lg font-semibold text-[#173F35]">No matching articles found</p>
            <p className="text-sm text-[#252C2A]/70">
              Try clearing your search term or selecting All categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCat('All');
                setQuery('');
              }}
              className="mt-2 px-5 py-2.5 rounded-full bg-[#173F35] text-[#FAF7EF] text-xs font-semibold cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((article) => (
              <article
                key={article.slug}
                className="group bg-white rounded-3xl overflow-hidden border border-[#173F35]/12 flex flex-col justify-between"
              >
                <div>
                  <Link to={`/library/${article.slug}`} className="block overflow-hidden">
                    <EditorialImage
                      src={article.imageUrl}
                      alt={article.title}
                      aspectClass="aspect-[4/3]"
                      className="group-hover:scale-[1.03] transition-transform duration-500"
                    />
                  </Link>
                  <div className="p-7 space-y-3">
                    <p className="text-xs font-medium text-[#173F35]/65">
                      {article.category} · {article.readTime} · {article.publishedDate}
                    </p>
                    <h2 className="text-xl font-semibold text-[#173F35] leading-snug">
                      <Link to={`/library/${article.slug}`} className="hover:underline">
                        {article.title}
                      </Link>
                    </h2>
                    <p className="text-sm text-[#252C2A]/78 leading-relaxed">{article.excerpt}</p>
                  </div>
                </div>

                <div className="px-7 pb-6 pt-3 border-t border-[#173F35]/10 flex items-center justify-between text-xs">
                  <span className="text-[#252C2A]/70">{article.authorName}</span>
                  <Link
                    to={`/library/${article.slug}`}
                    className="font-semibold text-[#173F35] inline-flex items-center gap-1"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export const BlogArticlePage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [copied, setCopied] = useState(false);

  const article = KNOWLEDGE_ARTICLES.find((a) => a.slug === slug);

  if (!article) {
    return (
      <div className="pt-32 pb-24 max-w-3xl mx-auto px-5 text-center space-y-6">
        <h1 className="text-3xl font-semibold text-[#173F35]">Article Not Found</h1>
        <Link
          to="/library"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#173F35] text-[#FAF7EF] text-sm font-semibold"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Pet Health Library</span>
        </Link>
      </div>
    );
  }

  const handleShare = async () => {
    const shareUrl = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: article.title, url: shareUrl });
        return;
      } catch {
        // Fallback to clipboard
      }
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      // Clipboard blocked
    }
  };

  const related = KNOWLEDGE_ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 2);

  return (
    <article className="pt-28 pb-24">
      <div className="max-w-4xl mx-auto px-5 sm:px-8">
        <Link
          to="/library"
          className="inline-flex items-center gap-2 text-xs font-semibold text-[#173F35]/75 hover:text-[#173F35] mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Pet Health Library</span>
        </Link>

        <header className="space-y-5">
          <p className="text-xs font-semibold text-[#173F35]/70">
            {article.category} · {article.readTime} · {article.publishedDate}
          </p>
          <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight text-[#173F35] leading-[1.1]">
            {article.title}
          </h1>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2 pb-6 border-b border-[#173F35]/12">
            <div>
              <p className="text-sm font-semibold text-[#173F35]">{article.authorName}</p>
              <p className="text-xs text-[#252C2A]/65">{article.authorQualification}</p>
            </div>

            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#173F35]/20 text-xs font-semibold text-[#173F35] hover:bg-[#173F35]/5 transition-colors cursor-pointer"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>{copied ? 'Link Copied' : 'Share Article'}</span>
            </button>
          </div>
        </header>

        <div className="my-8 rounded-3xl overflow-hidden border border-[#173F35]/10">
          <EditorialImage
            src={article.imageUrl}
            alt={article.title}
            aspectClass="aspect-[16/9]"
            priority
          />
        </div>

        <div className="bg-[#C7E8D5]/35 rounded-3xl p-7 border border-[#173F35]/10 mb-10 space-y-3">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-[#173F35]">
            Clinical Key Takeaways
          </h2>
          <ul className="space-y-2.5 text-sm text-[#252C2A]/85">
            {article.keyTakeaways.map((point) => (
              <li key={point} className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#173F35] shrink-0 mt-1" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-6 text-base sm:text-[17px] text-[#252C2A]/85 leading-relaxed">
          {article.bodyParagraphs.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>

        {/* Consultation prompt */}
        <div className="mt-12 bg-[#173F35] text-[#FAF7EF] rounded-3xl p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-1">
            <h3 className="text-xl font-semibold">Have Questions About Your Pet?</h3>
            <p className="text-sm text-[#FAF7EF]/80">
              Schedule a tailored consultation with our veterinary team.
            </p>
          </div>
          <Link
            to="/book"
            className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-[#F2B9A5] text-[#173F35] text-sm font-semibold whitespace-nowrap shrink-0"
          >
            Book Appointment
          </Link>
        </div>

        {/* Related Articles */}
        <div className="mt-16 pt-12 border-t border-[#173F35]/12">
          <h2 className="text-2xl font-semibold text-[#173F35] mb-6">Continue Reading</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {related.map((item) => (
              <Link
                key={item.slug}
                to={`/library/${item.slug}`}
                className="bg-white rounded-3xl p-6 border border-[#173F35]/10 hover:border-[#173F35]/35 transition-colors space-y-2"
              >
                <p className="text-xs font-medium text-[#173F35]/65">
                  {item.category} · {item.readTime}
                </p>
                <h3 className="text-lg font-semibold text-[#173F35]">{item.title}</h3>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
};
