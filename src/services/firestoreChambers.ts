import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import {
  ABOUT_LIBRARY_IMAGE,
  ADVOCATE_MALE_SENIOR,
  COURTHOUSE_IMAGE,
  INITIAL_ADVOCATES,
  INITIAL_ARTICLES,
  INITIAL_CASE_STUDIES,
  INITIAL_CATEGORIES,
  INITIAL_FAQS,
  INITIAL_JURISDICTIONS,
  INITIAL_PRACTICE_AREAS,
  INITIAL_SERVICES,
  INITIAL_SETTINGS,
} from '../server/seedData';
import type {
  AdminDashboardData,
  AdvocateProfile,
  CaseStudy,
  EnquiryRecord,
  EnquiryStatus,
  FAQItem,
  FirmSettings,
  Jurisdiction,
  LegalArticle,
  LegalService,
  PracticeArea,
  PublicSiteData,
  ServiceCategory,
} from '../types/legal';

export function sanitizeText(input: unknown, maxLen = 2000): string {
  if (typeof input !== 'string') return '';
  return input
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim()
    .slice(0, maxLen);
}

export function slugify(text: string): string {
  const slug = text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
  return slug.length >= 2 ? slug : `item-${Date.now()}`;
}

export function isValidHttpUrl(urlStr: string): boolean {
  if (!urlStr) return true;
  if (urlStr.startsWith('/src/assets/') || urlStr.startsWith('/assets/')) return true;
  try {
    const parsed = new URL(urlStr);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

function makeId(prefix: string): string {
  const rand =
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID().replace(/-/g, '').slice(0, 12)
      : Math.random().toString(36).slice(2, 14);
  return `${prefix}-${rand}`;
}

function toIsoString(val: unknown): string {
  if (val instanceof Timestamp) {
    return val.toDate().toISOString();
  }
  if (typeof val === 'string' && val.length > 0) {
    return val;
  }
  return new Date().toISOString();
}

export function getBundledPublicDefaults(): PublicSiteData {
  return {
    settings: INITIAL_SETTINGS,
    categories: [...INITIAL_CATEGORIES].sort((a, b) => a.order - b.order),
    services: INITIAL_SERVICES.filter((s) => s.status === 'published'),
    practiceAreas: [...INITIAL_PRACTICE_AREAS].sort((a, b) => a.order - b.order),
    advocates: [...INITIAL_ADVOCATES]
      .filter((a) => a.verifiedForPublication)
      .sort((a, b) => a.order - b.order),
    jurisdictions: INITIAL_JURISDICTIONS,
    articles: INITIAL_ARTICLES.filter((a) => a.status === 'published'),
    faqs: [...INITIAL_FAQS].sort((a, b) => a.order - b.order),
    caseStudies: INITIAL_CASE_STUDIES.filter((c) => c.status === 'published'),
  };
}

export async function fetchPublicSiteData(): Promise<PublicSiteData & { fromFirestore: boolean }> {
  let settingsSnap;
  try {
    settingsSnap = await getDoc(doc(db, 'firmSettings', 'primary'));
  } catch (err) {
    handleFirestoreError(err, OperationType.GET, 'firmSettings/primary');
  }

  if (!settingsSnap.exists()) {
    return {
      ...getBundledPublicDefaults(),
      fromFirestore: false,
    };
  }

  const rawSettings = settingsSnap.data();
  const settings: FirmSettings = {
    ...INITIAL_SETTINGS,
    ...(rawSettings as Partial<FirmSettings>),
    updatedAt: toIsoString(rawSettings.updatedAt),
  };

  try {
    const [
      catSnap,
      srvSnap,
      paSnap,
      advSnap,
      jurSnap,
      artSnap,
      faqSnap,
      csSnap,
    ] = await Promise.all([
      getDocs(query(collection(db, 'categories'), where('order', '>=', 0), limit(100))).catch((e) =>
        handleFirestoreError(e, OperationType.LIST, 'categories')
      ),
      getDocs(query(collection(db, 'services'), where('status', '==', 'published'), limit(150))).catch(
        (e) => handleFirestoreError(e, OperationType.LIST, 'services')
      ),
      getDocs(query(collection(db, 'practiceAreas'), where('order', '>=', 0), limit(50))).catch((e) =>
        handleFirestoreError(e, OperationType.LIST, 'practiceAreas')
      ),
      getDocs(
        query(collection(db, 'advocates'), where('verifiedForPublication', '==', true), limit(50))
      ).catch((e) => handleFirestoreError(e, OperationType.LIST, 'advocates')),
      getDocs(query(collection(db, 'jurisdictions'), where('name', '>=', ''), limit(50))).catch((e) =>
        handleFirestoreError(e, OperationType.LIST, 'jurisdictions')
      ),
      getDocs(query(collection(db, 'articles'), where('status', '==', 'published'), limit(100))).catch(
        (e) => handleFirestoreError(e, OperationType.LIST, 'articles')
      ),
      getDocs(query(collection(db, 'faqs'), where('order', '>=', 0), limit(100))).catch((e) =>
        handleFirestoreError(e, OperationType.LIST, 'faqs')
      ),
      getDocs(query(collection(db, 'caseStudies'), where('status', '==', 'published'), limit(100))).catch(
        (e) => handleFirestoreError(e, OperationType.LIST, 'caseStudies')
      ),
    ]);

    const categories = catSnap.docs
      .map((d) => d.data() as ServiceCategory)
      .sort((a, b) => a.order - b.order);

    const services = srvSnap.docs.map((d) => {
      const data = d.data();
      return {
        ...(data as Omit<LegalService, 'updatedAt'>),
        updatedAt: toIsoString(data.updatedAt),
      };
    });

    const practiceAreas = paSnap.docs
      .map((d) => d.data() as PracticeArea)
      .sort((a, b) => a.order - b.order);

    const advocates = advSnap.docs
      .map((d) => d.data() as AdvocateProfile)
      .sort((a, b) => a.order - b.order);

    const jurisdictions = jurSnap.docs.map((d) => d.data() as Jurisdiction);
    const articles = artSnap.docs.map((d) => d.data() as LegalArticle);
    const faqs = faqSnap.docs
      .map((d) => d.data() as FAQItem)
      .sort((a, b) => a.order - b.order);
    const caseStudies = csSnap.docs.map((d) => d.data() as CaseStudy);

    return {
      settings,
      categories,
      services,
      practiceAreas,
      advocates,
      jurisdictions,
      articles,
      faqs,
      caseStudies,
      fromFirestore: true,
    };
  } catch (err) {
    if (err instanceof Error && err.message.startsWith('{')) {
      throw err;
    }
    handleFirestoreError(err, OperationType.LIST, 'publicSiteData');
  }
}

export async function submitPublicEnquiry(input: {
  fullName: string;
  email: string;
  phone: string;
  city: string;
  subject: string;
  legalArea: string;
  message: string;
  bciAcknowledged: boolean;
}): Promise<{ referenceCode: string; message: string }> {
  const id = makeId('enq');
  const randomSuffix = Math.random().toString(16).slice(2, 8).toUpperCase().padEnd(6, '0');
  const referenceCode = `VC-${new Date().getFullYear()}-${randomSuffix}`;

  const payload = {
    id,
    referenceCode,
    fullName: sanitizeText(input.fullName, 120),
    email: sanitizeText(input.email, 160).toLowerCase(),
    phone: sanitizeText(input.phone, 30),
    city: sanitizeText(input.city, 100),
    subject: sanitizeText(input.subject, 180),
    legalArea: sanitizeText(input.legalArea, 120),
    message: sanitizeText(input.message, 3000),
    bciAcknowledged: input.bciAcknowledged === true,
    status: 'new' as EnquiryStatus,
    adminNotes: '',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(doc(db, 'enquiries', id), payload);
    return {
      referenceCode,
      message: `Your enquiry (${referenceCode}) has been recorded confidentially in the Chambers database and routed for review.`,
    };
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, `enquiries/${id}`);
  }
}

export async function checkIsVerifiedAdmin(uid: string, email: string | null, emailVerified: boolean): Promise<boolean> {
  if (!emailVerified) return false;
  if (email === 'arunkumarmarketonic@gmail.com') return true;
  try {
    const adminDoc = await getDoc(doc(db, 'admins', uid));
    return adminDoc.exists() && adminDoc.data()?.active === true;
  } catch {
    return false;
  }
}

export async function seedFirestoreCatalogIfNeeded(adminUid: string): Promise<boolean> {
  let seedSnap;
  try {
    seedSnap = await getDoc(doc(db, 'meta', 'seedStatus'));
  } catch (err) {
    handleFirestoreError(err, OperationType.GET, 'meta/seedStatus');
  }

  if (seedSnap.exists()) {
    return false;
  }

  const batch = writeBatch(db);

  batch.set(doc(db, 'firmSettings', 'primary'), {
    ...INITIAL_SETTINGS,
    updatedAt: serverTimestamp(),
  });

  for (const cat of INITIAL_CATEGORIES) {
    batch.set(doc(db, 'categories', cat.id), cat);
  }
  for (const srv of INITIAL_SERVICES) {
    batch.set(doc(db, 'services', srv.id), {
      ...srv,
      updatedAt: serverTimestamp(),
    });
  }
  for (const pa of INITIAL_PRACTICE_AREAS) {
    batch.set(doc(db, 'practiceAreas', pa.id), pa);
  }
  for (const adv of INITIAL_ADVOCATES) {
    batch.set(doc(db, 'advocates', adv.id), adv);
  }
  for (const jur of INITIAL_JURISDICTIONS) {
    batch.set(doc(db, 'jurisdictions', jur.id), jur);
  }
  for (const art of INITIAL_ARTICLES) {
    batch.set(doc(db, 'articles', art.id), art);
  }
  for (const faq of INITIAL_FAQS) {
    batch.set(doc(db, 'faqs', faq.id), faq);
  }
  for (const cs of INITIAL_CASE_STUDIES) {
    batch.set(doc(db, 'caseStudies', cs.id), cs);
  }

  batch.set(doc(db, 'meta', 'seedStatus'), {
    seeded: true,
    seededBy: adminUid,
    seededAt: serverTimestamp(),
  });

  try {
    await batch.commit();
    return true;
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, 'meta/seedStatus');
  }
}

