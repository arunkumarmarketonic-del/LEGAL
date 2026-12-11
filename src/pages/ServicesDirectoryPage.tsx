import React, { useMemo, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import type { LegalService, ServiceCategory } from '../types/legal';

interface ServicesDirectoryPageProps {
  categories: ServiceCategory[];
  services: LegalService[];
  selectedCategoryId: string;
  onSelectCategoryId: (id: string) => void;
  onNavigate: (path: string) => void;
}

export const ServicesDirectoryPage: React.FC<ServicesDirectoryPageProps> = ({
  categories,
  services,
  selectedCategoryId,
  onSelectCategoryId,
  onNavigate,
}) => {
  const [query, setQuery] = useState('');

  const filteredServices = useMemo(() => {
    const q = query.trim().toLowerCase();
    return services.filter((srv) => {
      const catMatch = selectedCategoryId === 'all' || srv.categoryId === selectedCategoryId;
      if (!catMatch) return false;
      if (!q) return true;
      const catName = categories.find((c) => c.id === srv.categoryId)?.name.toLowerCase() ?? '';
      return (
        srv.title.toLowerCase().includes(q) ||
        srv.shortDescription.toLowerCase().includes(q) ||
        srv.introduction.toLowerCase().includes(q) ||
        catName.includes(q) ||
        srv.relevantLegalInfo.some((r) => r.toLowerCase().includes(q))
      );
    });
  }, [services, categories, selectedCategoryId, query]);

  const activeCategory = categories.find((c) => c.id === selectedCategoryId);

  const countByCategory = useMemo(() => {
    const map: Record<string, number> = {};
    for (const s of services) {
      map[s.categoryId] = (map[s.categoryId] || 0) + 1;
    }
    return map;
  }, [services]);

  return (
    <div className="bg-[#F5F6F8] min-h-screen">
      {/* Header Banner */}
      <section className="bg-[#101F35] text-white py-14 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#B99A5B] mb-2">
            Practice Index · {categories.length} Categories
          </p>
          <h1 className="font-serif-editorial text-3xl sm:text-4xl lg:text-5xl font-semibold text-white mb-4">
            Legal Services Directory
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
            Browse our structured index of legal representation, regulatory compliance, and
            documentation services across 18 practice categories.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Breadcrumbs
          items={[{ label: 'Home', path: '/' }, { label: 'Legal Services' }]}
          onNavigate={onNavigate}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Category Sidebar */}
          <aside className="lg:col-span-4 bg-white border border-slate-200 p-5">
            <h2 className="font-serif-editorial text-lg font-semibold text-[#101F35] pb-3 mb-3 border-b border-slate-200">
              Service Categories (18)
            </h2>
            <div className="space-y-1 max-h-[620px] overflow-y-auto pr-1">
              <button
                type="button"
                onClick={() => onSelectCategoryId('all')}
                className={`w-full text-left px-3 py-2 text-xs font-medium flex items-center justify-between transition-colors cursor-pointer ${
                  selectedCategoryId === 'all'
                    ? 'bg-[#101F35] text-white'
                    : 'text-[#343B45] hover:bg-[#F5F6F8]'
                }`}
              >
                <span>All Practice Categories</span>
                <span className="font-mono-tabular opacity-80">{services.length}</span>
              </button>

              {categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => onSelectCategoryId(cat.id)}
                  className={`w-full text-left px-3 py-2 text-xs font-medium flex items-center justify-between transition-colors cursor-pointer ${
                    selectedCategoryId === cat.id
                      ? 'bg-[#101F35] text-white'
                      : 'text-[#343B45] hover:bg-[#F5F6F8]'
                  }`}
                >
                  <span className="truncate pr-2">{cat.name}</span>
                  <span className="font-mono-tabular opacity-75 shrink-0">
                    {countByCategory[cat.id] || 0}
                  </span>
                </button>
              ))}
            </div>
          </aside>

          {/* Right Directory Listing */}
          <div className="lg:col-span-8">
            {/* Search & Status Bar */}
            <div className="bg-white border border-slate-200 p-5 mb-6">
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="flex-1 flex items-center gap-2.5 border border-slate-300 px-3.5 py-2.5 bg-white">
                  <Search className="w-4 h-4 text-slate-400 shrink-0" />
                  <input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search by service title, statute (e.g., Section 138, RERA, Article 226)..."
                    aria-label="Search legal services directory"
                    className="w-full text-sm text-[#101F35] focus:outline-none"
                  />
                  {query && (
                    <button
                      type="button"
                      onClick={() => setQuery('')}
                      aria-label="Clear search"
                      className="text-slate-400 hover:text-[#101F35] cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[#64748B]">
                <div>
                  Showing <strong className="text-[#101F35]">{filteredServices.length}</strong>{' '}
                  {filteredServices.length === 1 ? 'service' : 'services'}
                  {activeCategory ? ` in ${activeCategory.name}` : ' across all categories'}
                </div>
                {(selectedCategoryId !== 'all' || query) && (
                  <button
                    type="button"
                    onClick={() => {
                      onSelectCategoryId('all');
                      setQuery('');
                    }}
                    className="text-[#101F35] font-medium underline underline-offset-4 cursor-pointer"
                  >
                    Clear All Filters
                  </button>
                )}
              </div>

              {activeCategory && (
                <p className="mt-3 pt-3 border-t border-slate-100 text-xs text-[#343B45]">
                  {activeCategory.description}
                </p>
              )}
            </div>

            {/* Cards Grid */}
            {filteredServices.length === 0 ? (
              <div className="bg-white border border-slate-200 p-10 text-center">
                <p className="text-sm text-[#343B45] mb-3">
                  No legal service entries matched your current search or category selection.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    onSelectCategoryId('all');
                    setQuery('');
                  }}
                  className="px-5 py-2 text-xs font-semibold bg-[#101F35] text-white cursor-pointer"
                >
                  Show All Services
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredServices.map((srv) => {
                  const catName =
                    categories.find((c) => c.id === srv.categoryId)?.name ?? 'Legal Practice';
                  return (
                    <article
                      key={srv.id}
                      className="bg-white border border-slate-200 p-6 flex flex-col justify-between hover:border-[#101F35] transition-colors"
                    >
                      <div>
                        <div className="text-xs font-medium text-[#B99A5B] mb-2">{catName}</div>
                        <h3 className="font-serif-editorial text-xl font-semibold text-[#101F35] mb-2.5">
                          {srv.title}
                        </h3>
                        <p className="text-sm text-[#343B45] leading-relaxed mb-4">
                          {srv.shortDescription}
                        </p>
                        {srv.relevantLegalInfo.length > 0 && (
                          <div className="text-xs text-[#64748B] mb-5">
                            Primary Statute: {srv.relevantLegalInfo[0]}
                          </div>
                        )}
                      </div>

                      <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                        <button
                          type="button"
                          onClick={() => onNavigate(`/services/${srv.slug}`)}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#101F35] hover:text-[#B99A5B] transition-colors cursor-pointer"
                        >
                          <span>Read Service Overview</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
