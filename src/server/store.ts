import crypto from 'crypto';
import fs from 'fs/promises';
import path from 'path';
import type {
  AdminDashboardData,
  AdvocateProfile,
  CaseStudy,
  EnquiryRecord,
  FAQItem,
  FirmSettings,
  Jurisdiction,
  LegalArticle,
  LegalService,
  PracticeArea,
  PublicSiteData,
  ServiceCategory,
} from '../types/legal';
import {
  INITIAL_ADVOCATES,
  INITIAL_ARTICLES,
  INITIAL_CASE_STUDIES,
  INITIAL_CATEGORIES,
  INITIAL_FAQS,
  INITIAL_JURISDICTIONS,
  INITIAL_PRACTICE_AREAS,
  INITIAL_SERVICES,
  INITIAL_SETTINGS,
} from './seedData';

interface PersistedDatabase {
  settings: FirmSettings;
  categories: ServiceCategory[];
  services: LegalService[];
  practiceAreas: PracticeArea[];
  advocates: AdvocateProfile[];
  jurisdictions: Jurisdiction[];
  articles: LegalArticle[];
  faqs: FAQItem[];
  caseStudies: CaseStudy[];
  enquiries: EnquiryRecord[];
  adminCredentialHash: string | null;
}

const DATA_DIR = path.resolve(process.cwd(), 'data');
const DB_FILE = path.join(DATA_DIR, 'chambers-store.json');

// Session signing secret: uses env var if provided, otherwise ephemeral per-process CSPRNG fallback
const SESSION_SECRET =
  process.env.SESSION_SECRET && process.env.SESSION_SECRET.trim().length >= 16
    ? process.env.SESSION_SECRET.trim()
    : crypto.randomBytes(32).toString('hex');

const SESSION_TTL_MS = 1000 * 60 * 60 * 8; // 8 hours
const activeSessions = new Map<string, number>();

let writeChain: Promise<void> = Promise.resolve();
let cachedDb: PersistedDatabase | null = null;

function createSeedDatabase(): PersistedDatabase {
  return {
    settings: INITIAL_SETTINGS,
    categories: INITIAL_CATEGORIES,
    services: INITIAL_SERVICES,
    practiceAreas: INITIAL_PRACTICE_AREAS,
    advocates: INITIAL_ADVOCATES,
    jurisdictions: INITIAL_JURISDICTIONS,
    articles: INITIAL_ARTICLES,
    faqs: INITIAL_FAQS,
    caseStudies: INITIAL_CASE_STUDIES,
    enquiries: [],
    adminCredentialHash: null,
  };
}

export async function loadDatabase(): Promise<PersistedDatabase> {
  if (cachedDb) {
    return cachedDb;
  }
  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    const raw = await fs.readFile(DB_FILE, 'utf-8');
    const parsed = JSON.parse(raw) as PersistedDatabase;
    cachedDb = {
      ...createSeedDatabase(),
      ...parsed,
      caseStudies:
        Array.isArray(parsed.caseStudies) && parsed.caseStudies.length > 0
          ? parsed.caseStudies
          : INITIAL_CASE_STUDIES,
      settings: { ...INITIAL_SETTINGS, ...(parsed.settings || {}) },
    };
    return cachedDb;
  } catch {
    const seeded = createSeedDatabase();
    cachedDb = seeded;
    await persistDatabase(seeded);
    return seeded;
  }
}

async function persistDatabase(db: PersistedDatabase): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  const tempFile = `${DB_FILE}.${crypto.randomUUID()}.tmp`;
  await fs.writeFile(tempFile, JSON.stringify(db, null, 2), 'utf-8');
  await fs.rename(tempFile, DB_FILE);
}

export async function mutateDatabase<T>(
  mutator: (db: PersistedDatabase) => Promise<T> | T
): Promise<T> {
  let result!: T;
  writeChain = writeChain.then(async () => {
    const db = await loadDatabase();
    result = await mutator(db);
    await persistDatabase(db);
  });
  await writeChain;
  return result;
}

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

export function verifyPassword(password: string, storedHash: string): boolean {
  const parts = storedHash.split(':');
  if (parts.length !== 2) return false;
  const [salt, keyHex] = parts;
  const keyBuf = Buffer.from(keyHex, 'hex');
  const derived = crypto.scryptSync(password, salt, 64);
  if (keyBuf.length !== derived.length) return false;
  return crypto.timingSafeEqual(keyBuf, derived);
}

export function getEnvAdminPasscode(): string {
  return (process.env.ADMIN_PASSCODE || '').trim();
}

export function createAdminSession(): string {
  const nonce = crypto.randomBytes(24).toString('hex');
  const expiresAt = Date.now() + SESSION_TTL_MS;
  const payload = `${nonce}.${expiresAt}`;
  const sig = crypto.createHmac('sha256', SESSION_SECRET).update(payload).digest('hex');
  const token = `${payload}.${sig}`;
  activeSessions.set(token, expiresAt);
  return token;
}

export function verifyAdminSession(authHeader?: string): boolean {
  if (!authHeader || !authHeader.startsWith('Bearer ')) return false;
  const token = authHeader.slice(7).trim();
  const expiresAt = activeSessions.get(token);
  if (!expiresAt) return false;
  if (Date.now() > expiresAt) {
    activeSessions.delete(token);
    return false;
  }
  const parts = token.split('.');
  if (parts.length !== 3) return false;
  const [nonce, expStr, sig] = parts;
  const expectedSig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(`${nonce}.${expStr}`)
    .digest('hex');
  const a = Buffer.from(sig, 'hex');
  const b = Buffer.from(expectedSig, 'hex');
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return false;
  }
  return true;
}

export function revokeAdminSession(authHeader?: string): void {
  if (!authHeader || !authHeader.startsWith('Bearer ')) return;
  const token = authHeader.slice(7).trim();
  activeSessions.delete(token);
}

export function sanitizeText(input: unknown, maxLen = 2000): string {
  if (typeof input !== 'string') return '';
  return input.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim().slice(0, maxLen);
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

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
}

export async function getPublicSiteData(): Promise<PublicSiteData> {
  const db = await loadDatabase();
  return {
    settings: db.settings,
    categories: [...db.categories].sort((a, b) => a.order - b.order),
    services: db.services.filter((s) => s.status === 'published'),
    practiceAreas: [...db.practiceAreas].sort((a, b) => a.order - b.order),
    advocates: [...db.advocates]
      .filter((a) => a.verifiedForPublication)
      .sort((a, b) => a.order - b.order),
    jurisdictions: db.jurisdictions,
    articles: db.articles.filter((a) => a.status === 'published'),
    faqs: [...db.faqs].sort((a, b) => a.order - b.order),
    caseStudies: (db.caseStudies || []).filter((c) => c.status === 'published'),
  };
}

export async function getAdminDashboardData(): Promise<AdminDashboardData> {
  const db = await loadDatabase();
  const publicData = await getPublicSiteData();
  return {
    ...publicData,
    enquiries: [...db.enquiries].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    ),
    allServices: db.services,
    allAdvocates: [...db.advocates].sort((a, b) => a.order - b.order),
    allArticles: db.articles,
    allCaseStudies: db.caseStudies || [],
    envPasscodeConfigured: getEnvAdminPasscode().length > 0,
  };
}