export async function fetchAdminDashboardData(): Promise<
  AdminDashboardData & { isSeeded: boolean }
> {
  const [
    settingsSnap,
    seedSnap,
    catSnap,
    srvSnap,
    paSnap,
    advSnap,
    jurSnap,
    artSnap,
    faqSnap,
    csSnap,
    enqSnap,
  ] = await Promise.all([
    getDoc(doc(db, 'firmSettings', 'primary')).catch((e) =>
      handleFirestoreError(e, OperationType.GET, 'firmSettings/primary')
    ),
    getDoc(doc(db, 'meta', 'seedStatus')).catch((e) =>
      handleFirestoreError(e, OperationType.GET, 'meta/seedStatus')
    ),
    getDocs(query(collection(db, 'categories'), limit(150))).catch((e) =>
      handleFirestoreError(e, OperationType.LIST, 'categories')
    ),
    getDocs(query(collection(db, 'services'), limit(200))).catch((e) =>
      handleFirestoreError(e, OperationType.LIST, 'services')
    ),
    getDocs(query(collection(db, 'practiceAreas'), limit(50))).catch((e) =>
      handleFirestoreError(e, OperationType.LIST, 'practiceAreas')
    ),
    getDocs(query(collection(db, 'advocates'), limit(100))).catch((e) =>
      handleFirestoreError(e, OperationType.LIST, 'advocates')
    ),
    getDocs(query(collection(db, 'jurisdictions'), limit(50))).catch((e) =>
      handleFirestoreError(e, OperationType.LIST, 'jurisdictions')
    ),
    getDocs(query(collection(db, 'articles'), limit(150))).catch((e) =>
      handleFirestoreError(e, OperationType.LIST, 'articles')
    ),
    getDocs(query(collection(db, 'faqs'), limit(150))).catch((e) =>
      handleFirestoreError(e, OperationType.LIST, 'faqs')
    ),
    getDocs(query(collection(db, 'caseStudies'), limit(150))).catch((e) =>
      handleFirestoreError(e, OperationType.LIST, 'caseStudies')
    ),
    getDocs(query(collection(db, 'enquiries'), limit(200))).catch((e) =>
      handleFirestoreError(e, OperationType.LIST, 'enquiries')
    ),
  ]);

  const settings: FirmSettings = settingsSnap.exists()
    ? {
        ...INITIAL_SETTINGS,
        ...(settingsSnap.data() as Partial<FirmSettings>),
        updatedAt: toIsoString(settingsSnap.data().updatedAt),
      }
    : INITIAL_SETTINGS;

  const categories = catSnap.docs
    .map((d) => d.data() as ServiceCategory)
    .sort((a, b) => a.order - b.order);

  const allServices = srvSnap.docs.map((d) => {
    const data = d.data();
    return {
      ...(data as Omit<LegalService, 'updatedAt'>),
      updatedAt: toIsoString(data.updatedAt),
    };
  });

  const practiceAreas = paSnap.docs
    .map((d) => d.data() as PracticeArea)
    .sort((a, b) => a.order - b.order);

  const allAdvocates = advSnap.docs
    .map((d) => d.data() as AdvocateProfile)
    .sort((a, b) => a.order - b.order);

  const jurisdictions = jurSnap.docs.map((d) => d.data() as Jurisdiction);
  const allArticles = artSnap.docs.map((d) => d.data() as LegalArticle);
  const faqs = faqSnap.docs
    .map((d) => d.data() as FAQItem)
    .sort((a, b) => a.order - b.order);
  const allCaseStudies = csSnap.docs.map((d) => d.data() as CaseStudy);

  const enquiries: EnquiryRecord[] = enqSnap.docs
    .map((d) => {
      const data = d.data();
      return {
        ...(data as Omit<EnquiryRecord, 'createdAt' | 'updatedAt'>),
        createdAt: toIsoString(data.createdAt),
        updatedAt: toIsoString(data.updatedAt),
      };
    })
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  return {
    settings,
    categories,
    services: allServices.filter((s) => s.status === 'published'),
    practiceAreas,
    advocates: allAdvocates.filter((a) => a.verifiedForPublication),
    jurisdictions,
    articles: allArticles.filter((a) => a.status === 'published'),
    faqs,
    caseStudies: allCaseStudies.filter((c) => c.status === 'published'),
    enquiries,
    allServices,
    allAdvocates,
    allArticles,
    allCaseStudies,
    envPasscodeConfigured: false,
    isSeeded: seedSnap.exists(),
  };
}

