import React, { useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  Clock,
  Landmark,
  Mail,
  MapPin,
  Phone,
  Search,
} from 'lucide-react';
import { EnquiryForm } from '../components/EnquiryForm';
import { SafeImage } from '../components/SafeImage';
import type { PublicSiteData } from '../types/legal';

interface HomePageProps {
  data: PublicSiteData;
  onNavigate: (path: string) => void;
  onSelectCategory: (categoryId: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ data, onNavigate, onSelectCategory }) => {
  const {
    settings,
    categories,
    services,
    practiceAreas,
    advocates,
    jurisdictions,
    articles,
    faqs,
    caseStudies,
  } = data;

  const [serviceSearch, setServiceSearch] = useState('');
  const [activeCatId, setActiveCatId] = useState<string>('all');
  const [openFaqId, setOpenFaqId] = useState<string | null>(faqs[0]?.id ?? null);

  const filteredOverviewServices = services
    .filter((srv) => {
      const matchesCat = activeCatId === 'all' || srv.categoryId === activeCatId;
      const q = serviceSearch.trim().toLowerCase();
      const matchesQuery =
        !q ||
        srv.title.toLowerCase().includes(q) ||
        srv.shortDescription.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    })
    .slice(0, 6);

  const getCategoryName = (catId: string) =>
    categories.find((c) => c.id === catId)?.name ?? 'Legal Practice';

  return (
    <div>
      {/* 3. HERO SECTION */}
      <section className="relative bg-[#101F35] text-white overflow-hidden">
        <div className="absolute inset-0">
          <SafeImage
            src="/src/assets/images/hero_law_chambers_1796905384541.jpg"
            alt={`${settings.firmName} legal chambers and conference library`}
            loading="eager"
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#101F35] via-[#101F35]/90 to-[#101F35]/55" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="max-w-3xl">
            <p className="text-xs font-medium tracking-widest uppercase text-[#B99A5B] mb-4">
              {settings.establishedNote}
            </p>
            <h1 className="font-serif-editorial text-3xl sm:text-5xl lg:text-[54px] font-semibold leading-[1.12] text-white mb-6">
              {settings.heroTitle}
            </h1>
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl mb-9">
              {settings.heroSubtitle}
            </p>
            <div className="flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => onNavigate('/services')}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 text-sm font-semibold bg-[#B99A5B] text-[#101F35] hover:bg-[#cbb077] transition-colors cursor-pointer"
              >
                <span>Browse Legal Services Directory</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-medium text-white border border-white/30 hover:border-[#B99A5B] hover:text-[#B99A5B] transition-colors cursor-pointer"
              >
                <span>Schedule Consultation</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4. INTRODUCTION / ABOUT THE FIRM */}
      <section className="py-16 lg:py-24 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            <div className="lg:col-span-5">
              <div className="h-full min-h-[320px] border border-slate-200 overflow-hidden bg-[#F5F6F8]">
                <SafeImage
                  src="/src/assets/images/about_legal_library_1796905385183.jpg"
                  alt="Bound statutory volumes and chamber desk"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-7 flex flex-col justify-center">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#B99A5B] mb-3">
                About the Chambers
              </p>
              <h2 className="font-serif-editorial text-3xl lg:text-4xl font-semibold text-[#101F35] mb-5">
                Structured Legal Representation Grounded in Statutory Precision
              </h2>
              <p className="text-base text-[#343B45] leading-relaxed mb-4">{settings.aboutIntro}</p>
              <p className="text-sm text-[#64748B] leading-relaxed mb-8">
                {settings.aboutPhilosophy}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-slate-200">
                {settings.aboutValues.map((val) => (
                  <div key={val.title}>
                    <h3 className="font-serif-editorial text-base font-semibold text-[#101F35] mb-1.5">
                      {val.title}
                    </h3>
                    <p className="text-xs text-[#64748B] leading-relaxed">{val.description}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => onNavigate('/about')}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#101F35] hover:text-[#B99A5B] transition-colors cursor-pointer"
                >
                  <span>Read Firm Profile &amp; Values</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. AREAS OF LEGAL PRACTICE */}
      <section className="py-16 lg:py-24 bg-[#F5F6F8] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#B99A5B] mb-2">
                Core Practice Pillars
              </p>
              <h2 className="font-serif-editorial text-3xl lg:text-4xl font-semibold text-[#101F35]">
                Areas of Legal Practice
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/practice-areas')}
              className="text-sm font-semibold text-[#101F35] hover:text-[#B99A5B] transition-colors whitespace-nowrap cursor-pointer"
            >
              Explore All Practice Areas →
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {practiceAreas.map((pa, idx) => (
              <div
                key={pa.id}
                className="bg-white border border-slate-200 p-7 flex flex-col justify-between hover:border-[#101F35] transition-colors"
              >
                <div>
                  <div className="text-xs font-mono-tabular text-[#B99A5B] mb-3">
                    {String(idx + 1).padStart(2, '0')}. Practice Pillar
                  </div>
                  <h3 className="font-serif-editorial text-xl font-semibold text-[#101F35] mb-3">
                    {pa.title}
                  </h3>
                  <p className="text-sm text-[#343B45] leading-relaxed mb-5">{pa.summary}</p>
                  <ul className="space-y-1.5 text-xs text-[#64748B] border-t border-slate-100 pt-4 mb-6">
                    {pa.keyFocus.map((focus) => (
                      <li key={focus}>— {focus}</li>
                    ))}
                  </ul>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectCategory(pa.categoryIds[0] || 'all')}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#101F35] hover:text-[#B99A5B] transition-colors cursor-pointer"
                >
                  <span>View Related Services</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. LEGAL SERVICES OVERVIEW (SEARCHABLE DIRECTORY PREVIEW + 18 CATEGORIES) */}
      <section className="py-16 lg:py-24 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#B99A5B] mb-2">
                18 Practice Categories
              </p>
              <h2 className="font-serif-editorial text-3xl lg:text-4xl font-semibold text-[#101F35]">
                Legal Services Directory
              </h2>
              <p className="text-sm text-[#64748B] mt-2">
                Search by legal subject or filter by practice category to review procedural scope
                and statutory references.
              </p>
            </div>

            <div className="w-full lg:w-80">
              <div className="flex items-center gap-2 border border-slate-300 bg-white px-3.5 py-2.5">
                <Search className="w-4 h-4 text-slate-400 shrink-0" />
                <input
                  type="search"
                  value={serviceSearch}
                  onChange={(e) => setServiceSearch(e.target.value)}
                  placeholder="Filter services (e.g., Bail, RERA)..."
                  aria-label="Filter legal services"
                  className="w-full text-sm text-[#101F35] focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Interactive Category Filter Bar */}
          <div className="flex flex-wrap gap-2 pb-6 mb-8 border-b border-slate-200">
            <button
              type="button"
              onClick={() => setActiveCatId('all')}
              className={`px-3.5 py-2 text-xs font-medium border transition-colors cursor-pointer ${
                activeCatId === 'all'
                  ? 'bg-[#101F35] text-white border-[#101F35]'
                  : 'bg-[#F5F6F8] text-[#343B45] border-slate-200 hover:border-[#101F35]'
              }`}
            >
              All Categories ({services.length})
            </button>
            {categories.slice(0, 9).map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCatId(cat.id)}
                className={`px-3.5 py-2 text-xs font-medium border transition-colors cursor-pointer ${
                  activeCatId === cat.id
                    ? 'bg-[#101F35] text-white border-[#101F35]'
                    : 'bg-white text-[#343B45] border-slate-200 hover:border-[#101F35]'
                }`}
              >
                {cat.name}
              </button>
            ))}
            <button
              type="button"
              onClick={() => onNavigate('/services')}
              className="px-3.5 py-2 text-xs font-semibold text-[#101F35] border border-[#B99A5B] bg-[#B99A5B]/10 hover:bg-[#B99A5B]/20 transition-colors cursor-pointer"
            >
              All 18 Categories →
            </button>
          </div>

          {filteredOverviewServices.length === 0 ? (
            <div className="py-12 text-center border border-slate-200 bg-[#F5F6F8]">
              <p className="text-sm text-[#343B45] mb-3">
                No services matched your filter criteria.
              </p>
              <button
                type="button"
                onClick={() => {
                  setServiceSearch('');
                  setActiveCatId('all');
                }}
                className="text-xs font-semibold text-[#101F35] underline cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredOverviewServices.map((srv) => (
                <article
                  key={srv.id}
                  className="border border-slate-200 bg-white p-6 flex flex-col justify-between hover:border-[#101F35] transition-colors"
                >
                  <div>
                    <div className="text-xs text-[#B99A5B] font-medium mb-2">
                      {getCategoryName(srv.categoryId)}
                    </div>
                    <h3 className="font-serif-editorial text-xl font-semibold text-[#101F35] mb-2.5">
                      {srv.title}
                    </h3>
                    <p className="text-sm text-[#64748B] leading-relaxed mb-5">
                      {srv.shortDescription}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-xs text-slate-400">
                      {srv.relevantLegalInfo.length} statutory references
                    </span>
                    <button
                      type="button"
                      onClick={() => onNavigate(`/services/${srv.slug}`)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#101F35] hover:text-[#B99A5B] transition-colors cursor-pointer"
                    >
                      <span>View Details</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}

          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => onNavigate('/services')}
              className="px-7 py-3 text-sm font-semibold bg-[#101F35] text-white hover:bg-[#202A35] transition-colors cursor-pointer"
            >
              Explore Complete Directory ({categories.length} Categories · {services.length} Services)
            </button>
          </div>
        </div>
      </section>

      {/* 6B. ABOUT OUR CASE STUDIES (REPRESENTATIVE MATTERS) */}
      <section className="py-16 lg:py-24 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#B99A5B] mb-2">
                Representative Matters
              </p>
              <h2 className="font-serif-editorial text-3xl lg:text-4xl font-semibold text-[#101F35]">
                About Our Case Studies
              </h2>
              <p className="text-xs text-[#64748B] mt-2">
                Anonymized procedural briefs illustrating litigation strategy and statutory steps.
                No guarantees of outcome are implied.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/case-studies')}
              className="text-sm font-semibold text-[#101F35] hover:text-[#B99A5B] transition-colors whitespace-nowrap cursor-pointer"
            >
              View All Case Studies →
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {caseStudies.slice(0, 4).map((cs) => (
              <article
                key={cs.id}
                className="border border-slate-200 bg-[#F5F6F8] p-7 flex flex-col justify-between hover:border-[#101F35] transition-colors"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748B] mb-2.5">
                    <span className="text-[#B99A5B] font-medium">{cs.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{cs.forum}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono-tabular">{cs.year}</span>
                  </div>
                  <h3 className="font-serif-editorial text-xl font-semibold text-[#101F35] mb-2.5">
                    {cs.title}
                  </h3>
                  <p className="text-sm text-[#343B45] leading-relaxed mb-5">{cs.summary}</p>
                </div>
                <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
                  <span className="text-xs text-[#64748B]">
                    {cs.statutesReferenced[0] || cs.forum}
                  </span>
                  <button
                    type="button"
                    onClick={() => onNavigate(`/case-studies/${cs.slug}`)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#101F35] hover:text-[#B99A5B] transition-colors shrink-0 cursor-pointer"
                  >
                    <span>Read Case Brief</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. MEET OUR ADVOCATES / LEGAL PROFESSIONALS */}
      <section className="py-16 lg:py-24 bg-[#F5F6F8] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#B99A5B] mb-2">
                Counsel Directory
              </p>
              <h2 className="font-serif-editorial text-3xl lg:text-4xl font-semibold text-[#101F35]">
                Meet Our Advocates
              </h2>
              <p className="text-xs text-[#64748B] mt-2">
                Factual academic, enrolment, and practice particulars subject to periodic chamber
                verification.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/team')}
              className="text-sm font-semibold text-[#101F35] hover:text-[#B99A5B] transition-colors whitespace-nowrap cursor-pointer"
            >
              View Full Counsel Profiles →
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {advocates.map((adv) => (
              <article key={adv.id} className="bg-white border border-slate-200 flex flex-col">
                <div className="aspect-[3/4] overflow-hidden bg-[#101F35]">
                  <SafeImage
                    src={adv.photoUrl}
                    alt={`${adv.name} — ${adv.designation}`}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-serif-editorial text-xl font-semibold text-[#101F35]">
                      {adv.name}
                    </h3>
                    <p className="text-xs font-medium text-[#B99A5B] mt-1">{adv.designation}</p>
                    <p className="text-xs text-[#64748B] mt-2">{adv.qualifications}</p>
                    <p className="text-xs font-mono-tabular text-[#343B45] mt-1.5">
                      {adv.barCouncilState} · {adv.barEnrolmentNumber}
                    </p>
                    <p className="text-sm text-[#343B45] leading-relaxed mt-4 line-clamp-3">
                      {adv.profileBio}
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-slate-100 text-xs text-[#64748B]">
                    {adv.practiceAreas.join(' · ')}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. COURTS AND JURISDICTIONS */}
      <section className="py-16 lg:py-24 bg-[#101F35] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-12">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#B99A5B] mb-2">
                Appearances &amp; Forums
              </p>
              <h2 className="font-serif-editorial text-3xl lg:text-4xl font-semibold text-white mb-4">
                Courts and Jurisdictions
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                Our counsel regularly appear before appellate courts, original trial courts, and
                specialized statutory tribunals across India.
              </p>
            </div>
            <div className="lg:col-span-6">
              <div className="aspect-[16/9] border border-white/15 overflow-hidden">
                <SafeImage
                  src="/src/assets/images/courthouse_architecture_1796905387040.jpg"
                  alt="Indian High Court sandstone colonnade"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {jurisdictions.map((jur) => (
              <div
                key={jur.id}
                className="bg-[#202A35] border border-white/10 p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#B99A5B] mb-2">
                    <Landmark className="w-3.5 h-3.5" />
                    <span>{jur.tier}</span>
                  </div>
                  <h3 className="font-serif-editorial text-lg font-semibold text-white mb-2">
                    {jur.name}
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed mb-4">{jur.scope}</p>
                </div>
                <div className="text-xs text-slate-400 pt-3 border-t border-white/10">
                  {jur.location}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. LEGAL RESOURCES / ARTICLES */}
      <section className="py-16 lg:py-24 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#B99A5B] mb-2">
                Publications &amp; Notes
              </p>
              <h2 className="font-serif-editorial text-3xl lg:text-4xl font-semibold text-[#101F35]">
                Legal Resources &amp; Statutory Notes
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/resources')}
              className="text-sm font-semibold text-[#101F35] hover:text-[#B99A5B] transition-colors whitespace-nowrap cursor-pointer"
            >
              Read All Articles →
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {articles.slice(0, 4).map((art) => (
              <article
                key={art.id}
                className="border border-slate-200 p-7 bg-white flex flex-col justify-between hover:border-[#101F35] transition-colors"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748B] mb-3">
                    <span className="text-[#B99A5B] font-medium">{art.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono-tabular">{art.publishedAt}</span>
                    <span aria-hidden="true">·</span>
                    <span>{art.readingTime}</span>
                  </div>
                  <h3 className="font-serif-editorial text-xl font-semibold text-[#101F35] mb-3">
                    {art.title}
                  </h3>
                  <p className="text-sm text-[#343B45] leading-relaxed mb-5">{art.summary}</p>
                </div>
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="text-[#64748B]">By {art.authorName}</span>
                  <button
                    type="button"
                    onClick={() => onNavigate(`/resources/${art.slug}`)}
                    className="font-semibold text-[#101F35] hover:text-[#B99A5B] transition-colors cursor-pointer"
                  >
                    Read Note →
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 10. FREQUENTLY ASKED QUESTIONS */}
      <section className="py-16 lg:py-24 bg-[#F5F6F8] border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#B99A5B] mb-2">
              Procedural Guidance
            </p>
            <h2 className="font-serif-editorial text-3xl lg:text-4xl font-semibold text-[#101F35]">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="bg-white border border-slate-200 divide-y divide-slate-200">
            {faqs.slice(0, 6).map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                    className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 hover:bg-[#F5F6F8]/60 transition-colors cursor-pointer"
                  >
                    <div>
                      <span className="block text-xs text-[#B99A5B] mb-1">{faq.category}</span>
                      <span className="font-serif-editorial text-base sm:text-lg font-medium text-[#101F35]">
                        {faq.question}
                      </span>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-[#101F35] shrink-0 transition-transform duration-150 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm text-[#343B45] leading-relaxed">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-8 text-center">
            <button
              type="button"
              onClick={() => onNavigate('/faq')}
              className="text-sm font-semibold text-[#101F35] hover:text-[#B99A5B] transition-colors cursor-pointer"
            >
              View All Frequently Asked Questions →
            </button>
          </div>
        </div>
      </section>

      {/* 11. OFFICE LOCATION AND CONTACT INFORMATION */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[#B99A5B] mb-2">
                  Chambers Location
                </p>
                <h2 className="font-serif-editorial text-3xl font-semibold text-[#101F35] mb-3">
                  Office Address &amp; Consultation Hours
                </h2>
                <p className="text-sm text-[#64748B] leading-relaxed">
                  Appointments are scheduled strictly upon prior conflict verification. Walk-in
                  consultations are subject to counsel availability.
                </p>
              </div>

              <div className="border border-slate-200 bg-[#F5F6F8] p-6 space-y-4 text-sm text-[#343B45]">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#B99A5B] shrink-0 mt-1" />
                  <div>
                    <div className="font-semibold text-[#101F35]">Principal Chambers</div>
                    <div>
                      {settings.officeAddress}, {settings.city}, {settings.state}{' '}
                      {settings.postalCode}
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#B99A5B] shrink-0 mt-1" />
                  <div>
                    <div className="font-semibold text-[#101F35]">Telephone</div>
                    <div>{settings.phone}</div>
                    {settings.secondaryPhone && (
                      <div className="text-xs text-[#64748B]">{settings.secondaryPhone}</div>
                    )}
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#B99A5B] shrink-0 mt-1" />
                  <div>
                    <div className="font-semibold text-[#101F35]">Electronic Mail</div>
                    <div>{settings.email}</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#B99A5B] shrink-0 mt-1" />
                  <div>
                    <div className="font-semibold text-[#101F35]">Office Timings</div>
                    <div>{settings.officeHours}</div>
                  </div>
                </div>
              </div>

              <div className="border border-slate-200 overflow-hidden h-56 bg-[#F5F6F8]">
                <iframe
                  title="Vidhi Chambers Office Location Map"
                  src={`https://maps.google.com/maps?q=${encodeURIComponent(
                    settings.mapEmbedQuery
                  )}&t=&z=14&ie=UTF8&iwloc=&output=embed`}
                  className="w-full h-full border-0"
                  loading="lazy"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <EnquiryForm categories={categories} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
