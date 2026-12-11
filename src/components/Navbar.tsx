import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Mail, MapPin, Menu, Phone, Search, X } from 'lucide-react';
import type { FirmSettings, LegalArticle, LegalService, ServiceCategory } from '../types/legal';

interface NavbarProps {
  settings: FirmSettings;
  categories: ServiceCategory[];
  services: LegalService[];
  articles: LegalArticle[];
  currentPath: string;
  onNavigate: (path: string) => void;
  onSelectCategory: (categoryId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  settings,
  categories,
  services,
  articles,
  currentPath,
  onNavigate,
  onSelectCategory,
}) => {
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const megaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMegaMenuOpen(false);
        setSearchOpen(false);
        setMobileMenuOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (megaRef.current && !megaRef.current.contains(e.target as Node)) {
        setMegaMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  const handleNav = (path: string) => {
    setMegaMenuOpen(false);
    setMobileMenuOpen(false);
    setSearchOpen(false);
    onNavigate(path);
  };

  const q = searchQuery.trim().toLowerCase();
  const matchedServices = q
    ? services
        .filter(
          (s) =>
            s.title.toLowerCase().includes(q) ||
            s.shortDescription.toLowerCase().includes(q)
        )
        .slice(0, 5)
    : [];
  const matchedArticles = q
    ? articles
        .filter(
          (a) =>
            a.title.toLowerCase().includes(q) ||
            a.summary.toLowerCase().includes(q)
        )
        .slice(0, 3)
    : [];

  return (
    <>
      {/* Top Contact Information Bar (scrolls naturally, not sticky to preserve mobile viewport) */}
      <div className="hidden md:block bg-[#101F35] text-slate-300 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-10 flex items-center justify-between text-xs">
          <div className="flex items-center gap-6">
            <a
              href={`tel:${settings.phone.replace(/\s+/g, '')}`}
              className="flex items-center gap-1.5 hover:text-white transition-colors whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5 text-[#B99A5B]" />
              <span>{settings.phone}</span>
            </a>
            <a
              href={`mailto:${settings.email}`}
              className="flex items-center gap-1.5 hover:text-white transition-colors whitespace-nowrap"
            >
              <Mail className="w-3.5 h-3.5 text-[#B99A5B]" />
              <span>{settings.email}</span>
            </a>
            <span className="hidden lg:flex items-center gap-1.5 text-slate-400 whitespace-nowrap">
              <MapPin className="w-3.5 h-3.5 text-[#B99A5B]" />
              <span>{settings.city}, India</span>
            </span>
          </div>
          <div className="flex items-center gap-5">
            <span className="hidden lg:inline text-slate-400">{settings.officeHours}</span>
            <button
              type="button"
              onClick={() => handleNav('/admin')}
              className="text-slate-300 hover:text-[#B99A5B] transition-colors whitespace-nowrap cursor-pointer"
            >
              Chambers CMS
            </button>
          </div>
        </div>
      </div>

      {/* Sticky 3-Zone Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 lg:h-18 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => handleNav('/')}
            className="font-serif-editorial text-xl lg:text-2xl font-semibold tracking-tight text-[#101F35] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#B99A5B]"
          >
            {settings.firmName}
          </button>

          {/* Zone 2: Concise Single-line Navigation Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#343B45]"
          >
            <button
              type="button"
              onClick={() => handleNav('/about')}
              className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                currentPath === '/about'
                  ? 'border-[#B99A5B] text-[#101F35]'
                  : 'border-transparent hover:text-[#101F35] hover:border-slate-300'
              }`}
            >
              About Us
            </button>

            <div className="relative" ref={megaRef}>
              <button
                type="button"
                aria-expanded={megaMenuOpen}
                onClick={() => setMegaMenuOpen((prev) => !prev)}
                className={`flex items-center gap-1 whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                  currentPath.startsWith('/practice-areas')
                    ? 'border-[#B99A5B] text-[#101F35]'
                    : 'border-transparent hover:text-[#101F35] hover:border-slate-300'
                }`}
              >
                <span>Practice Areas</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-150 ${
                    megaMenuOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {megaMenuOpen && (
                <div className="fixed left-0 right-0 top-[64px] lg:top-[72px] bg-white border-b border-slate-200 shadow-lg z-50">
                  <div className="max-w-7xl mx-auto px-6 py-8">
                    <div className="flex items-center justify-between pb-4 mb-5 border-b border-slate-200">
                      <div>
                        <h3 className="font-serif-editorial text-lg font-semibold text-[#101F35]">
                          Legal Practice Categories
                        </h3>
                        <p className="text-xs text-[#64748B] mt-0.5">
                          Select a category to filter the Legal Services Directory
                        </p>
                      </div>
                      <div className="flex items-center gap-5">
                        <button
                          type="button"
                          onClick={() => handleNav('/case-studies')}
                          className="text-xs font-semibold text-[#101F35] hover:text-[#B99A5B] transition-colors whitespace-nowrap cursor-pointer"
                        >
                          Representative Case Studies →
                        </button>
                        <button
                          type="button"
                          onClick={() => handleNav('/practice-areas')}
                          className="text-xs font-semibold text-[#101F35] hover:text-[#B99A5B] transition-colors whitespace-nowrap cursor-pointer"
                        >
                          View All Practice Pillars →
                        </button>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-x-6 gap-y-3">
                      {categories.map((cat) => (
                        <button
                          key={cat.id}
                          type="button"
                          onClick={() => {
                            setMegaMenuOpen(false);
                            onSelectCategory(cat.id);
                          }}
                          className="text-left text-xs py-1.5 text-[#343B45] hover:text-[#101F35] hover:underline underline-offset-4 transition-colors cursor-pointer"
                        >
                          {cat.name}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => handleNav('/services')}
              className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                currentPath.startsWith('/services')
                  ? 'border-[#B99A5B] text-[#101F35]'
                  : 'border-transparent hover:text-[#101F35] hover:border-slate-300'
              }`}
            >
              Legal Services
            </button>

            <button
              type="button"
              onClick={() => handleNav('/team')}
              className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                currentPath === '/team'
                  ? 'border-[#B99A5B] text-[#101F35]'
                  : 'border-transparent hover:text-[#101F35] hover:border-slate-300'
              }`}
            >
              Our Team
            </button>

            <button
              type="button"
              onClick={() => handleNav('/resources')}
              className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                currentPath.startsWith('/resources')
                  ? 'border-[#B99A5B] text-[#101F35]'
                  : 'border-transparent hover:text-[#101F35] hover:border-slate-300'
              }`}
            >
              Resources
            </button>
          </nav>

          {/* Zone 3: Search trigger + Primary Action CTA */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              aria-label="Search legal services and resources"
              onClick={() => setSearchOpen((prev) => !prev)}
              className="p-2 text-[#343B45] hover:text-[#101F35] hover:bg-[#F5F6F8] transition-colors cursor-pointer"
            >
              <Search className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => handleNav('/contact')}
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold tracking-wide bg-[#101F35] text-white hover:bg-[#202A35] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Contact Chambers
            </button>

            <button
              type="button"
              aria-label="Toggle navigation menu"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden p-2.5 text-[#101F35] hover:bg-[#F5F6F8] cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Inline Expandable Search Bar */}
        {searchOpen && (
          <div className="border-t border-slate-200 bg-[#F5F6F8]">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 py-4">
              <div className="flex items-center gap-3 bg-white border border-slate-300 px-3 py-2">
                <Search className="w-4 h-4 text-slate-400 shrink-0" />
                <input
                  type="search"
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search services, statutes, or legal resources (e.g., Writ, Bail, Section 138, RERA)..."
                  className="w-full text-sm text-[#101F35] bg-transparent focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="text-xs text-slate-500 hover:text-[#101F35] cursor-pointer"
                  >
                    Clear
                  </button>
                )}
              </div>

              {q.length > 0 && (
                <div className="mt-3 bg-white border border-slate-200 divide-y divide-slate-100 max-h-80 overflow-y-auto">
                  {matchedServices.length === 0 && matchedArticles.length === 0 ? (
                    <div className="p-4 text-xs text-[#64748B]">
                      No matching services or articles found for “{searchQuery}”.
                    </div>
                  ) : (
                    <>
                      {matchedServices.map((srv) => (
                        <button
                          key={srv.id}
                          type="button"
                          onClick={() => handleNav(`/services/${srv.slug}`)}
                          className="w-full text-left px-4 py-3 hover:bg-[#F5F6F8] flex items-center justify-between gap-4 cursor-pointer"
                        >
                          <div>
                            <div className="text-sm font-medium text-[#101F35]">{srv.title}</div>
                            <div className="text-xs text-[#64748B] line-clamp-1">
                              {srv.shortDescription}
                            </div>
                          </div>
                          <span className="text-xs text-[#B99A5B] shrink-0">Service →</span>
                        </button>
                      ))}
                      {matchedArticles.map((art) => (
                        <button
                          key={art.id}
                          type="button"
                          onClick={() => handleNav(`/resources/${art.slug}`)}
                          className="w-full text-left px-4 py-3 hover:bg-[#F5F6F8] flex items-center justify-between gap-4 cursor-pointer"
                        >
                          <div>
                            <div className="text-sm font-medium text-[#101F35]">{art.title}</div>
                            <div className="text-xs text-[#64748B]">
                              {art.category} · {art.readingTime}
                            </div>
                          </div>
                          <span className="text-xs text-[#64748B] shrink-0">Article →</span>
                        </button>
                      ))}
                    </>
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-200 bg-white max-h-[80vh] overflow-y-auto">
            <nav aria-label="Mobile Navigation" className="px-4 py-4 flex flex-col gap-1">
              {[
                { label: 'Home', path: '/' },
                { label: 'About Us', path: '/about' },
                { label: 'Practice Areas', path: '/practice-areas' },
                { label: 'Legal Services Directory', path: '/services' },
                { label: 'About Our Case Studies', path: '/case-studies' },
                { label: 'Our Advocates & Team', path: '/team' },
                { label: 'Legal Resources & Articles', path: '/resources' },
                { label: 'Frequently Asked Questions', path: '/faq' },
                { label: 'Contact Chambers', path: '/contact' },
                { label: 'Chambers CMS Admin', path: '/admin' },
              ].map((link) => (
                <button
                  key={link.path}
                  type="button"
                  onClick={() => handleNav(link.path)}
                  className={`text-left px-3 py-3 text-sm font-medium border-b border-slate-100 cursor-pointer ${
                    currentPath === link.path ? 'text-[#101F35] bg-[#F5F6F8]' : 'text-[#343B45]'
                  }`}
                >
                  {link.label}
                </button>
              ))}
              <div className="pt-3 text-xs text-[#64748B] space-y-1 px-3">
                <div>{settings.phone}</div>
                <div>{settings.email}</div>
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  );
};
