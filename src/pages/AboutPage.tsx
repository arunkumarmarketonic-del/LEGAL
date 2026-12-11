import React from 'react';
import { ArrowRight, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SafeImage } from '../components/SafeImage';
import type { FirmSettings, Jurisdiction } from '../types/legal';

interface AboutPageProps {
  settings: FirmSettings;
  jurisdictions: Jurisdiction[];
  onNavigate: (path: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ settings, jurisdictions, onNavigate }) => {
  return (
    <div className="bg-white min-h-screen">
      <section className="bg-[#101F35] text-white py-14 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#B99A5B] mb-2">
            Chambers Overview
          </p>
          <h1 className="font-serif-editorial text-3xl sm:text-4xl lg:text-5xl font-semibold text-white mb-4">
            About {settings.firmName}
          </h1>
          <p className="text-base text-slate-300 max-w-3xl leading-relaxed">
            {settings.establishedNote}
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Breadcrumbs
          items={[{ label: 'Home', path: '/' }, { label: 'About Us' }]}
          onNavigate={onNavigate}
        />

        {/* Introduction & Background */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch mb-16">
          <div className="lg:col-span-7 space-y-6">
            <div>
              <h2 className="font-serif-editorial text-2xl sm:text-3xl font-semibold text-[#101F35] mb-3">
                Firm Background &amp; Practice Structure
              </h2>
              <p className="text-base text-[#343B45] leading-relaxed">{settings.aboutIntro}</p>
            </div>
            <div>
              <h2 className="font-serif-editorial text-2xl font-semibold text-[#101F35] mb-3">
                Legal Philosophy
              </h2>
              <p className="text-base text-[#343B45] leading-relaxed">
                {settings.aboutPhilosophy}
              </p>
            </div>
            <div className="pt-4 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={() => onNavigate('/team')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#101F35] hover:text-[#B99A5B] transition-colors cursor-pointer"
              >
                <span>Meet Our Advocates</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/case-studies')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#101F35] hover:text-[#B99A5B] transition-colors cursor-pointer"
              >
                <span>About Our Case Studies</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="h-full min-h-[300px] border border-slate-200 overflow-hidden bg-[#F5F6F8]">
              <SafeImage
                src="/src/assets/images/about_legal_library_1796905385183.jpg"
                alt="Legal library and statutes at Vidhi Chambers"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Professional Values */}
        <section className="py-12 border-t border-b border-slate-200 mb-16">
          <h2 className="font-serif-editorial text-2xl sm:text-3xl font-semibold text-[#101F35] mb-8">
            Professional Values &amp; Ethical Conduct
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {settings.aboutValues.map((val, idx) => (
              <div key={val.title} className="bg-[#F5F6F8] border border-slate-200 p-7">
                <div className="text-xs font-mono-tabular text-[#B99A5B] mb-2">
                  {String(idx + 1).padStart(2, '0')}. Value
                </div>
                <h3 className="font-serif-editorial text-xl font-semibold text-[#101F35] mb-2.5">
                  {val.title}
                </h3>
                <p className="text-sm text-[#343B45] leading-relaxed">{val.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Practice Forums & Office Details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7">
            <h2 className="font-serif-editorial text-2xl font-semibold text-[#101F35] mb-5">
              Forums &amp; Jurisdictions Served
            </h2>
            <div className="divide-y divide-slate-200 border border-slate-200">
              {jurisdictions.map((jur) => (
                <div key={jur.id} className="p-5">
                  <div className="text-xs text-[#B99A5B] font-medium mb-1">{jur.tier}</div>
                  <h3 className="font-serif-editorial text-lg font-semibold text-[#101F35]">
                    {jur.name}
                  </h3>
                  <p className="text-sm text-[#64748B] mt-1">{jur.scope}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-[#101F35] text-white p-8">
              <h2 className="font-serif-editorial text-2xl font-semibold mb-4">Office Details</h2>
              <div className="space-y-4 text-sm text-slate-300">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#B99A5B] shrink-0 mt-1" />
                  <span>
                    {settings.officeAddress}, {settings.city}, {settings.state}{' '}
                    {settings.postalCode}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#B99A5B] shrink-0" />
                  <span>{settings.phone}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#B99A5B] shrink-0" />
                  <span>{settings.email}</span>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#B99A5B] shrink-0 mt-1" />
                  <span>{settings.officeHours}</span>
                </div>
              </div>
              <div className="mt-8 pt-6 border-t border-white/15">
                <button
                  type="button"
                  onClick={() => onNavigate('/contact')}
                  className="w-full py-3 text-xs font-semibold bg-[#B99A5B] text-[#101F35] hover:bg-[#cbb077] transition-colors cursor-pointer"
                >
                  Proceed to Consultation Enquiry
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
