import React, { useMemo, useState } from 'react';
import { ArrowRight, BookOpen, Search } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SafeImage } from '../components/SafeImage';
import type { LegalArticle } from '../types/legal';

interface ResourcesPageProps {
  articles: LegalArticle[];
  activeSlug?: string;
  onNavigate: (path: string) => void;
}

export const ResourcesPage: React.FC<ResourcesPageProps> = ({
  articles,
  activeSlug,
  onNavigate,
}) => {
  const [query, setQuery] = useState('');
  const [selectedCat, setSelectedCat] = useState('All');

  const activeArticle = activeSlug ? articles.find((a) => a.slug === activeSlug) : undefined;

  const articleCategories = useMemo(() => {
    const set = new Set(articles.map((a) => a.category));
    return ['All', ...Array.from(set)];
  }, [articles]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter((art) => {
      const catOk = selectedCat === 'All' || art.category === selectedCat;
      if (!catOk) return false;
      if (!q) return true;
      return (
        art.title.toLowerCase().includes(q) ||
        art.summary.toLowerCase().includes(q) ||
        art.category.toLowerCase().includes(q)
      );
    });
  }, [articles, query, selectedCat]);

  if (activeArticle) {
    const related = articles.filter((a) => a.id !== activeArticle.id).slice(0, 3);
    return (
      <div className="bg-white min-h-screen">
        <section className="bg-[#101F35] text-white py-14 border-b border-slate-800">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#B99A5B] mb-3">
              <span>{activeArticle.category}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono-tabular">{activeArticle.publishedAt}</span>
              <span aria-hidden="true">·</span>
              <span>{activeArticle.readingTime}</span>
            </div>
            <h1 className="font-serif-editorial text-3xl sm:text-4xl font-semibold text-white mb-4">
              {activeArticle.title}
            </h1>
            <p className="text-sm text-slate-300">By {activeArticle.authorName}</p>
          </div>
        </section>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <Breadcrumbs
            items={[
              { label: 'Home', path: '/' },
              { label: 'Legal Resources', path: '/resources' },
              { label: activeArticle.title },
            ]}
            onNavigate={onNavigate}
          />

          <div className="aspect-[16/9] border border-slate-200 overflow-hidden mb-8 bg-[#F5F6F8]">
            <SafeImage
              src={activeArticle.featuredImage}
              alt={activeArticle.title}
              className="w-full h-full object-cover"
            />
          </div>

          <article className="max-w-prose space-y-5 text-base text-[#343B45] leading-relaxed">
            <p className="text-lg font-medium text-[#101F35] leading-relaxed">
              {activeArticle.summary}
            </p>
            <hr className="border-slate-200 my-6" />
            {activeArticle.content.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </article>

          {activeArticle.statutesReferenced.length > 0 && (
            <div className="mt-10 bg-[#F5F6F8] border border-slate-200 p-6">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#101F35] mb-3">
                <BookOpen className="w-4 h-4 text-[#B99A5B]" />
                <span>Statutes &amp; Authorities Referenced</span>
              </div>
              <ul className="space-y-1.5 text-xs text-[#343B45]">
                {activeArticle.statutesReferenced.map((st) => (
                  <li key={st}>— {st}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-8 p-5 border border-slate-200 text-xs text-[#64748B]">
            <strong>Informational Note:</strong> This legal note is published solely for general
            statutory awareness and does not constitute formal legal advice on specific facts.
          </div>

          {related.length > 0 && (
            <section className="mt-14 pt-10 border-t border-slate-200">
              <h2 className="font-serif-editorial text-2xl font-semibold text-[#101F35] mb-6">
                Related Legal Notes
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {related.map((rel) => (
                  <div
                    key={rel.id}
                    className="border border-slate-200 p-5 bg-[#F5F6F8] flex flex-col justify-between"
                  >
                    <div>
                      <div className="text-xs text-[#B99A5B] mb-1.5">{rel.category}</div>
                      <h3 className="font-serif-editorial text-base font-semibold text-[#101F35] mb-2">
                        {rel.title}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => onNavigate(`/resources/${rel.slug}`)}
                      className="text-xs font-semibold text-[#101F35] hover:text-[#B99A5B] text-left mt-3 cursor-pointer"
                    >
                      Read Note →
                    </button>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#F5F6F8] min-h-screen">
      <section className="bg-[#101F35] text-white py-14 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#B99A5B] mb-2">
            Research &amp; Statutory Commentary
          </p>
          <h1 className="font-serif-editorial text-3xl sm:text-4xl lg:text-5xl font-semibold text-white mb-4">
            Legal Resources &amp; Articles
          </h1>
          <p className="text-base text-slate-300 max-w-3xl leading-relaxed">
            Informational notes on Indian statutes, procedural timelines, and tribunal processes
            authored by chamber counsel.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Breadcrumbs
          items={[{ label: 'Home', path: '/' }, { label: 'Legal Resources' }]}
          onNavigate={onNavigate}
        />

        {/* Filter & Search Bar */}
        <div className="bg-white border border-slate-200 p-5 mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {articleCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCat(cat)}
                className={`px-3.5 py-2 text-xs font-medium border transition-colors cursor-pointer ${
                  selectedCat === cat
                    ? 'bg-[#101F35] text-white border-[#101F35]'
                    : 'bg-[#F5F6F8] text-[#343B45] border-slate-200 hover:border-[#101F35]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="w-full md:w-72 flex items-center gap-2 border border-slate-300 px-3 py-2 bg-white">
            <Search className="w-4 h-4 text-slate-400 shrink-0" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search articles..."
              className="w-full text-sm text-[#101F35] focus:outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filtered.map((art) => (
            <article
              key={art.id}
              className="bg-white border border-slate-200 flex flex-col justify-between"
            >
              <div>
                <div className="aspect-[16/9] overflow-hidden bg-[#101F35]">
                  <SafeImage
                    src={art.featuredImage}
                    alt={art.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-7">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748B] mb-3">
                    <span className="text-[#B99A5B] font-medium">{art.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono-tabular">{art.publishedAt}</span>
                    <span aria-hidden="true">·</span>
                    <span>{art.readingTime}</span>
                  </div>
                  <h2 className="font-serif-editorial text-2xl font-semibold text-[#101F35] mb-3">
                    {art.title}
                  </h2>
                  <p className="text-sm text-[#343B45] leading-relaxed">{art.summary}</p>
                </div>
              </div>

              <div className="px-7 pb-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                <span className="text-[#64748B]">By {art.authorName}</span>
                <button
                  type="button"
                  onClick={() => onNavigate(`/resources/${art.slug}`)}
                  className="inline-flex items-center gap-1.5 font-semibold text-[#101F35] hover:text-[#B99A5B] transition-colors cursor-pointer"
                >
                  <span>Read Full Note</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};
