import React, { useMemo, useState } from 'react';
import { ArrowRight, BookOpen, Landmark, ListChecks, Search } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SafeImage } from '../components/SafeImage';
import type { CaseStudy } from '../types/legal';

interface CaseStudiesPageProps {
  caseStudies: CaseStudy[];
  activeSlug?: string;
  onNavigate: (path: string) => void;
}

export const CaseStudiesPage: React.FC<CaseStudiesPageProps> = ({
  caseStudies,
  activeSlug,
  onNavigate,
}) => {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const activeCase = activeSlug
    ? caseStudies.find((c) => c.slug === activeSlug)
    : undefined;

  const categories = useMemo(() => {
    const set = new Set(caseStudies.map((c) => c.category));
    return ['All', ...Array.from(set)];
  }, [caseStudies]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return caseStudies.filter((item) => {
      const catMatch = selectedCategory === 'All' || item.category === selectedCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.forum.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      );
    });
  }, [caseStudies, query, selectedCategory]);

  if (activeCase) {
    const related = caseStudies.filter((c) => c.id !== activeCase.id).slice(0, 3);
    return (
      <div className="bg-white min-h-screen">
        <section className="bg-[#101F35] text-white py-14 border-b border-slate-800">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#B99A5B] mb-3">
              <span>{activeCase.category}</span>
              <span aria-hidden="true">·</span>
              <span>{activeCase.forum}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono-tabular">{activeCase.year}</span>
            </div>
            <h1 className="font-serif-editorial text-3xl sm:text-4xl font-semibold text-white mb-4">
              {activeCase.title}
            </h1>
            <p className="text-base text-slate-300 leading-relaxed">{activeCase.summary}</p>
          </div>
        </section>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <Breadcrumbs
            items={[
              { label: 'Home', path: '/' },
              { label: 'Case Studies', path: '/case-studies' },
              { label: activeCase.title },
            ]}
            onNavigate={onNavigate}
          />

          <div className="aspect-[16/9] border border-slate-200 overflow-hidden mb-8 bg-[#F5F6F8]">
            <SafeImage
              src={activeCase.featuredImage}
              alt={activeCase.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="space-y-8">
            <section>
              <h2 className="font-serif-editorial text-2xl font-semibold text-[#101F35] mb-3">
                Factual Background &amp; Legal Issue
              </h2>
              <p className="text-base text-[#343B45] leading-relaxed">{activeCase.legalIssue}</p>
            </section>

            {activeCase.proceduralApproach.length > 0 && (
              <section className="border border-slate-200 p-6 sm:p-8 bg-[#F5F6F8]">
                <div className="flex items-center gap-2.5 mb-4">
                  <ListChecks className="w-5 h-5 text-[#B99A5B]" />
                  <h2 className="font-serif-editorial text-xl font-semibold text-[#101F35]">
                    Procedural Approach &amp; Steps Undertaken
                  </h2>
                </div>
                <ol className="space-y-3 text-sm text-[#343B45]">
                  {activeCase.proceduralApproach.map((step, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span className="font-mono-tabular text-xs font-semibold text-[#B99A5B] mt-0.5">
                        {String(idx + 1).padStart(2, '0')}.
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </section>
            )}

            <section className="border border-slate-200 p-6 sm:p-8 bg-white">
              <div className="flex items-center gap-2.5 mb-3">
                <Landmark className="w-5 h-5 text-[#B99A5B]" />
                <h2 className="font-serif-editorial text-xl font-semibold text-[#101F35]">
                  Procedural Resolution Summary
                </h2>
              </div>
              <p className="text-sm text-[#343B45] leading-relaxed">{activeCase.outcomeNote}</p>
            </section>

            {activeCase.statutesReferenced.length > 0 && (
              <section className="bg-[#F5F6F8] border border-slate-200 p-6">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#101F35] mb-3">
                  <BookOpen className="w-4 h-4 text-[#B99A5B]" />
                  <span>Statutes &amp; Provisions Involved</span>
                </div>
                <ul className="space-y-1.5 text-xs text-[#343B45]">
                  {activeCase.statutesReferenced.map((st) => (
                    <li key={st}>— {st}</li>
                  ))}
                </ul>
              </section>
            )}

            <div className="p-5 border border-slate-200 text-xs text-[#64748B] leading-relaxed">
              <strong className="text-[#101F35]">Bar Council of India Rule 36 Note:</strong> This
              case study is an anonymized procedural summary published solely for informational
              awareness of statutory process. Party names are omitted for confidentiality, and prior
              procedural outcomes do not guarantee results in any other matter.
            </div>
          </div>

          {related.length > 0 && (
            <section className="mt-14 pt-10 border-t border-slate-200">
              <h2 className="font-serif-editorial text-2xl font-semibold text-[#101F35] mb-6">
                More Representative Case Studies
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
                      onClick={() => onNavigate(`/case-studies/${rel.slug}`)}
                      className="text-xs font-semibold text-[#101F35] hover:text-[#B99A5B] text-left mt-3 cursor-pointer"
                    >
                      Read Case Brief →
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
            Anonymized Matter Briefs
          </p>
          <h1 className="font-serif-editorial text-3xl sm:text-4xl lg:text-5xl font-semibold text-white mb-4">
            About Our Case Studies
          </h1>
          <p className="text-base text-slate-300 max-w-3xl leading-relaxed">
            Illustrative, anonymized summaries of procedural strategies, statutory filings, and
            tribunal appearances handled across our core practice areas.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Breadcrumbs
          items={[{ label: 'Home', path: '/' }, { label: 'Case Studies' }]}
          onNavigate={onNavigate}
        />

        <div className="bg-white border border-slate-200 p-5 mb-6 text-xs text-[#64748B] leading-relaxed">
          <strong className="text-[#101F35]">Confidentiality &amp; Compliance Disclosure:</strong>{' '}
          All matter briefs below are anonymized in deference to client confidentiality and Bar
          Council of India Rule 36 standards. They describe procedural frameworks rather than
          promotional claims or outcome assurances.
        </div>

        {/* Filter & Search Bar */}
        <div className="bg-white border border-slate-200 p-5 mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 text-xs font-medium border transition-colors cursor-pointer ${
                  selectedCategory === cat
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
              placeholder="Search case studies..."
              className="w-full text-sm text-[#101F35] focus:outline-none"
            />
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="bg-white border border-slate-200 p-10 text-center text-sm text-[#64748B]">
            No case studies matched your filter criteria.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filtered.map((item) => (
              <article
                key={item.id}
                className="bg-white border border-slate-200 p-7 flex flex-col justify-between hover:border-[#101F35] transition-colors"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748B] mb-3">
                    <span className="text-[#B99A5B] font-medium">{item.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.forum}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono-tabular">{item.year}</span>
                  </div>
                  <h2 className="font-serif-editorial text-2xl font-semibold text-[#101F35] mb-3">
                    {item.title}
                  </h2>
                  <p className="text-sm text-[#343B45] leading-relaxed mb-5">{item.summary}</p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="text-[#64748B]">
                    {item.statutesReferenced[0] || item.forum}
                  </span>
                  <button
                    type="button"
                    onClick={() => onNavigate(`/case-studies/${item.slug}`)}
                    className="inline-flex items-center gap-1.5 font-semibold text-[#101F35] hover:text-[#B99A5B] transition-colors shrink-0 cursor-pointer"
                  >
                    <span>Read Case Study</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
