import React from 'react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import type { FirmSettings } from '../types/legal';

export type ComplianceDocType =
  | 'privacy-policy'
  | 'terms'
  | 'disclaimer'
  | 'access-disclaimer';

interface LegalCompliancePageProps {
  docType: ComplianceDocType;
  settings: FirmSettings;
  onNavigate: (path: string) => void;
}

export const LegalCompliancePage: React.FC<LegalCompliancePageProps> = ({
  docType,
  settings,
  onNavigate,
}) => {
  const titles: Record<ComplianceDocType, string> = {
    'privacy-policy': 'Privacy Policy',
    terms: 'Terms and Conditions',
    disclaimer: 'Legal Disclaimer (Bar Council of India Compliance)',
    'access-disclaimer': 'Website Access Disclaimer & Visitor Acknowledgement',
  };

  return (
    <div className="bg-white min-h-screen">
      <section className="bg-[#101F35] text-white py-14 border-b border-slate-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#B99A5B] mb-2">
            Statutory &amp; Regulatory Governance
          </p>
          <h1 className="font-serif-editorial text-3xl sm:text-4xl font-semibold text-white">
            {titles[docType]}
          </h1>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Breadcrumbs
          items={[{ label: 'Home', path: '/' }, { label: titles[docType] }]}
          onNavigate={onNavigate}
        />

        <div className="max-w-prose space-y-6 text-sm text-[#343B45] leading-relaxed">
          {docType === 'privacy-policy' && (
            <>
              <p>
                {settings.firmName} respects the confidentiality of visitors and prospective clients
                who submit information through this website. This Privacy Policy describes how
                enquiry data is collected, stored, and protected.
              </p>
              <h2 className="font-serif-editorial text-xl font-semibold text-[#101F35]">
                1. Information Collected
              </h2>
              <p>
                When you submit the consultation enquiry form, we collect your full name, email
                address, phone number, city, subject, legal category, and brief matter description.
                This data is stored securely on our server strictly for conflict checks and
                responding to your request.
              </p>
              <h2 className="font-serif-editorial text-xl font-semibold text-[#101F35]">
                2. Non-Disclosure &amp; Privilege
              </h2>
              <p>
                Enquiry submissions are never published publicly, sold, or shared with third-party
                marketers. Access to submitted records is restricted strictly to authorized chamber
                administrators.
              </p>
              <h2 className="font-serif-editorial text-xl font-semibold text-[#101F35]">
                3. Contact for Data Requests
              </h2>
              <p>
                You may request correction or deletion of your enquiry record at any time by writing
                to {settings.email}.
              </p>
            </>
          )}

          {docType === 'terms' && (
            <>
              <p>
                By accessing this website maintained by {settings.firmName}, you agree to the
                following Terms and Conditions governing informational usage.
              </p>
              <h2 className="font-serif-editorial text-xl font-semibold text-[#101F35]">
                1. Informational Nature Only
              </h2>
              <p>
                All legal service summaries, statutory notes, and FAQs are provided strictly for
                general informational reference. Statutory provisions, court rules, and limitation
                periods are subject to legislative amendment and judicial interpretation.
              </p>
              <h2 className="font-serif-editorial text-xl font-semibold text-[#101F35]">
                2. No Advocate-Client Relationship
              </h2>
              <p>
                Transmission of information through this website or submission of an enquiry form
                does not establish an advocate-client relationship unless and until a formal
                vakalatnama or engagement letter is executed.
              </p>
            </>
          )}

          {docType === 'disclaimer' && (
            <>
              <p>{settings.bciDisclaimer}</p>
              <h2 className="font-serif-editorial text-xl font-semibold text-[#101F35]">
                Rule 36 Compliance Standards
              </h2>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  No content on this portal constitutes solicitation, advertisement, personal
                  communication, or invitation to engage legal services.
                </li>
                <li>
                  No client testimonials, success-rate statistics, or superiority claims are
                  published.
                </li>
                <li>
                  Advocate enrolment numbers and academic credentials are presented factually and
                  maintained subject to chamber verification.
                </li>
              </ul>
            </>
          )}

          {docType === 'access-disclaimer' && (
            <>
              <p>
                Under the Rules of the Bar Council of India, advocates and law firms are prohibited
                from soliciting work or advertising in any manner. By proceeding to browse{' '}
                {settings.firmName}’s website, you acknowledge and confirm that:
              </p>
              <ol className="list-decimal pl-5 space-y-2.5">
                <li>
                  You are seeking factual information about {settings.firmName}, its practice
                  areas, and its advocates of your own accord for personal or informational use.
                </li>
                <li>
                  There has been no advertisement, personal communication, solicitation, invitation,
                  or inducement of any sort whatsoever from {settings.firmName} or any of its members.
                </li>
                <li>
                  Any information obtained or downloaded from this website is completely at your own
                  volition and does not create any advocate-client relationship.
                </li>
                <li>
                  {settings.firmName} is not liable for any consequence of any action taken by the
                  user relying on material or information provided on this website.
                </li>
              </ol>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