// ==================== ADMIN WRITE OPERATIONS ====================

export async function saveFirmSettingsToFirestore(
  form: FirmSettings,
  current: FirmSettings
): Promise<void> {
  const payload = {
    firmName: sanitizeText(form.firmName, 120) || current.firmName,
    shortName: sanitizeText(form.shortName, 80) || current.shortName,
    establishedNote: sanitizeText(form.establishedNote, 160) || current.establishedNote,
    phone: sanitizeText(form.phone, 40) || current.phone,
    secondaryPhone: sanitizeText(form.secondaryPhone, 40),
    email: sanitizeText(form.email, 160) || current.email,
    adminNotificationEmail:
      sanitizeText(form.adminNotificationEmail, 160) || current.adminNotificationEmail,
    officeAddress: sanitizeText(form.officeAddress, 250) || current.officeAddress,
    city: sanitizeText(form.city, 80) || current.city,
    state: sanitizeText(form.state, 80) || current.state,
    postalCode: sanitizeText(form.postalCode, 20) || current.postalCode,
    officeHours: sanitizeText(form.officeHours, 160) || current.officeHours,
    mapEmbedQuery: sanitizeText(form.mapEmbedQuery, 200) || current.mapEmbedQuery,
    heroTitle: sanitizeText(form.heroTitle, 200) || current.heroTitle,
    heroSubtitle: sanitizeText(form.heroSubtitle, 500) || current.heroSubtitle,
    aboutIntro: sanitizeText(form.aboutIntro, 1500) || current.aboutIntro,
    aboutPhilosophy: sanitizeText(form.aboutPhilosophy, 1500) || current.aboutPhilosophy,
    aboutValues: (form.aboutValues || current.aboutValues).slice(0, 10).map((v) => ({
      title: sanitizeText(v.title, 100),
      description: sanitizeText(v.description, 400),
    })),
    bciDisclaimer: sanitizeText(form.bciDisclaimer, 2000) || current.bciDisclaimer,
    socialLinks: {
      linkedin: isValidHttpUrl(sanitizeText(form.socialLinks?.linkedin, 300))
        ? sanitizeText(form.socialLinks?.linkedin, 300)
        : current.socialLinks.linkedin,
      x: isValidHttpUrl(sanitizeText(form.socialLinks?.x, 300))
        ? sanitizeText(form.socialLinks?.x, 300)
        : current.socialLinks.x,
    },
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(doc(db, 'firmSettings', 'primary'), payload);
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, 'firmSettings/primary');
  }
}

