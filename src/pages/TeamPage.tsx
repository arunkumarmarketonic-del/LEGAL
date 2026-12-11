import React from 'react';
import { GraduationCap, Landmark, Mail, Scale } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SafeImage } from '../components/SafeImage';
import type { AdvocateProfile } from '../types/legal';

interface TeamPageProps {
  advocates: AdvocateProfile[];
  onNavigate: (path: string) => void;
}

export const TeamPage: React.FC<TeamPageProps> = ({ advocates, onNavigate }) => {
  return (
    <div className="bg-[#F5F6F8] min-h-screen">
      <section className="bg-[#101F35] text-white py-14 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#B99A5B] mb-2">
            Counsel &amp; Legal Professionals
          </p>
          <h1 className="font-serif-editorial text-3xl sm:text-4xl lg:text-5xl font-semibold text-white mb-4">
            Our Advocates
          </h1>
          <p className="text-base text-slate-300 max-w-3xl leading-relaxed">
            Factual particulars of advocates associated with the chambers, published for client
            reference in accordance with Bar Council of India norms.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Breadcrumbs
          items={[{ label: 'Home', path: '/' }, { label: 'Our Advocates' }]}
          onNavigate={onNavigate}
        />

        <div className="bg-white border border-slate-200 p-5 mb-8 text-xs text-[#64748B] leading-relaxed">
          <strong className="text-[#101F35]">Verification Notice:</strong> Educational
          qualifications, State Bar Council enrolment numbers, and courts of appearance are
          maintained via the Chambers CMS and require chamber verification prior to official
          publication. No rankings, awards, or superiority claims are published.
        </div>

        <div className="space-y-8">
          {advocates.map((adv) => (
            <article
              key={adv.id}
              className="bg-white border border-slate-200 grid grid-cols-1 lg:grid-cols-12 overflow-hidden"
            >
              <div className="lg:col-span-4 aspect-[3/4] lg:aspect-auto bg-[#101F35]">
                <SafeImage
                  src={adv.photoUrl}
                  alt={`${adv.name} — ${adv.designation}`}
                  className="w-full h-full object-cover object-top"
                />
              </div>

              <div className="lg:col-span-8 p-7 sm:p-9 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 mb-5 border-b border-slate-200">
                    <div>
                      <h2 className="font-serif-editorial text-2xl sm:text-3xl font-semibold text-[#101F35]">
                        {adv.name}
                      </h2>
                      <p className="text-sm font-medium text-[#B99A5B] mt-1">{adv.designation}</p>
                    </div>
                    <span className="text-xs font-mono-tabular text-[#64748B]">
                      {adv.barCouncilState}
                    </span>
                  </div>

                  <p className="text-base text-[#343B45] leading-relaxed mb-6">{adv.profileBio}</p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-sm">
                    <div className="bg-[#F5F6F8] border border-slate-200 p-4">
                      <div className="flex items-center gap-2 text-xs font-semibold text-[#101F35] mb-1.5">
                        <GraduationCap className="w-4 h-4 text-[#B99A5B]" />
                        <span>Educational Qualifications</span>
                      </div>
                      <p className="text-xs text-[#343B45]">{adv.qualifications}</p>
                    </div>

                    <div className="bg-[#F5F6F8] border border-slate-200 p-4">
                      <div className="flex items-center gap-2 text-xs font-semibold text-[#101F35] mb-1.5">
                        <Scale className="w-4 h-4 text-[#B99A5B]" />
                        <span>Bar Council Enrolment</span>
                      </div>
                      <p className="text-xs font-mono-tabular text-[#343B45]">
                        {adv.barEnrolmentNumber}
                      </p>
                    </div>

                    <div className="bg-[#F5F6F8] border border-slate-200 p-4">
                      <div className="flex items-center gap-2 text-xs font-semibold text-[#101F35] mb-1.5">
                        <Landmark className="w-4 h-4 text-[#B99A5B]" />
                        <span>Courts of Appearance</span>
                      </div>
                      <p className="text-xs text-[#343B45]">{adv.courtsOfAppearance.join(', ')}</p>
                    </div>

                    <div className="bg-[#F5F6F8] border border-slate-200 p-4">
                      <div className="flex items-center gap-2 text-xs font-semibold text-[#101F35] mb-1.5">
                        <Mail className="w-4 h-4 text-[#B99A5B]" />
                        <span>Chamber Desk</span>
                      </div>
                      <p className="text-xs text-[#343B45]">{adv.chamberEmail}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                  <div className="text-xs text-[#64748B]">
                    Areas of Practice: {adv.practiceAreas.join(' · ')}
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate('/contact')}
                    className="text-xs font-semibold text-[#101F35] hover:text-[#B99A5B] transition-colors cursor-pointer"
                  >
                    Request Chamber Appointment →
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};
