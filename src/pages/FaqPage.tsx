import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import type { FAQItem } from '../types/legal';

interface FaqPageProps {
  faqs: FAQItem[];
  onNavigate: (path: string) => void;
}

export const FaqPage: React.FC<FaqPageProps> = ({ faqs, onNavigate }) => {
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id ?? null);

  return (
    <div className="bg-[#F5F6F8] min-h-screen">
      <section className="bg-[#101F35] text-white py-14 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#B99A5B] mb-2">
            General Information
          </p>
          <h1 className="font-serif-editorial text-3xl sm:text-4xl lg:text-5xl font-semibold text-white mb-4">
            Frequently Asked Questions
          </h1>
          <p className="text-base text-slate-300 max-w-3xl leading-relaxed">
            Clarifications regarding consultation procedures, court appearances, documentation, and
            Bar Council of India compliance.
          </p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Breadcrumbs
          items={[{ label: 'Home', path: '/' }, { label: 'Frequently Asked Questions' }]}
          onNavigate={onNavigate}
        />

        <div className="bg-white border border-slate-200 divide-y divide-slate-200">
          {faqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div key={faq.id}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 hover:bg-[#F5F6F8]/60 cursor-pointer"
                >
                  <div>
                    <span className="block text-xs text-[#B99A5B] mb-1">{faq.category}</span>
                    <span className="font-serif-editorial text-lg font-medium text-[#101F35]">
                      {faq.question}
                    </span>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-[#101F35] shrink-0 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-6 text-sm text-[#343B45] leading-relaxed">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-10 bg-white border border-slate-200 p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-serif-editorial text-xl font-semibold text-[#101F35]">
              Have a Specific Procedural Query?
            </h2>
            <p className="text-xs text-[#64748B] mt-1">
              Contact our chamber intake desk to schedule an appointment.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/contact')}
            className="px-6 py-3 text-xs font-semibold bg-[#101F35] text-white hover:bg-[#202A35] shrink-0 cursor-pointer"
          >
            Contact Chambers
          </button>
        </div>
      </div>
    </div>
  );
};