export async function createCategoryInFirestore(
  name: string,
  description: string,
  nextOrder: number
): Promise<void> {
  const id = makeId('cat');
  const cleanName = sanitizeText(name, 100);
  try {
    await setDoc(doc(db, 'categories', id), {
      id,
      name: cleanName,
      slug: slugify(cleanName),
      description: sanitizeText(description, 300),
      order: Math.min(Math.max(nextOrder, 0), 500),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, `categories/${id}`);
  }
}

export async function deleteCategoryInFirestore(id: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'categories', id));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `categories/${id}`);
  }
}

export async function upsertServiceInFirestore(
  existingId: string | null,
  input: {
    title: string;
    categoryId: string;
    shortDescription: string;
    introduction: string;
    detailedInfo: string;
    relevantLegalInfo: string[];
    status: 'published' | 'draft';
  },
  existingService?: LegalService | null
): Promise<void> {
  const id = existingId || makeId('srv');
  const title = sanitizeText(input.title, 180);
  const relevantLegalInfo = input.relevantLegalInfo
    .map((x) => sanitizeText(x, 240))
    .filter(Boolean)
    .slice(0, 20);

  if (existingId && existingService) {
    try {
      await updateDoc(doc(db, 'services', existingId), {
        title: title || existingService.title,
        slug: existingService.slug,
        categoryId: sanitizeText(input.categoryId, 128) || existingService.categoryId,
        shortDescription: sanitizeText(input.shortDescription, 350),
        introduction: sanitizeText(input.introduction, 1500),
        detailedInfo: sanitizeText(input.detailedInfo, 3000),
        relevantLegalInfo,
        proceduralOutline: (existingService.proceduralOutline || []).slice(0, 20),
        relatedServiceIds: (existingService.relatedServiceIds || []).slice(0, 20),
        faqs: (existingService.faqs || []).slice(0, 20),
        featuredImage: existingService.featuredImage || ABOUT_LIBRARY_IMAGE,
        status: input.status,
        updatedAt: serverTimestamp(),
      });
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `services/${existingId}`);
    }
    return;
  }

  try {
    await setDoc(doc(db, 'services', id), {
      id,
      title,
      slug: slugify(title),
      categoryId: sanitizeText(input.categoryId, 128),
      shortDescription: sanitizeText(input.shortDescription, 350),
      introduction: sanitizeText(input.introduction, 1500),
      detailedInfo: sanitizeText(input.detailedInfo, 3000),
      relevantLegalInfo,
      proceduralOutline: [],
      relatedServiceIds: [],
      faqs: [],
      featuredImage: ABOUT_LIBRARY_IMAGE,
      status: input.status,
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, `services/${id}`);
  }
}

