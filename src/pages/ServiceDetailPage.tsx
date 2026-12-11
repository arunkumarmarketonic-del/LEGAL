import React, { useState } from 'react';
import { ArrowRight, BookOpen, ChevronDown, ListChecks, Mail, Phone } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { EnquiryForm } from '../components/EnquiryForm';
import { SafeImage } from '../components/SafeImage';
import type { FirmSettings, LegalService, ServiceCategory } from '../types/legal';

interface ServiceDetailPageProps {
  service: LegalService;
  categories: ServiceCategory[];
  allServices: LegalService[];
  settings: FirmSettings;
  onNavigate: (path: string) => void;
  onSelectCategory: (categoryId: string) => void;
}

export const ServiceDetailPage: React.FC<ServiceDetailPageProps> = ({
  service,
  categories,
  allServices,
  settings,
  onNavigate,
  onSelectCategory,
}) => {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const category = categories.find((c) => c.id === service.categoryId);

  const relatedServices = allServices
    .filter(
      (s) =>
        s.id !== service.id &&
        (service.relatedServiceIds.includes(s.id) || s.categoryId === service.categoryId)
    )
    .slice(0, 3);

  return (
    <div className="bg-white min-h-screen">
      {/* Header Banner */}
      <section className="bg-[#101F35] text-white py-14 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <button
              type="button"
              onClick={() => onSelectCategory(service.categoryId)}
              className="text-xs font-semibold uppercase tracking-widest text-[#B99A5B] hover:underline mb-3 inline-block cursor-pointer"
            >
              {category?.name ?? 'Legal Service'}
            </button>
            <h1 className="font-serif-editorial text-3xl sm:text-4xl lg:text-5xl font-semibold text-white mb-4">
              {service.title}
            </h1>
            <p className="text-base text-slate-300 leading-relaxed">{service.shortDescription}</p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Breadcrumbs
          items={[
            { label: 'Home', path: '/' },
            { label: 'Legal Services', path: '/services' },
            { label: service.title },
          ]}
          onNavigate={onNavigate}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Main Legal Content */}
          <div className="lg:col-span-8 space-y-10">
            <div className="aspect-[16/9] border border-slate-200 overflow-hidden bg-[#F5F6F8]">
              <SafeImage
                src={service.featuredImage}
                alt={service.title}
                className="w-full h-full object-cover"
              />
            </div>

            <section>
              <h2 className="font-serif-editorial text-2xl font-semibold text-[#101F35] mb-3">
                Introduction &amp; Scope
              </h2>
              <p className="text-base text-[#343B45] leading-relaxed">{service.introduction}</p>
            </section>

            <section className="pt-6 border-t border-slate-200">
              <h2 className="font-serif-editorial text-2xl font-semibold text-[#101F35] mb-3">
                Detailed Practice Information
              </h2>
              <p className="text-base text-[#343B45] leading-relaxed">{service.detailedInfo}</p>
            </section>

            {/* Statutory Provisions */}
            {service.relevantLegalInfo.length > 0 && (
              <section className="bg-[#F5F6F8] border border-slate-200 p-6 sm:p-8">
                <div className="flex items-center gap-2.5 mb-4">
                  <BookOpen className="w-5 h-5 text-[#B99A5B]" />
                  <h2 className="font-serif-editorial text-xl font-semibold text-[#101F35]">
                    Relevant Statutory Framework &amp; Provisions
                  </h2>
                </div>
                <ul className="space-y-2.5 text-sm text-[#343B45]">
                  {service.relevantLegalInfo.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="text-[#B99A5B] font-semibold">—</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Procedural Outline */}
            {service.proceduralOutline.length > 0 && (
              <section className="border border-slate-200 p-6 sm:p-8">
                <div className="flex items-center gap-2.5 mb-4">
                  <ListChecks className="w-5 h-5 text-[#B99A5B]" />
                  <h2 className="font-serif-editorial text-xl font-semibold text-[#101F35]">
                    Typical Procedural Stages
                  </h2>
                </div>
                <ol className="space-y-3 text-sm text-[#343B45]">
                  {service.proceduralOutline.map((step, i) => (
                    <li key={step} className="flex items-start gap-3">
                      <span className="font-mono-tabular text-xs font-semibold text-[#B99A5B] mt-0.5">
                        {String(i + 1).padStart(2, '0')}.
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </section>
            )}

            {/* Service FAQs */}
            {service.faqs.length > 0 && (
              <section className="pt-4">
                <h2 className="font-serif-editorial text-2xl font-semibold text-[#101F35] mb-4">
                  Frequently Asked Questions
                </h2>
                <div className="border border-slate-200 divide-y divide-slate-200">
                  {service.faqs.map((faq, idx) => {
                    const isOpen = openFaqIdx === idx;
                    return (
                      <div key={faq.question}>
                        <button
                          type="button"
                          onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                          className="w-full text-left px-5 py-4 flex items-center justify-between gap-4 hover:bg-[#F5F6F8] cursor-pointer"
                        >
                          <span className="font-serif-editorial text-base font-medium text-[#101F35]">
                            {faq.question}
                          </span>
                          <ChevronDown
                            className={`w-4 h-4 text-[#101F35] shrink-0 transition-transform ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                        {isOpen && (
                          <div className="px-5 pb-4 text-sm text-[#343B45] leading-relaxed">
                            {faq.answer}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>
            )}

            {/* Related Services */}
            {relatedServices.length > 0 && (
              <section className="pt-8 border-t border-slate-200">
                <h2 className="font-serif-editorial text-2xl font-semibold text-[#101F35] mb-5">
                  Related Legal Services
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  {relatedServices.map((rel) => (
                    <div
                      key={rel.id}
                      className="border border-slate-200 p-5 flex flex-col justify-between bg-[#F5F6F8]"
                    >
                      <div>
                        <div className="text-xs text-[#B99A5B] mb-1.5">
                          {categories.find((c) => c.id === rel.categoryId)?.name}
                        </div>
                        <h3 className="font-serif-editorial text-base font-semibold text-[#101F35] mb-2">
                          {rel.title}
                        </h3>
                      </div>
                      <button
                        type="button"
                        onClick={() => onNavigate(`/services/${rel.slug}`)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#101F35] hover:text-[#B99A5B] mt-3 cursor-pointer"
                      >
                        <span>View Service</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Right Sidebar: Direct Chamber Contact + Enquiry */}
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
            <div className="bg-[#101F35] text-white p-6">
              <h3 className="font-serif-editorial text-xl font-semibold mb-2">
                Chamber Desk Contact
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed mb-5">
                For procedural clarifications or to schedule an appointment regarding{' '}
                {service.title}, contact our chambers:
              </p>
              <div className="space-y-3 text-xs">
                <div className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#B99A5B]" />
                  <span>{settings.phone}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#B99A5B]" />
                  <span>{settings.email}</span>
                </div>
              </div>
            </div>

            <EnquiryForm
              categories={categories}
              defaultLegalArea={category?.name || ''}
              compact
            />
          </aside>
        </div>
      </div>
    </div>
  );
};
