import React, { useCallback, useEffect, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, type User } from 'firebase/auth';
import {
  Check,
  Code2,
  Copy,
  Database,
  Edit3,
  Lock,
  LogOut,
  Plus,
  ShieldAlert,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { auth, googleProvider } from '../firebase';
import {
  checkIsVerifiedAdmin,
  createArticleInFirestore,
  createCaseStudyInFirestore,
  createCategoryInFirestore,
  createFaqInFirestore,
  deleteAdvocateInFirestore,
  deleteArticleInFirestore,
  deleteCaseStudyInFirestore,
  deleteCategoryInFirestore,
  deleteEnquiryInFirestore,
  deleteFaqInFirestore,
  deleteServiceInFirestore,
  fetchAdminDashboardData,
  saveFirmSettingsToFirestore,
  seedFirestoreCatalogIfNeeded,
  toggleAdvocateVerificationInFirestore,
  updateEnquiryInFirestore,
  upsertAdvocateInFirestore,
  upsertServiceInFirestore,
} from '../services/firestoreChambers';
import type {
  AdminDashboardData,
  AdvocateProfile,
  EnquiryStatus,
  FirmSettings,
  LegalService,
} from '../types/legal';

interface AdminPortalPageProps {
  onNavigate: (path: string) => void;
  onDataMutated: () => void;
}

type AdminTab =
  | 'enquiries'
  | 'services'
  | 'categories'
  | 'advocates'
  | 'caseStudies'
  | 'articles'
  | 'faqs'
  | 'settings'
  | 'wordpress';

export const AdminPortalPage: React.FC<AdminPortalPageProps> = ({
  onNavigate,
  onDataMutated,
}) => {
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [authBusy, setAuthBusy] = useState(false);

  const [dashboard, setDashboard] = useState<(AdminDashboardData & { isSeeded: boolean }) | null>(
    null
  );
  const [loadingDashboard, setLoadingDashboard] = useState(false);
  const [activeTab, setActiveTab] = useState<AdminTab>('enquiries');
  const [feedback, setFeedback] = useState<string | null>(null);

  // Forms state
  const [editingService, setEditingService] = useState<LegalService | null>(null);
  const [newServiceTitle, setNewServiceTitle] = useState('');
  const [newServiceCat, setNewServiceCat] = useState('cat-1');
  const [newServiceDesc, setNewServiceDesc] = useState('');
  const [newServiceIntro, setNewServiceIntro] = useState('');
  const [newServiceDetail, setNewServiceDetail] = useState('');
  const [newServiceProvisions, setNewServiceProvisions] = useState('');
  const [newServiceStatus, setNewServiceStatus] = useState<'published' | 'draft'>('published');

  const [newCatName, setNewCatName] = useState('');
  const [newCatDesc, setNewCatDesc] = useState('');

  const [editingAdvocate, setEditingAdvocate] = useState<AdvocateProfile | null>(null);
  const [advName, setAdvName] = useState('');
  const [advDesig, setAdvDesig] = useState('');
  const [advQual, setAdvQual] = useState('');
  const [advEnrol, setAdvEnrol] = useState('');
  const [advState, setAdvState] = useState('Bar Council of Delhi');
  const [advBio, setAdvBio] = useState('');
  const [advVerified, setAdvVerified] = useState(false);

  const [artTitle, setArtTitle] = useState('');
  const [artCategory, setArtCategory] = useState('Civil Law');
  const [artAuthor, setArtAuthor] = useState('Adv. Rajeshwar Kulkarni');
  const [artSummary, setArtSummary] = useState('');
  const [artContent, setArtContent] = useState('');

  const [faqCategory, setFaqCategory] = useState('Consultation & Process');
  const [faqQuestion, setFaqQuestion] = useState('');
  const [faqAnswer, setFaqAnswer] = useState('');

  const [csTitle, setCsTitle] = useState('');
  const [csCategory, setCsCategory] = useState('Arbitration and Mediation');
  const [csForum, setCsForum] = useState('High Court');
  const [csYear, setCsYear] = useState('2026');
  const [csSummary, setCsSummary] = useState('');
  const [csIssue, setCsIssue] = useState('');
  const [csApproach, setCsApproach] = useState('');
  const [csOutcome, setCsOutcome] = useState('');

  const [notesDrafts, setNotesDrafts] = useState<Record<string, string>>({});
  const [settingsForm, setSettingsForm] = useState<FirmSettings | null>(null);

  // WordPress theme explorer state
  const [wpFiles, setWpFiles] = useState<string[]>([]);
  const [selectedWpFile, setSelectedWpFile] = useState<string>('');
  const [wpFileContent, setWpFileContent] = useState<string>('');
  const [copiedWp, setCopiedWp] = useState(false);

  const loadDashboard = useCallback(async (adminUser: User) => {
    setLoadingDashboard(true);
    try {
      const justSeeded = await seedFirestoreCatalogIfNeeded(adminUser.uid);
      if (justSeeded) {
        onDataMutated();
      }
      const data = await fetchAdminDashboardData();
      setDashboard(data);
      setSettingsForm(data.settings);
      const initialNotes: Record<string, string> = {};
      for (const enq of data.enquiries) {
        initialNotes[enq.id] = enq.adminNotes || '';
      }
      setNotesDrafts(initialNotes);
      if (data.categories.length > 0) {
        setNewServiceCat((prev) => prev || data.categories[0].id);
      }
    } catch (err) {
      setAuthError(
        err instanceof Error ? err.message : 'Unable to load Chambers Firestore dashboard.'
      );
    } finally {
      setLoadingDashboard(false);
    }
  }, [onDataMutated]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      setAuthError(null);
      if (!currentUser) {
        setIsAdmin(false);
        setDashboard(null);
        setAuthReady(true);
        return;
      }
      const adminAllowed = await checkIsVerifiedAdmin(
        currentUser.uid,
        currentUser.email,
        currentUser.emailVerified
      );
      setIsAdmin(adminAllowed);
      setAuthReady(true);
      if (adminAllowed) {
        await loadDashboard(currentUser);
      }
    });
    return unsubscribe;
  }, [loadDashboard]);

  useEffect(() => {
    if (activeTab === 'wordpress' && wpFiles.length === 0) {
      fetch('/api/wordpress-theme/manifest')
        .then((r) => r.json())
        .then((res) => {
          const files: string[] = res.files || [];
          setWpFiles(files);
          if (files.length > 0) {
            loadWpFile(files[0]);
          }
        })
        .catch(() => {});
    }
  }, [activeTab, wpFiles.length]);

  const loadWpFile = async (relPath: string) => {
    setSelectedWpFile(relPath);
    const res = await fetch(`/api/wordpress-theme/file?path=${encodeURIComponent(relPath)}`);
    if (res.ok) {
      const data = await res.json();
      setWpFileContent(data.content || '');
    }
  };

  const handleGoogleSignIn = async () => {
    setAuthError(null);
    setAuthBusy(true);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Google Sign-In was cancelled or failed.';
      setAuthError(msg);
    } finally {
      setAuthBusy(false);
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
    setDashboard(null);
    setIsAdmin(false);
  };

  const showSuccess = (msg: string) => {
    setFeedback(msg);
    setTimeout(() => setFeedback(null), 4000);
  };

  const refreshAfterMutation = async (msg: string) => {
    if (user) {
      await loadDashboard(user);
    }
    onDataMutated();
    showSuccess(msg);
  };

  // Service handlers
  const handleSaveService = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !isAdmin) return;
    await upsertServiceInFirestore(
      editingService?.id || null,
      {
        title: newServiceTitle,
        categoryId: newServiceCat,
        shortDescription: newServiceDesc,
        introduction: newServiceIntro || newServiceDesc,
        detailedInfo: newServiceDetail || newServiceIntro || newServiceDesc,
        relevantLegalInfo: newServiceProvisions
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean),
        status: newServiceStatus,
      },
      editingService
    );
    const wasEditing = Boolean(editingService);
    setEditingService(null);
    setNewServiceTitle('');
    setNewServiceDesc('');
    setNewServiceIntro('');
    setNewServiceDetail('');
    setNewServiceProvisions('');
    await refreshAfterMutation(
      wasEditing ? 'Service updated in Firestore.' : 'New legal service published to Firestore.'
    );
  };

  const startEditService = (srv: LegalService) => {
    setEditingService(srv);
    setNewServiceTitle(srv.title);
    setNewServiceCat(srv.categoryId);
    setNewServiceDesc(srv.shortDescription);
    setNewServiceIntro(srv.introduction);
    setNewServiceDetail(srv.detailedInfo);
    setNewServiceProvisions(srv.relevantLegalInfo.join('\n'));
    setNewServiceStatus(srv.status);
  };

  const handleDeleteService = async (id: string) => {
    await deleteServiceInFirestore(id);
    await refreshAfterMutation('Service deleted.');
  };

  // Category handlers
  const handleAddCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCatName.trim() || !dashboard) return;
    await createCategoryInFirestore(newCatName, newCatDesc, dashboard.categories.length + 1);
    setNewCatName('');
    setNewCatDesc('');
    await refreshAfterMutation('Category added to Firestore.');
  };

  const handleDeleteCategory = async (id: string) => {
    await deleteCategoryInFirestore(id);
    await refreshAfterMutation('Category removed.');
  };

  // Advocate handlers
  const handleSaveAdvocate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!dashboard) return;
    await upsertAdvocateInFirestore(
      editingAdvocate,
      {
        name: advName,
        designation: advDesig,
        qualifications: advQual,
        barEnrolmentNumber: advEnrol,
        barCouncilState: advState,
        profileBio: advBio,
        verifiedForPublication: advVerified,
      },
      dashboard.allAdvocates.length + 1
    );
    const wasEditing = Boolean(editingAdvocate);
    setEditingAdvocate(null);
    setAdvName('');
    setAdvDesig('');
    setAdvQual('');
    setAdvEnrol('');
    setAdvBio('');
    setAdvVerified(false);
    await refreshAfterMutation(wasEditing ? 'Advocate profile updated.' : 'Advocate profile created.');
  };

  const handleToggleAdvocateVerification = async (adv: AdvocateProfile) => {
    await toggleAdvocateVerificationInFirestore(adv.id, !adv.verifiedForPublication);
    await refreshAfterMutation('Publication verification status updated.');
  };

  const handleDeleteAdvocate = async (id: string) => {
    await deleteAdvocateInFirestore(id);
    await refreshAfterMutation('Advocate profile deleted.');
  };

  // Article handlers
  const handleAddArticle = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!artTitle.trim()) return;
    await createArticleInFirestore({
      title: artTitle,
      category: artCategory,
      authorName: artAuthor,
      summary: artSummary,
      content: artContent.split('\n\n').filter(Boolean),
    });
    setArtTitle('');
    setArtSummary('');
    setArtContent('');
    await refreshAfterMutation('Legal resource article published.');
  };

  const handleDeleteArticle = async (id: string) => {
    await deleteArticleInFirestore(id);
    await refreshAfterMutation('Article deleted.');
  };

  // FAQ handlers
  const handleAddFaq = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!faqQuestion.trim() || !faqAnswer.trim() || !dashboard) return;
    await createFaqInFirestore(faqCategory, faqQuestion, faqAnswer, dashboard.faqs.length + 1);
    setFaqQuestion('');
    setFaqAnswer('');
    await refreshAfterMutation('FAQ added.');
  };

  const handleDeleteFaq = async (id: string) => {
    await deleteFaqInFirestore(id);
    await refreshAfterMutation('FAQ removed.');
  };

  // Case Studies handlers
  const handleAddCaseStudy = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!csTitle.trim()) return;
    await createCaseStudyInFirestore({
      title: csTitle,
      category: csCategory,
      forum: csForum,
      year: csYear,
      summary: csSummary,
      legalIssue: csIssue || csSummary,
      proceduralApproach: csApproach.split('\n').map((s) => s.trim()).filter(Boolean),
      outcomeNote: csOutcome,
    });
    setCsTitle('');
    setCsSummary('');
    setCsIssue('');
    setCsApproach('');
    setCsOutcome('');
    await refreshAfterMutation('Anonymized case study published.');
  };

  const handleDeleteCaseStudy = async (id: string) => {
    await deleteCaseStudyInFirestore(id);
    await refreshAfterMutation('Case study removed.');
  };

  // Settings handler
  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!settingsForm || !dashboard) return;
    await saveFirmSettingsToFirestore(settingsForm, dashboard.settings);
    await refreshAfterMutation('Chamber settings and homepage content saved.');
  };

  // Enquiry status & notes handlers
  const handleUpdateEnquiry = async (id: string, status: EnquiryStatus, adminNotes: string) => {
    await updateEnquiryInFirestore(id, status, adminNotes);
    await refreshAfterMutation('Enquiry record updated.');
  };

  const handleDeleteEnquiry = async (id: string) => {
    await deleteEnquiryInFirestore(id);
    await refreshAfterMutation('Enquiry record removed.');
  };

  if (!authReady) {
    return (
      <div className="bg-[#F5F6F8] min-h-screen flex items-center justify-center p-6">
        <div className="text-sm text-[#64748B]">Verifying Chambers CMS authentication...</div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="bg-[#F5F6F8] min-h-screen py-14">
        <div className="max-w-md mx-auto px-4">
          <Breadcrumbs
            items={[{ label: 'Home', path: '/' }, { label: 'Chambers CMS Admin' }]}
            onNavigate={onNavigate}
          />
          <div className="bg-white border border-slate-200 p-8">
            <div className="flex items-center gap-2.5 text-[#101F35] mb-3">
              <Lock className="w-5 h-5 text-[#B99A5B]" />
              <h1 className="font-serif-editorial text-2xl font-semibold">
                Chambers CMS Sign In
              </h1>
            </div>
            <p className="text-xs text-[#64748B] leading-relaxed mb-6">
              Sign in with an authorized Google Workspace / Google account to manage legal
              services, advocates, case studies, resources, firm particulars, and confidential
              client enquiries stored in Firestore.
            </p>

            {authError && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 text-xs text-red-800">
                {authError}
              </div>
            )}

            <button
              type="button"
              onClick={handleGoogleSignIn}
              disabled={authBusy}
              className="w-full py-3 px-4 text-xs font-semibold bg-[#101F35] text-white hover:bg-[#202A35] disabled:opacity-60 transition-colors cursor-pointer"
            >
              {authBusy ? 'Signing in...' : 'Sign In with Google'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="bg-[#F5F6F8] min-h-screen py-14">
        <div className="max-w-md mx-auto px-4">
          <Breadcrumbs
            items={[{ label: 'Home', path: '/' }, { label: 'Chambers CMS Admin' }]}
            onNavigate={onNavigate}
          />
          <div className="bg-white border border-slate-200 p-8">
            <div className="flex items-center gap-2.5 text-[#101F35] mb-3">
              <ShieldAlert className="w-5 h-5 text-amber-600" />
              <h1 className="font-serif-editorial text-2xl font-semibold">
                Authorization Required
              </h1>
            </div>
            <p className="text-xs text-[#64748B] leading-relaxed mb-4">
              Signed in as <span className="font-medium text-[#101F35]">{user.email}</span>. This
              account does not have Chambers Administrator privileges.
            </p>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={handleLogout}
                className="px-4 py-2.5 text-xs font-semibold bg-[#101F35] text-white cursor-pointer"
              >
                Sign Out &amp; Switch Account
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/')}
                className="px-4 py-2.5 text-xs font-medium border border-slate-300 text-[#101F35] cursor-pointer"
              >
                Return Home
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#F5F6F8] min-h-screen">
      <section className="bg-[#101F35] text-white py-8 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#B99A5B]">
              Firestore Cloud Database · {user.email}
            </p>
            <h1 className="font-serif-editorial text-2xl sm:text-3xl font-semibold text-white mt-1">
              Chambers CMS Administration
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs bg-white/10 text-[#E2E8F0]">
              <Database className="w-3.5 h-3.5 text-[#B99A5B]" />
              <span>Firestore Connected</span>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="px-4 py-2 text-xs font-medium border border-white/25 text-white hover:border-[#B99A5B] cursor-pointer"
            >
              View Public Site
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium bg-white/10 hover:bg-white/20 text-white cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {loadingDashboard && !dashboard && (
          <div className="mb-6 p-4 bg-white border border-slate-200 text-xs text-[#64748B]">
            Synchronizing Chambers records with Firestore...
          </div>
        )}

        {feedback && (
          <div className="mb-6 p-3.5 bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 shrink-0" />
            <span>{feedback}</span>
          </div>
        )}

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2 pb-6 mb-6 border-b border-slate-200">
          {(
            [
              { id: 'enquiries', label: `Enquiries (${dashboard?.enquiries.length ?? 0})` },
              { id: 'services', label: `Legal Services (${dashboard?.allServices.length ?? 0})` },
              { id: 'categories', label: `Categories (${dashboard?.categories.length ?? 0})` },
              { id: 'advocates', label: `Advocates (${dashboard?.allAdvocates.length ?? 0})` },
              { id: 'caseStudies', label: `Case Studies (${dashboard?.allCaseStudies.length ?? 0})` },
              { id: 'articles', label: `Resources (${dashboard?.allArticles.length ?? 0})` },
              { id: 'faqs', label: `FAQs (${dashboard?.faqs.length ?? 0})` },
              { id: 'settings', label: 'Firm & Homepage Settings' },
              { id: 'wordpress', label: 'WordPress 8.2+ Theme Files' },
            ] as Array<{ id: AdminTab; label: string }>
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 text-xs font-medium border transition-colors cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-[#101F35] text-white border-[#101F35]'
                  : 'bg-white text-[#343B45] border-slate-200 hover:border-[#101F35]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* TAB 1: ENQUIRIES */}
        {activeTab === 'enquiries' && dashboard && (
          <div className="space-y-4">
            <h2 className="font-serif-editorial text-xl font-semibold text-[#101F35]">
              Confidential Client Enquiries
            </h2>
            {dashboard.enquiries.length === 0 ? (
              <div className="bg-white border border-slate-200 p-8 text-sm text-[#64748B]">
                No enquiry submissions recorded yet. Submissions from the public Contact or Service
                pages appear here confidentially.
              </div>
            ) : (
              dashboard.enquiries.map((enq) => (
                <div key={enq.id} className="bg-white border border-slate-200 p-6 space-y-4">
                  <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-3">
                    <div>
                      <div className="text-xs font-mono-tabular text-[#B99A5B]">
                        {enq.referenceCode} · {new Date(enq.createdAt).toLocaleString()}
                      </div>
                      <h3 className="font-serif-editorial text-lg font-semibold text-[#101F35] mt-1">
                        {enq.subject}
                      </h3>
                      <div className="text-xs text-[#64748B] mt-1">
                        {enq.fullName} · {enq.email} · {enq.phone} · {enq.city}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <select
                        value={enq.status}
                        onChange={(e) =>
                          handleUpdateEnquiry(
                            enq.id,
                            e.target.value as EnquiryStatus,
                            notesDrafts[enq.id] ?? enq.adminNotes
                          )
                        }
                        className="px-3 py-1.5 text-xs border border-slate-300 bg-white"
                      >
                        <option value="new">New</option>
                        <option value="reviewed">Reviewed</option>
                        <option value="responded">Responded</option>
                        <option value="archived">Archived</option>
                      </select>
                      <button
                        type="button"
                        onClick={() => handleDeleteEnquiry(enq.id)}
                        className="p-2 text-red-700 hover:bg-red-50 border border-slate-200 cursor-pointer"
                        title="Delete enquiry"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  <div className="text-xs text-[#B99A5B] font-medium">
                    Legal Area: {enq.legalArea}
                  </div>
                  <p className="text-sm text-[#343B45] leading-relaxed">{enq.message}</p>
                  <div className="pt-2 border-t border-slate-100 flex flex-wrap gap-2 items-center">
                    <input
                      type="text"
                      value={notesDrafts[enq.id] ?? enq.adminNotes}
                      onChange={(e) =>
                        setNotesDrafts((prev) => ({ ...prev, [enq.id]: e.target.value }))
                      }
                      placeholder="Internal chamber notes..."
                      className="flex-1 min-w-[220px] px-3 py-1.5 text-xs border border-slate-300 bg-white"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        handleUpdateEnquiry(
                          enq.id,
                          enq.status,
                          notesDrafts[enq.id] ?? enq.adminNotes
                        )
                      }
                      className="px-3.5 py-1.5 text-xs font-semibold bg-[#101F35] text-white cursor-pointer"
                    >
                      Save Note
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* TAB 2: SERVICES */}
        {activeTab === 'services' && dashboard && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <form
              onSubmit={handleSaveService}
              className="lg:col-span-5 bg-white border border-slate-200 p-6 space-y-4"
            >
              <h2 className="font-serif-editorial text-xl font-semibold text-[#101F35]">
                {editingService ? 'Edit Legal Service' : 'Add Legal Service'}
              </h2>
              <div>
                <label className="block text-xs font-medium text-[#101F35] mb-1">Title *</label>
                <input
                  type="text"
                  required
                  value={newServiceTitle}
                  onChange={(e) => setNewServiceTitle(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-slate-300"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-[#101F35] mb-1">
                    Category *
                  </label>
                  <select
                    value={newServiceCat}
                    onChange={(e) => setNewServiceCat(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-slate-300 bg-white"
                  >
                    {dashboard.categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#101F35] mb-1">Status</label>
                  <select
                    value={newServiceStatus}
                    onChange={(e) =>
                      setNewServiceStatus(e.target.value as 'published' | 'draft')
                    }
                    className="w-full px-3 py-2 text-sm border border-slate-300 bg-white"
                  >
                    <option value="published">Published</option>
                    <option value="draft">Draft</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-[#101F35] mb-1">
                  Short Summary *
                </label>
                <textarea
                  rows={2}
                  required
                  value={newServiceDesc}
                  onChange={(e) => setNewServiceDesc(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-slate-300"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#101F35] mb-1">
                  Introduction
                </label>
                <textarea
                  rows={3}
                  value={newServiceIntro}
                  onChange={(e) => setNewServiceIntro(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-slate-300"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#101F35] mb-1">
                  Detailed Information
                </label>
                <textarea
                  rows={3}
                  value={newServiceDetail}
                  onChange={(e) => setNewServiceDetail(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-slate-300"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#101F35] mb-1">
                  Statutory References (one per line)
                </label>
                <textarea
                  rows={3}
                  value={newServiceProvisions}
                  onChange={(e) => setNewServiceProvisions(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-slate-300"
                />
              </div>
              <div className="flex gap-3">
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 text-xs font-semibold bg-[#101F35] text-white cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>{editingService ? 'Update Service' : 'Publish Service'}</span>
                </button>
                {editingService && (
                  <button
                    type="button"
                    onClick={() => setEditingService(null)}
                    className="px-4 py-2.5 text-xs border border-slate-300 cursor-pointer"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>

            <div className="lg:col-span-7 bg-white border border-slate-200 divide-y divide-slate-200">
              {dashboard.allServices.map((srv) => (
                <div key={srv.id} className="p-4 flex items-center justify-between gap-4">
                  <div>
                    <div className="text-xs text-[#B99A5B]">
                      {dashboard.categories.find((c) => c.id === srv.categoryId)?.name} ·{' '}
                      <span className="uppercase">{srv.status}</span>
                    </div>
                    <div className="font-serif-editorial text-base font-semibold text-[#101F35]">
                      {srv.title}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => startEditService(srv)}
                      className="p-2 border border-slate-200 hover:border-[#101F35] cursor-pointer"
                      title="Edit service"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteService(srv.id)}
                      className="p-2 border border-slate-200 text-red-700 hover:bg-red-50 cursor-pointer"
                      title="Delete service"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: CATEGORIES */}
        {activeTab === 'categories' && dashboard && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <form
              onSubmit={handleAddCategory}
              className="lg:col-span-4 bg-white border border-slate-200 p-6 space-y-4"
            >
              <h2 className="font-serif-editorial text-xl font-semibold text-[#101F35]">
                Add Service Category
              </h2>
              <input
                type="text"
                required
                value={newCatName}
                onChange={(e) => setNewCatName(e.target.value)}
                placeholder="Category name"
                className="w-full px-3 py-2 text-sm border border-slate-300"
              />
              <textarea
                rows={3}
                value={newCatDesc}
                onChange={(e) => setNewCatDesc(e.target.value)}
                placeholder="Brief category scope"
                className="w-full px-3 py-2 text-sm border border-slate-300"
              />
              <button
                type="submit"
                className="px-5 py-2.5 text-xs font-semibold bg-[#101F35] text-white cursor-pointer"
              >
                Add Category
              </button>
            </form>

            <div className="lg:col-span-8 bg-white border border-slate-200 divide-y divide-slate-200">
              {dashboard.categories.map((cat) => (
                <div key={cat.id} className="p-4 flex items-center justify-between gap-4">
                  <div>
                    <div className="font-serif-editorial text-base font-semibold text-[#101F35]">
                      {cat.name}
                    </div>
                    <div className="text-xs text-[#64748B]">{cat.description}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeleteCategory(cat.id)}
                    className="p-2 border border-slate-200 text-red-700 hover:bg-red-50 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: ADVOCATES */}
        {activeTab === 'advocates' && dashboard && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <form
              onSubmit={handleSaveAdvocate}
              className="lg:col-span-5 bg-white border border-slate-200 p-6 space-y-4"
            >
              <h2 className="font-serif-editorial text-xl font-semibold text-[#101F35]">
                {editingAdvocate ? 'Edit Advocate Profile' : 'Add Advocate Profile'}
              </h2>
              <input
                type="text"
                required
                value={advName}
                onChange={(e) => setAdvName(e.target.value)}
                placeholder="Full Name (e.g., Adv. ...)"
                className="w-full px-3 py-2 text-sm border border-slate-300"
              />
              <input
                type="text"
                required
                value={advDesig}
                onChange={(e) => setAdvDesig(e.target.value)}
                placeholder="Designation"
                className="w-full px-3 py-2 text-sm border border-slate-300"
              />
              <input
                type="text"
                required
                value={advQual}
                onChange={(e) => setAdvQual(e.target.value)}
                placeholder="Qualifications (e.g., B.A., LL.B.)"
                className="w-full px-3 py-2 text-sm border border-slate-300"
              />
              <input
                type="text"
                required
                value={advEnrol}
                onChange={(e) => setAdvEnrol(e.target.value)}
                placeholder="Bar Council Enrolment No."
                className="w-full px-3 py-2 text-sm border border-slate-300"
              />
              <input
                type="text"
                value={advState}
                onChange={(e) => setAdvState(e.target.value)}
                placeholder="State Bar Council"
                className="w-full px-3 py-2 text-sm border border-slate-300"
              />
              <textarea
                rows={3}
                value={advBio}
                onChange={(e) => setAdvBio(e.target.value)}
                placeholder="Factual practice profile"
                className="w-full px-3 py-2 text-sm border border-slate-300"
              />
              <label className="flex items-center gap-2 text-xs text-[#343B45] cursor-pointer">
                <input
                  type="checkbox"
                  checked={advVerified}
                  onChange={(e) => setAdvVerified(e.target.checked)}
                />
                <span>Verified for Public Publication (BCI Compliance Check)</span>
              </label>
              <button
                type="submit"
                className="px-5 py-2.5 text-xs font-semibold bg-[#101F35] text-white cursor-pointer"
              >
                {editingAdvocate ? 'Save Changes' : 'Add Advocate'}
              </button>
            </form>

            <div className="lg:col-span-7 bg-white border border-slate-200 divide-y divide-slate-200">
              {dashboard.allAdvocates.map((adv) => (
                <div key={adv.id} className="p-5 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <div className="font-serif-editorial text-lg font-semibold text-[#101F35]">
                      {adv.name}
                    </div>
                    <div className="text-xs text-[#64748B]">
                      {adv.designation} · {adv.barEnrolmentNumber}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleToggleAdvocateVerification(adv)}
                      className={`px-3 py-1.5 text-xs font-medium border cursor-pointer ${
                        adv.verifiedForPublication
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                          : 'bg-amber-50 border-amber-200 text-amber-800'
                      }`}
                    >
                      {adv.verifiedForPublication ? 'Verified · Published' : 'Unverified · Hidden'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setEditingAdvocate(adv);
                        setAdvName(adv.name);
                        setAdvDesig(adv.designation);
                        setAdvQual(adv.qualifications);
                        setAdvEnrol(adv.barEnrolmentNumber);
                        setAdvState(adv.barCouncilState);
                        setAdvBio(adv.profileBio);
                        setAdvVerified(adv.verifiedForPublication);
                      }}
                      className="p-2 border border-slate-200 cursor-pointer"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteAdvocate(adv.id)}
                      className="p-2 border border-slate-200 text-red-700 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4B: CASE STUDIES */}
        {activeTab === 'caseStudies' && dashboard && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <form
              onSubmit={handleAddCaseStudy}
              className="lg:col-span-5 bg-white border border-slate-200 p-6 space-y-4"
            >
              <h2 className="font-serif-editorial text-xl font-semibold text-[#101F35]">
                Publish Anonymized Case Study
              </h2>
              <input
                type="text"
                required
                value={csTitle}
                onChange={(e) => setCsTitle(e.target.value)}
                placeholder="Case Study Title"
                className="w-full px-3 py-2 text-sm border border-slate-300"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  value={csCategory}
                  onChange={(e) => setCsCategory(e.target.value)}
                  placeholder="Practice Category"
                  className="w-full px-3 py-2 text-sm border border-slate-300"
                />
                <input
                  type="text"
                  value={csYear}
                  onChange={(e) => setCsYear(e.target.value)}
                  placeholder="Year"
                  className="w-full px-3 py-2 text-sm border border-slate-300"
                />
              </div>
              <input
                type="text"
                value={csForum}
                onChange={(e) => setCsForum(e.target.value)}
                placeholder="Forum / Court"
                className="w-full px-3 py-2 text-sm border border-slate-300"
              />
              <textarea
                rows={2}
                required
                value={csSummary}
                onChange={(e) => setCsSummary(e.target.value)}
                placeholder="Concise anonymized summary"
                className="w-full px-3 py-2 text-sm border border-slate-300"
              />
              <textarea
                rows={3}
                value={csIssue}
                onChange={(e) => setCsIssue(e.target.value)}
                placeholder="Factual background & legal issue"
                className="w-full px-3 py-2 text-sm border border-slate-300"
              />
              <textarea
                rows={3}
                value={csApproach}
                onChange={(e) => setCsApproach(e.target.value)}
                placeholder="Procedural steps (one per line)"
                className="w-full px-3 py-2 text-sm border border-slate-300"
              />
              <textarea
                rows={2}
                value={csOutcome}
                onChange={(e) => setCsOutcome(e.target.value)}
                placeholder="Factual procedural resolution note"
                className="w-full px-3 py-2 text-sm border border-slate-300"
              />
              <button
                type="submit"
                className="px-5 py-2.5 text-xs font-semibold bg-[#101F35] text-white cursor-pointer"
              >
                Publish Case Study
              </button>
            </form>

            <div className="lg:col-span-7 bg-white border border-slate-200 divide-y divide-slate-200">
              {dashboard.allCaseStudies.map((cs) => (
                <div key={cs.id} className="p-4 flex items-center justify-between gap-4">
                  <div>
                    <div className="text-xs text-[#B99A5B]">
                      {cs.category} · {cs.forum} · {cs.year}
                    </div>
                    <div className="font-serif-editorial text-base font-semibold text-[#101F35]">
                      {cs.title}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeleteCaseStudy(cs.id)}
                    className="p-2 border border-slate-200 text-red-700 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: ARTICLES */}
        {activeTab === 'articles' && dashboard && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <form
              onSubmit={handleAddArticle}
              className="lg:col-span-5 bg-white border border-slate-200 p-6 space-y-4"
            >
              <h2 className="font-serif-editorial text-xl font-semibold text-[#101F35]">
                Publish Legal Resource Note
              </h2>
              <input
                type="text"
                required
                value={artTitle}
                onChange={(e) => setArtTitle(e.target.value)}
                placeholder="Article Headline"
                className="w-full px-3 py-2 text-sm border border-slate-300"
              />
              <input
                type="text"
                value={artCategory}
                onChange={(e) => setArtCategory(e.target.value)}
                placeholder="Category"
                className="w-full px-3 py-2 text-sm border border-slate-300"
              />
              <input
                type="text"
                value={artAuthor}
                onChange={(e) => setArtAuthor(e.target.value)}
                placeholder="Author Name"
                className="w-full px-3 py-2 text-sm border border-slate-300"
              />
              <textarea
                rows={2}
                required
                value={artSummary}
                onChange={(e) => setArtSummary(e.target.value)}
                placeholder="Concise summary"
                className="w-full px-3 py-2 text-sm border border-slate-300"
              />
              <textarea
                rows={5}
                required
                value={artContent}
                onChange={(e) => setArtContent(e.target.value)}
                placeholder="Article body paragraphs (separate paragraphs with blank line)"
                className="w-full px-3 py-2 text-sm border border-slate-300"
              />
              <button
                type="submit"
                className="px-5 py-2.5 text-xs font-semibold bg-[#101F35] text-white cursor-pointer"
              >
                Publish Note
              </button>
            </form>

            <div className="lg:col-span-7 bg-white border border-slate-200 divide-y divide-slate-200">
              {dashboard.allArticles.map((art) => (
                <div key={art.id} className="p-4 flex items-center justify-between gap-4">
                  <div>
                    <div className="text-xs text-[#B99A5B]">
                      {art.category} · {art.publishedAt}
                    </div>
                    <div className="font-serif-editorial text-base font-semibold text-[#101F35]">
                      {art.title}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeleteArticle(art.id)}
                    className="p-2 border border-slate-200 text-red-700 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 6: FAQS */}
        {activeTab === 'faqs' && dashboard && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <form
              onSubmit={handleAddFaq}
              className="lg:col-span-5 bg-white border border-slate-200 p-6 space-y-4"
            >
              <h2 className="font-serif-editorial text-xl font-semibold text-[#101F35]">
                Add FAQ Entry
              </h2>
              <input
                type="text"
                value={faqCategory}
                onChange={(e) => setFaqCategory(e.target.value)}
                placeholder="Category"
                className="w-full px-3 py-2 text-sm border border-slate-300"
              />
              <input
                type="text"
                required
                value={faqQuestion}
                onChange={(e) => setFaqQuestion(e.target.value)}
                placeholder="Question"
                className="w-full px-3 py-2 text-sm border border-slate-300"
              />
              <textarea
                rows={4}
                required
                value={faqAnswer}
                onChange={(e) => setFaqAnswer(e.target.value)}
                placeholder="Factual answer"
                className="w-full px-3 py-2 text-sm border border-slate-300"
              />
              <button
                type="submit"
                className="px-5 py-2.5 text-xs font-semibold bg-[#101F35] text-white cursor-pointer"
              >
                Add FAQ
              </button>
            </form>

            <div className="lg:col-span-7 bg-white border border-slate-200 divide-y divide-slate-200">
              {dashboard.faqs.map((faq) => (
                <div key={faq.id} className="p-4 flex items-start justify-between gap-4">
                  <div>
                    <div className="text-xs text-[#B99A5B]">{faq.category}</div>
                    <div className="font-serif-editorial text-base font-semibold text-[#101F35]">
                      {faq.question}
                    </div>
                    <div className="text-xs text-[#64748B] mt-1">{faq.answer}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeleteFaq(faq.id)}
                    className="p-2 border border-slate-200 text-red-700 shrink-0 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 7: SETTINGS */}
        {activeTab === 'settings' && settingsForm && (
          <form
            onSubmit={handleSaveSettings}
            className="bg-white border border-slate-200 p-7 space-y-5 max-w-4xl"
          >
            <h2 className="font-serif-editorial text-2xl font-semibold text-[#101F35]">
              Firm Particulars &amp; Homepage Copy
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-[#101F35] mb-1">Firm Name</label>
                <input
                  type="text"
                  value={settingsForm.firmName}
                  onChange={(e) => setSettingsForm({ ...settingsForm, firmName: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-slate-300"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#101F35] mb-1">
                  Established / Location Note
                </label>
                <input
                  type="text"
                  value={settingsForm.establishedNote}
                  onChange={(e) =>
                    setSettingsForm({ ...settingsForm, establishedNote: e.target.value })
                  }
                  className="w-full px-3 py-2 text-sm border border-slate-300"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#101F35] mb-1">Phone</label>
                <input
                  type="text"
                  value={settingsForm.phone}
                  onChange={(e) => setSettingsForm({ ...settingsForm, phone: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-slate-300"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#101F35] mb-1">
                  Public Contact Email
                </label>
                <input
                  type="email"
                  value={settingsForm.email}
                  onChange={(e) => setSettingsForm({ ...settingsForm, email: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-slate-300"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#101F35] mb-1">
                  Enquiry Notification Email
                </label>
                <input
                  type="email"
                  value={settingsForm.adminNotificationEmail}
                  onChange={(e) =>
                    setSettingsForm({ ...settingsForm, adminNotificationEmail: e.target.value })
                  }
                  className="w-full px-3 py-2 text-sm border border-slate-300"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#101F35] mb-1">
                  Office Hours
                </label>
                <input
                  type="text"
                  value={settingsForm.officeHours}
                  onChange={(e) =>
                    setSettingsForm({ ...settingsForm, officeHours: e.target.value })
                  }
                  className="w-full px-3 py-2 text-sm border border-slate-300"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#101F35] mb-1">
                Office Street Address
              </label>
              <input
                type="text"
                value={settingsForm.officeAddress}
                onChange={(e) =>
                  setSettingsForm({ ...settingsForm, officeAddress: e.target.value })
                }
                className="w-full px-3 py-2 text-sm border border-slate-300"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#101F35] mb-1">
                Homepage Hero Headline
              </label>
              <input
                type="text"
                value={settingsForm.heroTitle}
                onChange={(e) => setSettingsForm({ ...settingsForm, heroTitle: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-slate-300"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#101F35] mb-1">
                Homepage Hero Subtitle
              </label>
              <textarea
                rows={2}
                value={settingsForm.heroSubtitle}
                onChange={(e) =>
                  setSettingsForm({ ...settingsForm, heroSubtitle: e.target.value })
                }
                className="w-full px-3 py-2 text-sm border border-slate-300"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#101F35] mb-1">
                BCI Rule 36 Disclaimer Text
              </label>
              <textarea
                rows={3}
                value={settingsForm.bciDisclaimer}
                onChange={(e) =>
                  setSettingsForm({ ...settingsForm, bciDisclaimer: e.target.value })
                }
                className="w-full px-3 py-2 text-sm border border-slate-300"
              />
            </div>
            <button
              type="submit"
              className="px-6 py-3 text-xs font-semibold bg-[#101F35] text-white cursor-pointer"
            >
              Save Chamber Settings
            </button>
          </form>
        )}

        {/* TAB 8: WORDPRESS PHP 8.2 THEME EXPLORER */}
        {activeTab === 'wordpress' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-4 bg-white border border-slate-200 p-5">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#101F35] pb-3 mb-3 border-b border-slate-200">
                <Code2 className="w-4 h-4 text-[#B99A5B]" />
                <span>/wordpress-theme/vidhi-chambers/</span>
              </div>
              <div className="space-y-1 max-h-[540px] overflow-y-auto">
                {wpFiles.map((file) => (
                  <button
                    key={file}
                    type="button"
                    onClick={() => loadWpFile(file)}
                    className={`w-full text-left px-3 py-2 text-xs font-mono-tabular transition-colors cursor-pointer ${
                      selectedWpFile === file
                        ? 'bg-[#101F35] text-white'
                        : 'text-[#343B45] hover:bg-[#F5F6F8]'
                    }`}
                  >
                    {file}
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-8 bg-[#101F35] text-slate-200 border border-slate-800">
              <div className="px-5 py-3 border-b border-slate-800 flex items-center justify-between">
                <span className="text-xs font-mono-tabular text-[#B99A5B]">{selectedWpFile}</span>
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard?.writeText(wpFileContent);
                    setCopiedWp(true);
                    setTimeout(() => setCopiedWp(false), 2000);
                  }}
                  className="inline-flex items-center gap-1.5 text-xs px-3 py-1 bg-white/10 hover:bg-white/20 text-white cursor-pointer"
                >
                  {copiedWp ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedWp ? 'Copied' : 'Copy File'}</span>
                </button>
              </div>
              <pre className="p-5 text-xs font-mono-tabular overflow-x-auto max-h-[540px] leading-relaxed">
                <code>{wpFileContent}</code>
              </pre>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