export async function deleteServiceInFirestore(id: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'services', id));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `services/${id}`);
  }
}

export async function upsertAdvocateInFirestore(
  existingAdvocate: AdvocateProfile | null,
  input: {
    name: string;
    designation: string;
    qualifications: string;
    barEnrolmentNumber: string;
    barCouncilState: string;
    profileBio: string;
    verifiedForPublication: boolean;
  },
  nextOrder: number
): Promise<void> {
  if (existingAdvocate) {
    try {
      await updateDoc(doc(db, 'advocates', existingAdvocate.id), {
        name: sanitizeText(input.name, 120) || existingAdvocate.name,
        designation: sanitizeText(input.designation, 140),
        qualifications: sanitizeText(input.qualifications, 200),
        barEnrolmentNumber:
          sanitizeText(input.barEnrolmentNumber, 120) || existingAdvocate.barEnrolmentNumber,
        barCouncilState: sanitizeText(input.barCouncilState, 120),
        practiceAreas: (existingAdvocate.practiceAreas || []).slice(0, 20),
        courtsOfAppearance: (existingAdvocate.courtsOfAppearance || []).slice(0, 20),
        profileBio: sanitizeText(input.profileBio, 1500),
        chamberEmail: existingAdvocate.chamberEmail || '',
        photoUrl: existingAdvocate.photoUrl || ADVOCATE_MALE_SENIOR,
        verifiedForPublication: input.verifiedForPublication === true,
        order: existingAdvocate.order,
      });
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `advocates/${existingAdvocate.id}`);
    }
    return;
  }

  const id = makeId('adv');
  try {
    await setDoc(doc(db, 'advocates', id), {
      id,
      name: sanitizeText(input.name, 120),
      designation: sanitizeText(input.designation, 140),
      qualifications: sanitizeText(input.qualifications, 200),
      barEnrolmentNumber:
        sanitizeText(input.barEnrolmentNumber, 120) || '[Pending Chamber Verification]',
      barCouncilState: sanitizeText(input.barCouncilState, 120),
      practiceAreas: [],
      courtsOfAppearance: [],
      profileBio: sanitizeText(input.profileBio, 1500),
      chamberEmail: '',
      photoUrl: ADVOCATE_MALE_SENIOR,
      verifiedForPublication: input.verifiedForPublication === true,
      order: Math.min(Math.max(nextOrder, 0), 500),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, `advocates/${id}`);
  }
}

