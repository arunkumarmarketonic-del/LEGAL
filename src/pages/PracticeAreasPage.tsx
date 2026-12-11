import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import type { PracticeArea, ServiceCategory } from '../types/legal';

interface PracticeAreasPageProps {
  practiceAreas: PracticeArea[];
  categories: ServiceCategory[];
  onNavigate: (path: string) => void;
  onSelectCategory: (categoryId: string) => void;
}

export const PracticeAreasPage: React.FC<PracticeAreasPageProps> = ({
  practiceAreas,
  categories,
  onNavigate,
  onSelectCategory,
}) => {
  return (
    <div className="bg-[#F5F6F8] min-h-screen">
      <section className="bg-[#101F35] text-white py-14 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#B99A5B] mb-2">
            Core Disciplines
          </p>
          <h1 className="font-serif-editorial text-3xl sm:text-4xl lg:text-5xl font-semibold text-white mb-4">
            Areas of Legal Practice
          </h1>
          <p className="text-base text-slate-300 max-w-3xl leading-relaxed">
            Our chambers organize litigation, regulatory advisory, and documentation work across
            six core legal practice groups encompassing 18 specialized service categories.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Breadcrumbs
          items={[{ label: 'Home', path: '/' }, { label: 'Practice Areas' }]}
          onNavigate={onNavigate}
        />

        <div className="space-y-8 mb-16">
          {practiceAreas.map((pa, idx) => {
            const linkedCats = categories.filter((c) => pa.categoryIds.includes(c.id));
            return (
              <section
                key={pa.id}
                className="bg-white border border-slate-200 p-7 sm:p-9 grid grid-cols-1 lg:grid-cols-12 gap-8"
              >
                <div className="lg:col-span-7">
                  <div className="text-xs font-mono-tabular text-[#B99A5B] mb-2">
                    {String(idx + 1).padStart(2, '0')}. Practice Area
                  </div>
                  <h2 className="font-serif-editorial text-2xl sm:text-3xl font-semibold text-[#101F35] mb-3">
                    {pa.title}
                  </h2>
                  <p className="text-base text-[#343B45] leading-relaxed mb-5">{pa.summary}</p>
                  <div className="flex flex-wrap gap-2">
                    {linkedCats.map((cat) => (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => onSelectCategory(cat.id)}
                        className="px-3.5 py-2 text-xs font-medium bg-[#F5F6F8] border border-slate-200 text-[#101F35] hover:border-[#101F35] transition-colors cursor-pointer"
                      >
                        {cat.name} →
                      </button>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-5 bg-[#F5F6F8] border border-slate-200 p-6 flex flex-col justify-between">
                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-[#101F35] mb-3">
                      Key Matters Handled
                    </h3>
                    <ul className="space-y-2 text-sm text-[#343B45]">
                      {pa.keyFocus.map((item) => (
                        <li key={item}>— {item}</li>
                      ))}
                    </ul>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectCategory(pa.categoryIds[0] || 'all')}
                    className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-[#101F35] hover:text-[#B99A5B] transition-colors cursor-pointer"
                  >
                    <span>Browse Directory Services</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </section>
            );
          })}
        </div>

        {/* All 18 Categories Index */}
        <section className="bg-white border border-slate-200 p-8">
          <h2 className="font-serif-editorial text-2xl font-semibold text-[#101F35] mb-6">
            Complete 18-Category Index
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {categories.map((cat, idx) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(cat.id)}
                className="text-left p-4 border border-slate-200 hover:border-[#101F35] transition-colors cursor-pointer"
              >
                <div className="text-xs font-mono-tabular text-[#B99A5B] mb-1">
                  {String(idx + 1).padStart(2, '0')}
                </div>
                <div className="font-serif-editorial text-base font-semibold text-[#101F35]">
                  {cat.name}
                </div>
                <div className="text-xs text-[#64748B] mt-1">{cat.description}</div>
              </button>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
