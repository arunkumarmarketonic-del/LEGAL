import React, { useCallback, useEffect, useState } from 'react';
import { BciNoticeStrip } from './components/BciNoticeStrip';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { AboutPage } from './pages/AboutPage';
import { AdminPortalPage } from './pages/AdminPortalPage';
import { CaseStudiesPage } from './pages/CaseStudiesPage';
import { ContactPage } from './pages/ContactPage';
import { FaqPage } from './pages/FaqPage';
import { HomePage } from './pages/HomePage';
import { LegalCompliancePage } from './pages/LegalCompliancePage';
import { PracticeAreasPage } from './pages/PracticeAreasPage';
import { ResourcesPage } from './pages/ResourcesPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { ServicesDirectoryPage } from './pages/ServicesDirectoryPage';
import { TeamPage } from './pages/TeamPage';
import { fetchPublicSiteData } from './services/firestoreChambers';
import type { PublicSiteData } from './types/legal';

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() => window.location.pathname || '/');
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>('all');
  const [siteData, setSiteData] = useState<PublicSiteData | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);

  const fetchSiteData = useCallback(async () => {
    try {
      const data = await fetchPublicSiteData();
      setSiteData(data);
      setLoadError(null);
    } catch {
      setLoadError('Unable to connect to the Chambers database. Please refresh the page.');
    }
  }, []);

  useEffect(() => {
    fetchSiteData();
  }, [fetchSiteData]);

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(window.location.pathname || '/');
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((path: string) => {
    const clean = path.startsWith('/') ? path : `/${path}`;
    if (window.location.pathname !== clean) {
      window.history.pushState({}, '', clean);
    }
    setCurrentPath(clean);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSelectCategory = useCallback(
    (categoryId: string) => {
      setSelectedCategoryId(categoryId);
      navigate('/services');
    },
    [navigate]
  );

  // Sync document title for SEO
  useEffect(() => {
    if (!siteData) return;
    const base = siteData.settings.firmName;
    if (currentPath === '/') {
      document.title = `${base} — Advocates & Legal Counsel`;
    } else if (currentPath === '/about') {
      document.title = `About Us | ${base}`;
    } else if (currentPath === '/practice-areas') {
      document.title = `Areas of Legal Practice | ${base}`;
    } else if (currentPath === '/services') {
      document.title = `Legal Services Directory | ${base}`;
    } else if (currentPath.startsWith('/services/')) {
      const slug = currentPath.replace('/services/', '');
      const srv = siteData.services.find((s) => s.slug === slug);
      document.title = srv ? `${srv.title} | ${base}` : `Legal Services | ${base}`;
    } else if (currentPath === '/team') {
      document.title = `Our Advocates | ${base}`;
    } else if (currentPath === '/case-studies') {
      document.title = `About Our Case Studies | ${base}`;
    } else if (currentPath.startsWith('/case-studies/')) {
      const slug = currentPath.replace('/case-studies/', '');
      const cs = siteData.caseStudies.find((c) => c.slug === slug);
      document.title = cs ? `${cs.title} | ${base}` : `Case Studies | ${base}`;
    } else if (currentPath === '/resources') {
      document.title = `Legal Resources & Articles | ${base}`;
    } else if (currentPath.startsWith('/resources/')) {
      const slug = currentPath.replace('/resources/', '');
      const art = siteData.articles.find((a) => a.slug === slug);
      document.title = art ? `${art.title} | ${base}` : `Legal Resources | ${base}`;
    } else if (currentPath === '/faq') {
      document.title = `Frequently Asked Questions | ${base}`;
    } else if (currentPath === '/contact') {
      document.title = `Contact Chambers | ${base}`;
    } else if (currentPath === '/admin') {
      document.title = `Chambers CMS Admin | ${base}`;
    } else {
      document.title = `Legal & Compliance | ${base}`;
    }
  }, [currentPath, siteData]);

  if (loadError) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F5F6F8] p-6">
        <div className="bg-white border border-slate-200 p-8 max-w-md text-center">
          <h1 className="font-serif-editorial text-2xl font-semibold text-[#101F35] mb-2">
            Service Temporarily Unavailable
          </h1>
          <p className="text-sm text-[#64748B] mb-6">{loadError}</p>
          <button
            type="button"
            onClick={fetchSiteData}
            className="px-6 py-2.5 text-xs font-semibold bg-[#101F35] text-white cursor-pointer"
          >
            Retry Connection
          </button>
        </div>
      </div>
    );
  }

  if (!siteData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="text-sm text-[#64748B] tracking-wide">Loading Vidhi Chambers...</div>
      </div>
    );
  }

  const renderPage = () => {
    if (currentPath === '/' || currentPath === '') {
      return (
        <HomePage
          data={siteData}
          onNavigate={navigate}
          onSelectCategory={handleSelectCategory}
        />
      );
    }

    if (currentPath === '/about') {
      return (
        <AboutPage
          settings={siteData.settings}
          jurisdictions={siteData.jurisdictions}
          onNavigate={navigate}
        />
      );
    }

    if (currentPath === '/practice-areas') {
      return (
        <PracticeAreasPage
          practiceAreas={siteData.practiceAreas}
          categories={siteData.categories}
          onNavigate={navigate}
          onSelectCategory={handleSelectCategory}
        />
      );
    }

    if (currentPath === '/services') {
      return (
        <ServicesDirectoryPage
          categories={siteData.categories}
          services={siteData.services}
          selectedCategoryId={selectedCategoryId}
          onSelectCategoryId={setSelectedCategoryId}
          onNavigate={navigate}
        />
      );
    }

    if (currentPath.startsWith('/services/')) {
      const slug = currentPath.replace('/services/', '');
      const service = siteData.services.find((s) => s.slug === slug);
      if (service) {
        return (
          <ServiceDetailPage
            service={service}
            categories={siteData.categories}
            allServices={siteData.services}
            settings={siteData.settings}
            onNavigate={navigate}
            onSelectCategory={handleSelectCategory}
          />
        );
      }
      return (
        <ServicesDirectoryPage
          categories={siteData.categories}
          services={siteData.services}
          selectedCategoryId="all"
          onSelectCategoryId={setSelectedCategoryId}
          onNavigate={navigate}
        />
      );
    }

    if (currentPath === '/team') {
      return <TeamPage advocates={siteData.advocates} onNavigate={navigate} />;
    }

    if (currentPath === '/case-studies') {
      return <CaseStudiesPage caseStudies={siteData.caseStudies} onNavigate={navigate} />;
    }

    if (currentPath.startsWith('/case-studies/')) {
      const slug = currentPath.replace('/case-studies/', '');
      return (
        <CaseStudiesPage
          caseStudies={siteData.caseStudies}
          activeSlug={slug}
          onNavigate={navigate}
        />
      );
    }

    if (currentPath === '/resources') {
      return <ResourcesPage articles={siteData.articles} onNavigate={navigate} />;
    }

    if (currentPath.startsWith('/resources/')) {
      const slug = currentPath.replace('/resources/', '');
      return (
        <ResourcesPage
          articles={siteData.articles}
          activeSlug={slug}
          onNavigate={navigate}
        />
      );
    }

    if (currentPath === '/faq') {
      return <FaqPage faqs={siteData.faqs} onNavigate={navigate} />;
    }

    if (currentPath === '/contact') {
      return (
        <ContactPage
          settings={siteData.settings}
          categories={siteData.categories}
          onNavigate={navigate}
        />
      );
    }

    if (
      currentPath === '/privacy-policy' ||
      currentPath === '/terms' ||
      currentPath === '/disclaimer' ||
      currentPath === '/access-disclaimer'
    ) {
      const docType = currentPath.slice(1) as
        | 'privacy-policy'
        | 'terms'
        | 'disclaimer'
        | 'access-disclaimer';
      return (
        <LegalCompliancePage
          docType={docType}
          settings={siteData.settings}
          onNavigate={navigate}
        />
      );
    }

    if (currentPath === '/admin') {
      return <AdminPortalPage onNavigate={navigate} onDataMutated={fetchSiteData} />;
    }

    return (
      <HomePage
        data={siteData}
        onNavigate={navigate}
        onSelectCategory={handleSelectCategory}
      />
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#343B45]">
      <BciNoticeStrip disclaimerText={siteData.settings.bciDisclaimer} onNavigate={navigate} />
      <Navbar
        settings={siteData.settings}
        categories={siteData.categories}
        services={siteData.services}
        articles={siteData.articles}
        currentPath={currentPath}
        onNavigate={navigate}
        onSelectCategory={handleSelectCategory}
      />
      <main className="flex-1">{renderPage()}</main>
      <Footer
        settings={siteData.settings}
        categories={siteData.categories}
        onNavigate={navigate}
        onSelectCategory={handleSelectCategory}
      />
    </div>
  );
}
