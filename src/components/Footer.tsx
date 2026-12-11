import React from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';
import type { FirmSettings, ServiceCategory } from '../types/legal';

interface FooterProps {
  settings: FirmSettings;
  categories: ServiceCategory[];
  onNavigate: (path: string) => void;
  onSelectCategory: (categoryId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({
  settings,
  categories,
  onNavigate,
  onSelectCategory,
}) => {
  return (
    <footer className="bg-[#101F35] text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Column 1: Firm Info */}
          <div>
            <h2 className="font-serif-editorial text-2xl font-semibold text-white mb-3">
              {settings.firmName}
            </h2>
            <p className="text-xs text-[#B99A5B] mb-4">{settings.establishedNote}</p>
            <p className="text-sm leading-relaxed text-slate-400 mb-6">
              Independent legal chambers offering litigation, tribunal representation, and
              regulatory advisory across India.
            </p>
            <div className="space-y-2.5 text-xs text-slate-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#B99A5B] shrink-0 mt-0.5" />
                <span>
                  {settings.officeAddress}, {settings.city}, {settings.state} {settings.postalCode}
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#B99A5B] shrink-0" />
                <span>{settings.phone}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#B99A5B] shrink-0" />
                <span>{settings.email}</span>
              </div>
            </div>
          </div>

          {/* Column 2: Navigation */}
          <div>
            <h3 className="text-sm font-semibold text-white tracking-wide mb-4">
              Chambers &amp; Pages
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'Home', path: '/' },
                { label: 'About the Firm', path: '/about' },
                { label: 'Practice Areas', path: '/practice-areas' },
                { label: 'Legal Services Directory', path: '/services' },
                { label: 'About Our Case Studies', path: '/case-studies' },
                { label: 'Our Advocates', path: '/team' },
                { label: 'Legal Resources', path: '/resources' },
                { label: 'Frequently Asked Questions', path: '/faq' },
                { label: 'Contact & Consultation', path: '/contact' },
              ].map((item) => (
                <li key={item.path}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.path)}
                    className="text-slate-300 hover:text-[#B99A5B] transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Selected Service Categories */}
          <div>
            <h3 className="text-sm font-semibold text-white tracking-wide mb-4">
              Practice Categories
            </h3>
            <ul className="space-y-2 text-sm">
              {categories.slice(0, 9).map((cat) => (
                <li key={cat.id}>
                  <button
                    type="button"
                    onClick={() => onSelectCategory(cat.id)}
                    className="text-slate-300 hover:text-[#B99A5B] transition-colors text-left cursor-pointer"
                  >
                    {cat.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Compliance & Legal Policies */}
          <div>
            <h3 className="text-sm font-semibold text-white tracking-wide mb-4">
              Compliance &amp; Policies
            </h3>
            <ul className="space-y-2.5 text-sm mb-6">
              {[
                { label: 'Website Access Disclaimer', path: '/access-disclaimer' },
                { label: 'Legal Disclaimer (BCI Rule 36)', path: '/disclaimer' },
                { label: 'Privacy Policy', path: '/privacy-policy' },
                { label: 'Terms & Conditions', path: '/terms' },
                { label: 'Chambers CMS & WP Theme', path: '/admin' },
              ].map((item) => (
                <li key={item.path}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.path)}
                    className="text-slate-300 hover:text-[#B99A5B] transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
            <p className="text-xs leading-relaxed text-slate-400 border-t border-slate-800 pt-4">
              Information on this site is provided strictly for general reference in accordance with
              Rule 36 of the Bar Council of India Rules and does not constitute solicitation or
              legal advice.
            </p>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} {settings.firmName}. All rights reserved.
          </p>
          <p>
            Office Hours: {settings.officeHours}
          </p>
        </div>
      </div>
    </footer>
  );
};
