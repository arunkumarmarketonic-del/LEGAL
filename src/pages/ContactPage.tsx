import React from 'react';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { EnquiryForm } from '../components/EnquiryForm';
import type { FirmSettings, ServiceCategory } from '../types/legal';

interface ContactPageProps {
  settings: FirmSettings;
  categories: ServiceCategory[];
  onNavigate: (path: string) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ settings, categories, onNavigate }) => {
  return (
    <div className="bg-[#F5F6F8] min-h-screen">
      <section className="bg-[#101F35] text-white py-14 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#B99A5B] mb-2">
            Chambers Intake
          </p>
          <h1 className="font-serif-editorial text-3xl sm:text-4xl lg:text-5xl font-semibold text-white mb-4">
            Contact Us
          </h1>
          <p className="text-base text-slate-300 max-w-3xl leading-relaxed">
            Reach our principal chambers for conflict checks, document review appointments, or
            litigation consultations.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Breadcrumbs
          items={[{ label: 'Home', path: '/' }, { label: 'Contact Us' }]}
          onNavigate={onNavigate}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-slate-200 p-7 space-y-5">
              <h2 className="font-serif-editorial text-2xl font-semibold text-[#101F35]">
                Chamber Particulars
              </h2>

              <div className="space-y-4 text-sm text-[#343B45]">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#B99A5B] shrink-0 mt-1" />
                  <div>
                    <div className="font-semibold text-[#101F35]">Office Address</div>
                    <div>
                      {settings.officeAddress}
                      <br />
                      {settings.city}, {settings.state} {settings.postalCode}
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
                    <div className="font-semibold text-[#101F35]">Email</div>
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
            </div>

            <div className="bg-white border border-slate-200 overflow-hidden h-72">
              <iframe
                title="Chamber Office Map"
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
    </div>
  );
};
