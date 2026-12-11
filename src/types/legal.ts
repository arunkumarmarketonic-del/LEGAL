export interface FirmSettings {
  firmName: string;
  shortName: string;
  establishedNote: string;
  phone: string;
  secondaryPhone: string;
  email: string;
  adminNotificationEmail: string;
  officeAddress: string;
  city: string;
  state: string;
  postalCode: string;
  officeHours: string;
  mapEmbedQuery: string;
  heroTitle: string;
  heroSubtitle: string;
  aboutIntro: string;
  aboutPhilosophy: string;
  aboutValues: Array<{ title: string; description: string }>;
  bciDisclaimer: string;
  socialLinks: {
    linkedin: string;
    x: string;
  };
  updatedAt: string;
}

export interface ServiceCategory {
  id: string;
  name: string;
  slug: string;
  description: string;
  order: number;
}

export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface LegalService {
  id: string;
  title: string;
  slug: string;
  categoryId: string;
  shortDescription: string;
  introduction: string;
  detailedInfo: string;
  relevantLegalInfo: string[];
  proceduralOutline: string[];
  relatedServiceIds: string[];
  faqs: ServiceFAQ[];
  featuredImage: string;
  status: 'published' | 'draft';
  updatedAt: string;
}

export interface PracticeArea {
  id: string;
  title: string;
  slug: string;
  summary: string;
  categoryIds: string[];
  keyFocus: string[];
  order: number;
}

export interface AdvocateProfile {
  id: string;
  name: string;
  designation: string;
  qualifications: string;
  barEnrolmentNumber: string;
  barCouncilState: string;
  practiceAreas: string[];
  courtsOfAppearance: string[];
  profileBio: string;
  chamberEmail: string;
  photoUrl: string;
  verifiedForPublication: boolean;
  order: number;
}

export interface Jurisdiction {
  id: string;
  name: string;
  tier: string;
  location: string;
  scope: string;
}

export interface LegalArticle {
  id: string;
  title: string;
  slug: string;
  category: string;
  authorId: string;
  authorName: string;
  publishedAt: string;
  readingTime: string;
  summary: string;
  content: string[];
  statutesReferenced: string[];
  featuredImage: string;
  status: 'published' | 'draft';
}

export interface FAQItem {
  id: string;
  category: string;
  question: string;
  answer: string;
  order: number;
}

export interface CaseStudy {
  id: string;
  title: string;
  slug: string;
  category: string;
  forum: string;
  year: string;
  summary: string;
  legalIssue: string;
  proceduralApproach: string[];
  outcomeNote: string;
  statutesReferenced: string[];
  featuredImage: string;
  status: 'published' | 'draft';
}

export type EnquiryStatus = 'new' | 'reviewed' | 'responded' | 'archived';

export interface EnquiryRecord {
  id: string;
  referenceCode: string;
  fullName: string;
  email: string;
  phone: string;
  city: string;
  subject: string;
  legalArea: string;
  message: string;
  bciAcknowledged: boolean;
  status: EnquiryStatus;
  adminNotes: string;
  createdAt: string;
  updatedAt: string;
}

export interface PublicSiteData {
  settings: FirmSettings;
  categories: ServiceCategory[];
  services: LegalService[];
  practiceAreas: PracticeArea[];
  advocates: AdvocateProfile[];
  jurisdictions: Jurisdiction[];
  articles: LegalArticle[];
  faqs: FAQItem[];
  caseStudies: CaseStudy[];
}

export interface AdminDashboardData extends PublicSiteData {
  enquiries: EnquiryRecord[];
  allServices: LegalService[];
  allAdvocates: AdvocateProfile[];
  allArticles: LegalArticle[];
  allCaseStudies: CaseStudy[];
  envPasscodeConfigured: boolean;
}

export interface AdminAuthStatus {
  needsSetup: boolean;
  envPasscodeConfigured: boolean;
  authenticated: boolean;
}