export async function toggleAdvocateVerificationInFirestore(
  advocateId: string,
  verified: boolean
): Promise<void> {
  try {
    await updateDoc(doc(db, 'advocates', advocateId), {
      verifiedForPublication: verified,
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `advocates/${advocateId}`);
  }
}

export async function deleteAdvocateInFirestore(id: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'advocates', id));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `advocates/${id}`);
  }
}

export async function createArticleInFirestore(input: {
  title: string;
  category: string;
  authorName: string;
  summary: string;
  content: string[];
}): Promise<void> {
  const id = makeId('art');
  const title = sanitizeText(input.title, 200);
  try {
    await setDoc(doc(db, 'articles', id), {
      id,
      title,
      slug: slugify(title),
      category: sanitizeText(input.category, 100) || 'Civil Law',
      authorId: 'adv-1',
      authorName: sanitizeText(input.authorName, 120) || 'Vidhi Chambers Research Desk',
      publishedAt: new Date().toISOString().slice(0, 10),
      readingTime: '5 min read',
      summary: sanitizeText(input.summary, 500),
      content: input.content.map((p) => sanitizeText(p, 2500)).filter(Boolean).slice(0, 30),
      statutesReferenced: [],
      featuredImage: ABOUT_LIBRARY_IMAGE,
      status: 'published',
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, `articles/${id}`);
  }
}

export async function deleteArticleInFirestore(id: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'articles', id));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `articles/${id}`);
  }
}

export async function createFaqInFirestore(
  category: string,
  question: string,
  answer: string,
  nextOrder: number
): Promise<void> {
  const id = makeId('faq');
  try {
    await setDoc(doc(db, 'faqs', id), {
      id,
      category: sanitizeText(category, 100) || 'General',
      question: sanitizeText(question, 300),
      answer: sanitizeText(answer, 1500),
      order: Math.min(Math.max(nextOrder, 0), 500),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, `faqs/${id}`);
  }
}

export async function deleteFaqInFirestore(id: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'faqs', id));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `faqs/${id}`);
  }
}

export async function createCaseStudyInFirestore(input: {
  title: string;
  category: string;
  forum: string;
  year: string;
  summary: string;
  legalIssue: string;
  proceduralApproach: string[];
  outcomeNote: string;
}): Promise<void> {
  const id = makeId('cs');
  const title = sanitizeText(input.title, 200);
  try {
    await setDoc(doc(db, 'caseStudies', id), {
      id,
      title,
      slug: slugify(title),
      category: sanitizeText(input.category, 100) || 'Civil Law',
      forum: sanitizeText(input.forum, 140) || 'High Court',
      year: sanitizeText(input.year, 10) || String(new Date().getFullYear()),
      summary: sanitizeText(input.summary, 500),
      legalIssue: sanitizeText(input.legalIssue, 1500),
      proceduralApproach: input.proceduralApproach
        .map((p) => sanitizeText(p, 300))
        .filter(Boolean)
        .slice(0, 20),
      outcomeNote: sanitizeText(input.outcomeNote, 1000),
      statutesReferenced: [],
      featuredImage: COURTHOUSE_IMAGE,
      status: 'published',
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, `caseStudies/${id}`);
  }
}

export async function deleteCaseStudyInFirestore(id: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'caseStudies', id));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `caseStudies/${id}`);
  }
}

export async function updateEnquiryInFirestore(
  id: string,
  status: EnquiryStatus,
  adminNotes: string
): Promise<void> {
  try {
    await updateDoc(doc(db, 'enquiries', id), {
      status,
      adminNotes: sanitizeText(adminNotes, 1500),
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `enquiries/${id}`);
  }
}

export async function deleteEnquiryInFirestore(id: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'enquiries', id));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `enquiries/${id}`);
  }
}
