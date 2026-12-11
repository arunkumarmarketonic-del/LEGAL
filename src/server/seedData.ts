import type {
  AdvocateProfile,
  CaseStudy,
  FAQItem,
  FirmSettings,
  Jurisdiction,
  LegalArticle,
  LegalService,
  PracticeArea,
  ServiceCategory,
} from '../types/legal';

export const HERO_IMAGE = '/src/assets/images/hero_law_chambers_1796905384541.jpg';
export const ABOUT_LIBRARY_IMAGE = '/src/assets/images/about_legal_library_1796905385183.jpg';
export const COURTHOUSE_IMAGE = '/src/assets/images/courthouse_architecture_1796905387040.jpg';
export const ADVOCATE_MALE_SENIOR = '/src/assets/images/advocate_senior_male_1796905384848.jpg';
export const ADVOCATE_FEMALE_PARTNER = '/src/assets/images/advocate_partner_female_1796905385486.jpg';
export const ADVOCATE_MALE_COUNSEL = '/src/assets/images/advocate_counsel_male_1796905385223.jpg';

export const INITIAL_SETTINGS: FirmSettings = {
  firmName: 'Vidhi Chambers',
  shortName: 'Vidhi Chambers',
  establishedNote: 'Advocates & Legal Counsel · New Delhi & Mumbai Chambers',
  phone: '+91 11 4000 2840',
  secondaryPhone: '+91 22 4000 8190',
  email: 'chambers@vidhichambers.example',
  adminNotificationEmail: 'intake@vidhichambers.example',
  officeAddress: 'Chamber No. 412, Tolstoy Marg, Connaught Place',
  city: 'New Delhi',
  state: 'Delhi',
  postalCode: '110001',
  officeHours: 'Monday to Saturday · 09:30 AM – 06:30 PM IST (By Appointment)',
  mapEmbedQuery: 'Tolstoy Marg, Connaught Place, New Delhi 110001',
  heroTitle: 'Principled Legal Counsel Across Litigation, Advisory & Dispute Resolution',
  heroSubtitle:
    'Providing structured legal representation, statutory compliance advisory, and chamber-led advocacy before Indian courts and tribunals in strict accordance with Bar Council of India standards.',
  aboutIntro:
    'Vidhi Chambers is an independent legal practice structured around disciplined legal research, statutory precision, and transparent client communication. Our chambers advise individuals, enterprises, and institutions across civil, commercial, constitutional, regulatory, and family jurisdictions.',
  aboutPhilosophy:
    'Every legal matter requires careful examination of primary facts, applicable statutory provisions, and binding judicial precedent before a course of action is recommended. We prioritize clear procedural timelines, candid risk assessments, and thorough documentation.',
  aboutValues: [
    {
      title: 'Statutory Rigour',
      description:
        'Pleadings, legal notices, and commercial agreements are drafted with close adherence to current statutes and procedural codes.',
    },
    {
      title: 'Client Confidentiality',
      description:
        'All communications, briefs, and matter enquiries are handled under strict professional privilege and secure chamber protocols.',
    },
    {
      title: 'Procedural Transparency',
      description:
        'Clients receive clear explanations of forum jurisdiction, limitation periods, filing requirements, and expected procedural stages.',
    },
  ],
  bciDisclaimer:
    'As per the rules of the Bar Council of India, advocates and law firms are not permitted to solicit work or advertise. This website is maintained solely for informational purposes to provide factual details about Vidhi Chambers, its practice areas, and legal resources upon the visitor’s own request. Nothing herein constitutes legal advice or establishes an advocate-client relationship.',
  socialLinks: {
    linkedin: 'https://www.linkedin.com',
    x: 'https://x.com',
  },
  updatedAt: '2026-12-01T09:00:00.000Z',
};

export const INITIAL_CATEGORIES: ServiceCategory[] = [
  { id: 'cat-1', name: 'Civil Law', slug: 'civil-law', description: 'Suits for recovery, injunctions, declarations, and civil appeals.', order: 1 },
  { id: 'cat-2', name: 'Criminal Law', slug: 'criminal-law', description: 'Trial defense, quashing petitions, and statutory criminal representation.', order: 2 },
  { id: 'cat-3', name: 'Family Law', slug: 'family-law', description: 'Guardianship, custody, maintenance, and succession proceedings.', order: 3 },
  { id: 'cat-4', name: 'Divorce and Matrimonial Matters', slug: 'divorce-matrimonial', description: 'Mutual consent, contested petitions, and matrimonial settlements.', order: 4 },
  { id: 'cat-5', name: 'Property and Real Estate Law', slug: 'property-real-estate', description: 'Title verification, RERA disputes, partition suits, and conveyancing.', order: 5 },
  { id: 'cat-6', name: 'Corporate and Business Law', slug: 'corporate-business', description: 'Entity structuring, governance, commercial disputes, and NCLT matters.', order: 6 },
  { id: 'cat-7', name: 'Consumer Protection Law', slug: 'consumer-protection', description: 'Complaints and appeals before District, State, and National Commissions.', order: 7 },
  { id: 'cat-8', name: 'Banking and Finance Law', slug: 'banking-finance', description: 'DRT proceedings, SARFAESI representation, and debt restructuring.', order: 8 },
  { id: 'cat-9', name: 'Cheque Bounce Matters', slug: 'cheque-bounce', description: 'Prosecution and defence under Section 138 of the Negotiable Instruments Act.', order: 9 },
  { id: 'cat-10', name: 'Arbitration and Mediation', slug: 'arbitration-mediation', description: 'Domestic arbitration, Section 9/11/34 applications, and mediation.', order: 10 },
  { id: 'cat-11', name: 'Labour and Employment Law', slug: 'labour-employment', description: 'Employment contracts, POSH compliance, and industrial disputes.', order: 11 },
  { id: 'cat-12', name: 'Cyber Law', slug: 'cyber-law', description: 'IT Act compliance, digital fraud reporting, and intermediary disputes.', order: 12 },
  { id: 'cat-13', name: 'Constitutional Law', slug: 'constitutional-law', description: 'Fundamental rights enforcement and statutory validity challenges.', order: 13 },
  { id: 'cat-14', name: 'Writ Petitions', slug: 'writ-petitions', description: 'Article 226 and Article 32 petitions before High Courts and Supreme Court.', order: 14 },
  { id: 'cat-15', name: 'Documentation and Legal Drafting', slug: 'documentation-drafting', description: 'Deeds, wills, trusts, powers of attorney, and statutory filings.', order: 15 },
  { id: 'cat-16', name: 'Legal Notices', slug: 'legal-notices', description: 'Statutory demand notices, breach notices, and structured replies.', order: 16 },
  { id: 'cat-17', name: 'Bail Matters', slug: 'bail-matters', description: 'Regular bail, anticipatory bail, and suspension of sentence applications.', order: 17 },
  { id: 'cat-18', name: 'Contract and Agreement Matters', slug: 'contract-agreement', description: 'Commercial drafting, SLA review, NDAs, and breach remedies.', order: 18 },
];

export const INITIAL_SERVICES: LegalService[] = [
  {
    id: 'srv-1',
    title: 'Civil Recovery Suits & Summary Proceedings',
    slug: 'civil-recovery-suits-summary-proceedings',
    categoryId: 'cat-1',
    shortDescription: 'Representation in money recovery suits, Order XXXVII summary suits, and decree execution.',
    introduction:
      'Commercial and personal monetary disputes frequently require formal civil proceedings when pre-litigation demand notices remain unresolved. We handle ordinary civil suits as well as summary suits under Order XXXVII of the Code of Civil Procedure, 1908.',
    detailedInfo:
      'Our chambers evaluate limitation periods, territorial and pecuniary jurisdiction, and documentary evidence—including invoices, acknowledgements of debt, and ledger statements—before drafting plaints or leave-to-defend applications. We also represent decree-holders and judgment-debtors in execution petitions.',
    relevantLegalInfo: [
      'Code of Civil Procedure, 1908 (Order VII and Order XXXVII)',
      'Limitation Act, 1963 (Three-year limitation for money recovery)',
      'Commercial Courts Act, 2015 (Pre-institution mediation mandate for specified value)',
    ],
    proceduralOutline: [
      'Audit of contracts, invoices, and limitation timeline',
      'Issuance of formal legal demand notice or pre-institution mediation filing',
      'Drafting and filing of Plaint / Summary Suit before competent Civil or Commercial Court',
      'Framing of issues, evidence affidavit, arguments, and decree execution',
    ],
    relatedServiceIds: ['srv-16', 'srv-9', 'srv-10'],
    faqs: [
      {
        question: 'When is a Summary Suit under Order XXXVII CPC maintainable?',
        answer:
          'Summary suits apply to claims founded upon bills of exchange, hundies, promissory notes, or written contracts seeking a liquidated sum with or without interest.',
      },
      {
        question: 'Is pre-institution mediation mandatory for commercial recovery?',
        answer:
          'Under Section 12A of the Commercial Courts Act, 2015, pre-institution mediation is mandatory for commercial disputes above the specified value unless urgent interim relief is sought.',
      },
    ],
    featuredImage: ABOUT_LIBRARY_IMAGE,
    status: 'published',
    updatedAt: '2026-12-01T09:00:00.000Z',
  },
  {
    id: 'srv-2',
    title: 'Permanent & Temporary Injunction Suits',
    slug: 'permanent-temporary-injunction-suits',
    categoryId: 'cat-1',
    shortDescription: 'Urgent preventive civil relief under Order XXXIX CPC and the Specific Relief Act.',
    introduction:
      'Preventive civil remedies protect possession, contractual rights, and immovable property from irreparable harm during the pendency of litigation.',
    detailedInfo:
      'We prepare applications for ad-interim and temporary injunctions under Order XXXIX Rules 1 and 2 CPC alongside substantive suits for permanent and mandatory injunctions under the Specific Relief Act, 1963.',
    relevantLegalInfo: [
      'Specific Relief Act, 1963 (Sections 36–42)',
      'Code of Civil Procedure, 1908 (Order XXXIX Rules 1 & 2)',
    ],
    proceduralOutline: [
      'Assessment of prima facie case, balance of convenience, and irreparable injury',
      'Filing of injunction suit with urgent interim stay application',
      'Caveat examination and reply to vacate/confirm interim orders',
    ],
    relatedServiceIds: ['srv-5', 'srv-1', 'srv-14'],
    faqs: [
      {
        question: 'What three criteria govern grant of a temporary injunction?',
        answer:
          'Courts evaluate whether the applicant demonstrates a prima facie case, whether the balance of convenience lies in their favour, and whether refusal would cause irreparable injury.',
      },
    ],
    featuredImage: COURTHOUSE_IMAGE,
    status: 'published',
    updatedAt: '2026-12-01T09:00:00.000Z',
  },
  {
    id: 'srv-3',
    title: 'Criminal Trial Defence & FIR Quashing Petitions',
    slug: 'criminal-trial-defence-fir-quashing',
    categoryId: 'cat-2',
    shortDescription: 'Representation before Magistrate, Sessions, and High Courts under BNSS / CrPC.',
    introduction:
      'Criminal proceedings carry serious consequences for personal liberty and reputation. Our chambers conduct trial defence, discharge applications, revision petitions, and High Court quashing petitions.',
    detailedInfo:
      'We examine First Information Reports, charge sheets, electronic evidence compliance, and statutory sanction requirements under the Bharatiya Nagarik Suraksha Sanhita, 2023 (and legacy CrPC matters). Where disputes are civil in character or settled amicably, we advise on quashing petitions before the High Court.',
    relevantLegalInfo: [
      'Bharatiya Nyaya Sanhita, 2023 (BNS) & Bharatiya Nagarik Suraksha Sanhita, 2023 (BNSS)',
      'Bharatiya Sakshya Adhiniyam, 2023 (BSA)',
      'High Court inherent jurisdiction for quashing proceedings',
    ],
    proceduralOutline: [
      'Inspection of FIR, remand papers, and charge sheet enclosures',
      'Bail or anticipatory protection strategy as applicable',
      'Discharge arguments, cross-examination, or High Court quashing petition',
    ],
    relatedServiceIds: ['srv-17', 'srv-14', 'srv-12'],
    faqs: [
      {
        question: 'Can a High Court quash an FIR where parties have settled a private dispute?',
        answer:
          'High Courts exercise inherent jurisdiction to quash non-heinous, predominantly private or commercial disputes after verifying genuine settlement, subject to judicial precedent.',
      },
    ],
    featuredImage: COURTHOUSE_IMAGE,
    status: 'published',
    updatedAt: '2026-12-01T09:00:00.000Z',
  },
  {
    id: 'srv-4',
    title: 'Child Custody, Guardianship & Maintenance Matters',
    slug: 'child-custody-guardianship-maintenance',
    categoryId: 'cat-3',
    shortDescription: 'Family Court representation focused on child welfare, visitation rights, and statutory maintenance.',
    introduction:
      'Family law proceedings involving minors and dependants require careful preparation of financial disclosures, parenting schedules, and welfare assessments.',
    detailedInfo:
      'We represent parents and guardians in petitions under the Guardians and Wards Act, 1890, Hindu Minority and Guardianship Act, 1956, and maintenance proceedings under BNSS Section 144 / CrPC Section 125 and domestic violence statutes.',
    relevantLegalInfo: [
      'Guardians and Wards Act, 1890',
      'Hindu Minority and Guardianship Act, 1956',
      'Section 144 BNSS (formerly Section 125 CrPC) Maintenance Provisions',
    ],
    proceduralOutline: [
      'Compilation of income/expenditure affidavits per Supreme Court guidelines',
      'Application for interim visitation, shared parenting, or custody',
      'Court-annexed mediation and final evidentiary hearing',
    ],
    relatedServiceIds: ['srv-4b', 'srv-15'],
    faqs: [
      {
        question: 'What is the guiding principle in child custody matters?',
        answer:
          'Indian courts consistently treat the welfare and best interests of the minor child as the paramount consideration over statutory or parental claims.',
      },
    ],
    featuredImage: ABOUT_LIBRARY_IMAGE,
    status: 'published',
    updatedAt: '2026-12-01T09:00:00.000Z',
  },
  {
    id: 'srv-4b',
    title: 'Mutual Consent & Contested Matrimonial Proceedings',
    slug: 'mutual-consent-contested-matrimonial',
    categoryId: 'cat-4',
    shortDescription: 'Structured representation in divorce petitions, judicial separation, and settlement deeds.',
    introduction:
      'Matrimonial proceedings call for discreet, structured documentation covering alimony, stridhan, property division, and parenting arrangements.',
    detailedInfo:
      'Our chambers assist clients in drafting comprehensive Memorandum of Understanding (MoU) terms for mutual consent divorce under Section 13B of the Hindu Marriage Act or Special Marriage Act, including waiver applications for the statutory cooling-off period where applicable, as well as contested matrimonial petitions.',
    relevantLegalInfo: [
      'Hindu Marriage Act, 1955 (Sections 13 and 13B)',
      'Special Marriage Act, 1954',
      'Family Courts Act, 1984',
    ],
    proceduralOutline: [
      'Jurisdictional verification and settlement term sheet drafting',
      'First Motion petition and court-recorded statements',
      'Cooling-off period or waiver application and Second Motion decree',
    ],
    relatedServiceIds: ['srv-4', 'srv-15'],
    faqs: [
      {
        question: 'Can the six-month cooling-off period in mutual divorce be waived?',
        answer:
          'Yes, Family Courts may waive the waiting period on an application satisfying the conditions laid down by the Supreme Court where reconciliation efforts have failed and settlement terms are finalized.',
      },
    ],
    featuredImage: ABOUT_LIBRARY_IMAGE,
    status: 'published',
    updatedAt: '2026-12-01T09:00:00.000Z',
  },
  {
    id: 'srv-5',
    title: 'Property Title Due Diligence, RERA & Partition Suits',
    slug: 'property-title-diligence-rera-partition',
    categoryId: 'cat-5',
    shortDescription: '30-year chain-of-title verification, RERA complaints, and ancestral property partition litigation.',
    introduction:
      'Real estate acquisitions and inherited immovable property frequently face encumbrance risks, delayed possession, or co-ownership disputes.',
    detailedInfo:
      'We conduct Sub-Registrar index searches, review mutation and revenue records, draft sale deeds and lease agreements, represent homebuyers before RERA authorities, and file civil partition and declaration suits.',
    relevantLegalInfo: [
      'Transfer of Property Act, 1882',
      'Real Estate (Regulation and Development) Act, 2016 (RERA)',
      'Registration Act, 1908 & Indian Stamp Act',
    ],
    proceduralOutline: [
      'Examination of 30-year parent deeds, encumbrance certificates, and approvals',
      'Issuance of written Title Opinion Report or RERA complaint filing',
      'Drafting and registration support for conveyance deeds',
    ],
    relatedServiceIds: ['srv-2', 'srv-7', 'srv-15'],
    faqs: [
      {
        question: 'Can a homebuyer pursue RERA and Consumer Commission remedies simultaneously?',
        answer:
          'Homebuyers have statutory election rights, though overlapping claims for the exact same relief cannot be duplicated; jurisdiction should be evaluated carefully before filing.',
      },
    ],
    featuredImage: HERO_IMAGE,
    status: 'published',
    updatedAt: '2026-12-01T09:00:00.000Z',
  },
  {
    id: 'srv-6',
    title: 'Corporate Advisory, Governance & NCLT Representation',
    slug: 'corporate-advisory-governance-nclt',
    categoryId: 'cat-6',
    shortDescription: 'Shareholder disputes, insolvency filings, board governance, and commercial structuring.',
    introduction:
      'Companies, founders, and boards rely on clear governance frameworks and decisive representation before the National Company Law Tribunal (NCLT).',
    detailedInfo:
      'We advise on Companies Act, 2013 compliance, oppression and mismanagement petitions (Sections 241–242), Insolvency and Bankruptcy Code (IBC) applications, founders’ agreements, and corporate secretarial audits.',
    relevantLegalInfo: [
      'Companies Act, 2013',
      'Insolvency and Bankruptcy Code, 2016 (IBC)',
      'LLP Act, 2008 & FEMA Regulations',
    ],
    proceduralOutline: [
      'Review of Articles of Association, SHA, and board resolutions',
      'Demand notice under Section 8 IBC or petition drafting for NCLT',
      'Representation through pleadings, hearings, and NCLAT appeals',
    ],
    relatedServiceIds: ['srv-18', 'srv-10', 'srv-8'],
    faqs: [
      {
        question: 'What is the minimum default threshold for filing under Section 7 or 9 IBC?',
        answer:
          'Currently the statutory minimum threshold for initiating Corporate Insolvency Resolution Process under Section 4 of the IBC is Rupees One Crore.',
      },
    ],
    featuredImage: HERO_IMAGE,
    status: 'published',
    updatedAt: '2026-12-01T09:00:00.000Z',
  },
  {
    id: 'srv-7',
    title: 'Consumer Commission Complaints & Appeals',
    slug: 'consumer-commission-complaints-appeals',
    categoryId: 'cat-7',
    shortDescription: 'Deficiency of service, unfair trade practice, insurance, and builder delay filings.',
    introduction:
      'The Consumer Protection Act, 2019 provides structured redressal across District, State, and National Consumer Disputes Redressal Commissions.',
    detailedInfo:
      'We evaluate pecuniary jurisdiction based on consideration paid, draft consumer complaints and written statements, and pursue appeals before SCDRC and NCDRC.',
    relevantLegalInfo: [
      'Consumer Protection Act, 2019 (Pecuniary & E-Daakhil jurisdiction)',
      'Limitation period: Two years from cause of action (Section 69)',
    ],
    proceduralOutline: [
      'Evaluation of consideration paid and statutory notice dispatch',
      'Online E-Daakhil / Jagriti filing and physical paperbook submission',
      'Evidence by affidavit, written submissions, and final arguments',
    ],
    relatedServiceIds: ['srv-5', 'srv-16'],
    faqs: [
      {
        question: 'How is pecuniary jurisdiction calculated under the 2019 Act?',
        answer:
          'Pecuniary jurisdiction is determined by the actual value of goods or services paid as consideration, rather than the compensation claimed.',
      },
    ],
    featuredImage: ABOUT_LIBRARY_IMAGE,
    status: 'published',
    updatedAt: '2026-12-01T09:00:00.000Z',
  },
  {
    id: 'srv-8',
    title: 'DRT, SARFAESI & Banking Dispute Representation',
    slug: 'drt-sarfaesi-banking-dispute',
    categoryId: 'cat-8',
    shortDescription: 'Representation for borrowers, guarantors, and financial institutions before DRT and DRAT.',
    introduction:
      'Enforcement of security interests and recovery applications require strict adherence to statutory timelines under the SARFAESI Act and RDDBFI Act.',
    detailedInfo:
      'We draft objections under Section 13(3A), securitisation applications under Section 17 before Debts Recovery Tribunals (DRT), and advise on One-Time Settlement (OTS) documentation and loan covenant disputes.',
    relevantLegalInfo: [
      'SARFAESI Act, 2002 (Sections 13 & 17)',
      'Recovery of Debts and Bankruptcy Act, 1993',
      'RBI Fair Practices & Restructuring Circulars',
    ],
    proceduralOutline: [
      'Review of Section 13(2) demand notice and NPA classification record',
      'Filing of statutory representation or Section 17 DRT Securitisation Application',
      'Interim stay arguments and settlement documentation',
    ],
    relatedServiceIds: ['srv-6', 'srv-1', 'srv-9'],
    faqs: [
      {
        question: 'What is the limitation to challenge a SARFAESI possession notice before DRT?',
        answer:
          'An application under Section 17 of the SARFAESI Act must be filed before the jurisdictional DRT within 45 days from the date on which the measure is taken.',
      },
    ],
    featuredImage: COURTHOUSE_IMAGE,
    status: 'published',
    updatedAt: '2026-12-01T09:00:00.000Z',
  },
  {
    id: 'srv-9',
    title: 'Section 138 NI Act Cheque Dishonour Matters',
    slug: 'section-138-ni-act-cheque-dishonour',
    categoryId: 'cat-9',
    shortDescription: 'Statutory demand notices, Magistrate complaints, and defence under Negotiable Instruments Act.',
    introduction:
      'Cheque dishonour litigation is strictly governed by statutory limitation windows at every stage—from bank memo to demand notice and complaint filing.',
    detailedInfo:
      'We act for both complainants and accused persons in Section 138 NI Act proceedings, including interim compensation applications under Section 143A, vicarious director liability defences under Section 141, and compounding settlements.',
    relevantLegalInfo: [
      'Negotiable Instruments Act, 1881 (Sections 138, 141, 142, 143A, 148)',
      '30-day statutory notice window from receipt of cheque return memo',
    ],
    proceduralOutline: [
      'Verification of return memo date and issuance of 15-day statutory demand notice',
      'Filing of complaint within 30 days after expiry of notice period',
      'Summons, notice framing, cross-examination under Section 145(2), and compounding',
    ],
    relatedServiceIds: ['srv-16', 'srv-1', 'srv-8'],
    faqs: [
      {
        question: 'What happens if the 30-day demand notice deadline is missed?',
        answer:
          'If the statutory 30-day period from receipt of the bank return memo is missed, a fresh Section 138 complaint cannot be maintained unless the cheque is validly re-presented within its validity period.',
      },
    ],
    featuredImage: ABOUT_LIBRARY_IMAGE,
    status: 'published',
    updatedAt: '2026-12-01T09:00:00.000Z',
  },
  {
    id: 'srv-10',
    title: 'Domestic Arbitration & Mediation Representation',
    slug: 'domestic-arbitration-mediation-representation',
    categoryId: 'cat-10',
    shortDescription: 'Arbitration invocation, Section 9/11/34 court filings, and institutional arbitral proceedings.',
    introduction:
      'Commercial contracts increasingly mandate arbitration or mediation to resolve technical, infrastructure, supply, and joint-venture disputes.',
    detailedInfo:
      'Our chambers represent parties from notice of arbitration under Section 21 through arbitrator appointment petitions under Section 11, interim measures under Section 9/17, statement of claim/defence, cross-examination, and award challenge/enforcement under Sections 34 and 36.',
    relevantLegalInfo: [
      'Arbitration and Conciliation Act, 1996 (Sections 9, 11, 17, 21, 34, 36)',
      'Mediation Act, 2023',
    ],
    proceduralOutline: [
      'Examination of arbitration clause, seat, venue, and governing law',
      'Issuance of Section 21 notice invoking arbitration',
      'Tribunal constitution, pleadings, evidentiary hearings, and award enforcement',
    ],
    relatedServiceIds: ['srv-18', 'srv-6', 'srv-1'],
    faqs: [
      {
        question: 'What is the timeline for challenging an arbitral award under Section 34?',
        answer:
          'An application to set aside an arbitral award must be filed within three months from receipt of the signed award, extendable by at most 30 days on showing sufficient cause.',
      },
    ],
    featuredImage: HERO_IMAGE,
    status: 'published',
    updatedAt: '2026-12-01T09:00:00.000Z',
  },
  {
    id: 'srv-11',
    title: 'Employment Advisory, POSH & Workplace Disputes',
    slug: 'employment-advisory-posh-workplace-disputes',
    categoryId: 'cat-11',
    shortDescription: 'Executive contracts, HR policy audits, POSH Internal Committee advisory, and labour claims.',
    introduction:
      'Employers and senior executives require balanced employment documentation and compliant workplace grievance redressal mechanisms.',
    detailedInfo:
      'We draft employment agreements, non-solicitation and confidentiality covenants, employee handbooks, advise Internal Committees under the POSH Act, 2013, and represent parties before Labour Courts and Industrial Tribunals.',
    relevantLegalInfo: [
      'Sexual Harassment of Women at Workplace (Prevention, Prohibition and Redressal) Act, 2013',
      'Industrial Disputes Act, 1947 / Industrial Relations Code',
      'Payment of Gratuity Act & Shops and Establishments Acts',
    ],
    proceduralOutline: [
      'Audit of appointment terms, severance policies, and statutory registrations',
      'Drafting of show-cause notices, inquiry records, or termination settlements',
      'Representation in conciliation and Labour Court proceedings',
    ],
    relatedServiceIds: ['srv-18', 'srv-6', 'srv-16'],
    faqs: [
      {
        question: 'Is constituting an Internal Committee mandatory under the POSH Act?',
        answer:
          'Yes, every workplace employing 10 or more employees is statutorily required to constitute an Internal Committee with an external member meeting prescribed criteria.',
      },
    ],
    featuredImage: HERO_IMAGE,
    status: 'published',
    updatedAt: '2026-12-01T09:00:00.000Z',
  },
  {
    id: 'srv-12',
    title: 'Cyber Crime Representation & IT Act Compliance',
    slug: 'cyber-crime-it-act-compliance',
    categoryId: 'cat-12',
    shortDescription: 'Digital fraud complaints, bank account lien defreezing, data privacy, and IT Act proceedings.',
    introduction:
      'Online financial fraud, account freezes, identity impersonation, and data protection obligations require coordinated technical and legal action.',
    detailedInfo:
      'We assist clients with Cyber Cell representations, Magistrate applications for defreezing bank accounts wrongly marked on lien under Section 106 BNSS / 102 CrPC, takedown notices, and Digital Personal Data Protection Act readiness.',
    relevantLegalInfo: [
      'Information Technology Act, 2000 (Sections 43, 66, 66C, 66D, 79)',
      'Digital Personal Data Protection Act, 2023 (DPDP Act)',
      'Section 63 BSA (Electronic Evidence Certification)',
    ],
    proceduralOutline: [
      'Preservation of transaction logs, headers, and Section 63 BSA certificates',
      'Representation before Investigating Officer / Cyber Police Station',
      'Magistrate or High Court petition for release of bona fide bank balances',
    ],
    relatedServiceIds: ['srv-3', 'srv-14', 'srv-18'],
    faqs: [
      {
        question: 'How can an account frozen during a cyber investigation be defreezed?',
        answer:
          'Depending on whether the account is held by a suspect or an innocent third-party recipient, relief can be sought from the Investigating Officer or by filing an application before the jurisdictional Magistrate or High Court.',
      },
    ],
    featuredImage: ABOUT_LIBRARY_IMAGE,
    status: 'published',
    updatedAt: '2026-12-01T09:00:00.000Z',
  },
  {
    id: 'srv-13',
    title: 'Constitutional Challenges & Public Law Advisory',
    slug: 'constitutional-challenges-public-law',
    categoryId: 'cat-13',
    shortDescription: 'Statutory vires challenges, administrative law review, and regulatory constitutional matters.',
    introduction:
      'Constitutional advocacy addresses the validity of subordinate legislation, arbitrary state action, and enforcement of Fundamental Rights.',
    detailedInfo:
      'Our chambers prepare constitutional briefs challenging ultra vires notifications, disproportionate regulatory penalties, and violations of principles of natural justice before High Courts and the Supreme Court of India.',
    relevantLegalInfo: [
      'Constitution of India (Part III Fundamental Rights & Articles 226, 227, 32)',
      'Principles of Administrative Law & Natural Justice',
    ],
    proceduralOutline: [
      'Constitutional research on legislative competence and proportionality',
      'Exhaustion check of statutory alternative remedies',
      'Drafting of Writ Petition / Special Leave Petition (SLP) briefs',
    ],
    relatedServiceIds: ['srv-14', 'srv-3'],
    faqs: [
      {
        question: 'When can constitutional writ jurisdiction be invoked despite an alternative remedy?',
        answer:
          'High Courts entertain writ petitions notwithstanding alternative remedies where there is a breach of fundamental rights, violation of natural justice, lack of jurisdiction, or challenge to statutory vires.',
      },
    ],
    featuredImage: COURTHOUSE_IMAGE,
    status: 'published',
    updatedAt: '2026-12-01T09:00:00.000Z',
  },
  {
    id: 'srv-14',
    title: 'Writ Petitions (Article 226 / 227 & Article 32)',
    slug: 'writ-petitions-article-226-32',
    categoryId: 'cat-14',
    shortDescription: 'Mandamus, Certiorari, Habeas Corpus, and supervisory petitions before High Courts.',
    introduction:
      'Writ jurisdiction offers judicial review against arbitrary administrative orders, delayed statutory approvals, tender exclusions, and unlawful detention.',
    detailedInfo:
      'We draft Writ Petitions under Articles 226 and 227 before High Courts across civil, tax, service, municipal, and regulatory matters, including urgent interim stay applications.',
    relevantLegalInfo: [
      'Article 226 (Writ Jurisdiction of High Courts)',
      'Article 227 (Supervisory Jurisdiction over Courts and Tribunals)',
      'Article 32 (Constitutional Remedies before the Supreme Court)',
    ],
    proceduralOutline: [
      'Compilation of impugned orders, representations, and annexure index',
      'Drafting of Petition with synopsis, list of dates, and grounds',
      'Admission hearing, counter-affidavit rejoinder, and final disposal',
    ],
    relatedServiceIds: ['srv-13', 'srv-3', 'srv-12'],
    faqs: [
      {
        question: 'What is the distinction between Article 226 and Article 227 petitions?',
        answer:
          'Article 226 empowers High Courts to issue writs to authorities for fundamental or legal rights, whereas Article 227 exercises supervisory control over subordinate courts and tribunals.',
      },
    ],
    featuredImage: COURTHOUSE_IMAGE,
    status: 'published',
    updatedAt: '2026-12-01T09:00:00.000Z',
  },
  {
    id: 'srv-15',
    title: 'Deeds, Wills, Trusts & Statutory Legal Drafting',
    slug: 'deeds-wills-trusts-legal-drafting',
    categoryId: 'cat-15',
    shortDescription: 'Precision drafting of wills, gift deeds, relinquishment deeds, trusts, and powers of attorney.',
    introduction:
      'Clear legal drafting prevents ambiguity, succession disputes, and registration objections years after execution.',
    detailedInfo:
      'We draft tailored Wills, Codicils, Family Settlement Deeds, Gift Deeds, Relinquishment Deeds, Private Family Trusts, and General/Special Powers of Attorney with stamp duty and registration compliance guidance.',
    relevantLegalInfo: [
      'Indian Succession Act, 1925',
      'Indian Trusts Act, 1882 & Registration Act, 1908',
      'Powers-of-Attorney Act, 1882',
    ],
    proceduralOutline: [
      'Asset and beneficiary verification consultation',
      'Drafting with unambiguous property schedules and attestation clauses',
      'Registration coordination before Sub-Registrar Office where required',
    ],
    relatedServiceIds: ['srv-5', 'srv-18', 'srv-4'],
    faqs: [
      {
        question: 'Is registration of a Will mandatory in India?',
        answer:
          'Under Section 18 of the Registration Act, 1908, registration of a Will is optional; however, registering a Will adds strong evidentiary authenticity and reduces future probate challenges.',
      },
    ],
    featuredImage: ABOUT_LIBRARY_IMAGE,
    status: 'published',
    updatedAt: '2026-12-01T09:00:00.000Z',
  },
  {
    id: 'srv-16',
    title: 'Statutory Legal Notices & Formal Replies',
    slug: 'statutory-legal-notices-formal-replies',
    categoryId: 'cat-16',
    shortDescription: 'Demand notices, Section 80 CPC notices, contract breach notices, and defamation replies.',
    introduction:
      'A well-structured legal notice places material facts on formal record and often enables settlement without protracted courtroom litigation.',
    detailedInfo:
      'We draft and respond to legal notices for recovery of dues, breach of contract, landlord-tenant disputes, cheque dishonour (Section 138 NI Act), Section 80 CPC government notices, and intellectual property infringement.',
    relevantLegalInfo: [
      'Section 80 Code of Civil Procedure, 1908 (Two-month notice to Government)',
      'Section 138 Negotiable Instruments Act, 1881',
      'Section 106 Transfer of Property Act (Lease termination)',
    ],
    proceduralOutline: [
      'Verification of supporting contracts, correspondence, and postal addresses',
      'Drafting precise factual chronology and legal demands',
      'Dispatch via Registered Post AD / Speed Post / Electronic service with tracking',
    ],
    relatedServiceIds: ['srv-1', 'srv-9', 'srv-18'],
    faqs: [
      {
        question: 'Should a legal notice received by post be answered?',
        answer:
          'Yes. Leaving factual allegations in a formal notice unanswered can later be argued as an adverse inference; a measured reply places your defences clearly on record.',
      },
    ],
    featuredImage: ABOUT_LIBRARY_IMAGE,
    status: 'published',
    updatedAt: '2026-12-01T09:00:00.000Z',
  },
  {
    id: 'srv-17',
    title: 'Regular Bail, Anticipatory Bail & Transit Bail',
    slug: 'regular-anticipatory-transit-bail',
    categoryId: 'cat-17',
    shortDescription: 'Urgent liberty protection applications before Sessions Courts, High Courts, and Supreme Court.',
    introduction:
      'Bail jurisprudence balances personal liberty under Article 21 against investigative requirements, demanding prompt and thorough legal representation.',
    detailedInfo:
      'We prepare and argue Anticipatory Bail applications (Section 482 BNSS / Section 438 CrPC), Regular Bail applications (Section 483 BNSS / Section 439 CrPC), statutory default bail, and transit anticipatory bail.',
    relevantLegalInfo: [
      'Sections 480, 482, and 483 of the Bharatiya Nagarik Suraksha Sanhita, 2023',
      'Article 21 of the Constitution of India',
      'Supreme Court guidelines on arrest and notice compliance (Section 35 BNSS)',
    ],
    proceduralOutline: [
      'Immediate inspection of FIR allegations, custody status, and offence classification',
      'Preparation of bail petition with parity, cooperation, and surety particulars',
      'Urgent listing and oral advocacy before Sessions or High Court',
    ],
    relatedServiceIds: ['srv-3', 'srv-14'],
    faqs: [
      {
        question: 'When can an Anticipatory Bail application be filed?',
        answer:
          'Any person having a reasonable apprehension of arrest on accusation of a non-bailable offence may apply to the Court of Session or the High Court for anticipatory bail.',
      },
    ],
    featuredImage: COURTHOUSE_IMAGE,
    status: 'published',
    updatedAt: '2026-12-01T09:00:00.000Z',
  },
  {
    id: 'srv-18',
    title: 'Commercial Contracts, NDAs & SLA Drafting',
    slug: 'commercial-contracts-ndas-sla-drafting',
    categoryId: 'cat-18',
    shortDescription: 'B2B master service agreements, vendor contracts, shareholder agreements, and risk review.',
    introduction:
      'Clear allocation of deliverables, indemnity caps, intellectual property ownership, and dispute resolution clauses prevents costly commercial litigation.',
    detailedInfo:
      'We draft, review, and negotiate Master Service Agreements (MSAs), Software Licensing & SaaS Agreements, Franchise Agreements, Joint Venture Agreements, NDAs, and Vendor SLAs tailored to Indian Contract Act enforceability.',
    relevantLegalInfo: [
      'Indian Contract Act, 1872 (Sections 10, 27, 73, 74)',
      'Specific Relief (Amendment) Act, 2018',
      'Information Technology Act, 2000 (Electronic Contracts Section 10A)',
    ],
    proceduralOutline: [
      'Commercial term review and risk matrix identification',
      'Redlining liability caps, termination triggers, and arbitration clauses',
      'Final execution-ready agreement delivery',
    ],
    relatedServiceIds: ['srv-6', 'srv-10', 'srv-11'],
    faqs: [
      {
        question: 'Are post-termination non-compete clauses enforceable in India?',
        answer:
          'Under Section 27 of the Indian Contract Act, 1872, post-termination restraints on trade are generally void, though reasonable confidentiality and non-solicitation protections are enforceable.',
      },
    ],
    featuredImage: HERO_IMAGE,
    status: 'published',
    updatedAt: '2026-12-01T09:00:00.000Z',
  },
];

export const INITIAL_PRACTICE_AREAS: PracticeArea[] = [
  {
    id: 'pa-1',
    title: 'Civil, Commercial & Writ Litigation',
    slug: 'civil-commercial-litigation',
    summary: 'Representation before District Courts, High Courts, and the Supreme Court in recovery suits, injunctions, and constitutional writs.',
    categoryIds: ['cat-1', 'cat-13', 'cat-14', 'cat-16'],
    keyFocus: ['Summary Suits & Execution', 'Article 226 & 227 Writs', 'Injunction & Declaratory Relief'],
    order: 1,
  },
  {
    id: 'pa-2',
    title: 'Corporate, Banking & Insolvency',
    slug: 'corporate-banking-insolvency',
    summary: 'Advisory and tribunal representation for enterprises, promoters, and lenders across governance, contracts, and debt resolution.',
    categoryIds: ['cat-6', 'cat-8', 'cat-9', 'cat-18'],
    keyFocus: ['NCLT & IBC Proceedings', 'DRT & SARFAESI Matters', 'Commercial Contract Structuring'],
    order: 2,
  },
  {
    id: 'pa-3',
    title: 'Arbitration & Alternative Dispute Resolution',
    slug: 'arbitration-adr',
    summary: 'Domestic arbitration representation, court-assisted interim relief, award enforcement, and structured mediation.',
    categoryIds: ['cat-10', 'cat-18'],
    keyFocus: ['Section 9 & 11 Filings', 'Institutional Arbitration', 'Section 34 Award Challenges'],
    order: 3,
  },
  {
    id: 'pa-4',
    title: 'Criminal Defence & Cyber Law',
    slug: 'criminal-defence-cyber-law',
    summary: 'Trial advocacy, bail applications, quashing petitions, and digital offence proceedings under BNS, BNSS, and IT Act.',
    categoryIds: ['cat-2', 'cat-12', 'cat-17'],
    keyFocus: ['Anticipatory & Regular Bail', 'High Court Quashing Petitions', 'Bank Lien & Cyber Defence'],
    order: 4,
  },
  {
    id: 'pa-5',
    title: 'Property, Real Estate & Consumer Redressal',
    slug: 'property-real-estate-consumer',
    summary: 'Comprehensive title due diligence, conveyancing, RERA representation, and consumer commission litigation.',
    categoryIds: ['cat-5', 'cat-7', 'cat-15'],
    keyFocus: ['30-Year Title Verification', 'RERA & NCDRC Complaints', 'Wills, Deeds & Partitions'],
    order: 5,
  },
  {
    id: 'pa-6',
    title: 'Family, Matrimonial & Employment Law',
    slug: 'family-matrimonial-employment',
    summary: 'Discreet family court advocacy, succession planning, and workplace statutory compliance advisory.',
    categoryIds: ['cat-3', 'cat-4', 'cat-11'],
    keyFocus: ['Custody & Maintenance', 'Matrimonial Settlements', 'POSH & Employment Contracts'],
    order: 6,
  },
];

export const INITIAL_ADVOCATES: AdvocateProfile[] = [
  {
    id: 'adv-1',
    name: 'Adv. Rajeshwar Kulkarni',
    designation: 'Senior Managing Counsel (Sample Profile)',
    qualifications: 'B.A., LL.B. (Hons.), LL.M. (Constitutional & Administrative Law)',
    barEnrolmentNumber: 'D/XXXX/2008 [Pending Chamber Verification]',
    barCouncilState: 'Bar Council of Delhi',
    practiceAreas: ['Constitutional Law', 'Writ Petitions', 'Civil Litigation', 'Arbitration'],
    courtsOfAppearance: ['Supreme Court of India', 'High Court of Delhi', 'NCLAT'],
    profileBio:
      'Focuses on writ litigation, civil appellate advocacy, and domestic commercial arbitration. Routinely advises corporate and institutional clients on statutory interpretation and administrative law challenges.',
    chamberEmail: 'r.kulkarni@vidhichambers.example',
    photoUrl: ADVOCATE_MALE_SENIOR,
    verifiedForPublication: true,
    order: 1,
  },
  {
    id: 'adv-2',
    name: 'Adv. Meenakshi Deshmukh',
    designation: 'Partner — Corporate & Property Practice (Sample Profile)',
    qualifications: 'B.Com., LL.B., Company Secretary (CS)',
    barEnrolmentNumber: 'MAH/XXXX/2013 [Pending Chamber Verification]',
    barCouncilState: 'Bar Council of Maharashtra & Goa',
    practiceAreas: ['Corporate Law', 'Property & Real Estate', 'Banking & DRT', 'Legal Drafting'],
    courtsOfAppearance: ['High Court of Bombay', 'NCLT Mumbai', 'MahaRERA', 'DRT'],
    profileBio:
      'Advises on commercial contracting, immovable property title due diligence, NCLT restructuring, and real estate regulatory compliance across Western and Northern India.',
    chamberEmail: 'm.deshmukh@vidhichambers.example',
    photoUrl: ADVOCATE_FEMALE_PARTNER,
    verifiedForPublication: true,
    order: 2,
  },
  {
    id: 'adv-3',
    name: 'Adv. Siddharth Nair',
    designation: 'Counsel — Dispute Resolution & Criminal Law (Sample Profile)',
    qualifications: 'B.B.A., LL.B. (Symbiosis Law School), Diploma in Cyber Law',
    barEnrolmentNumber: 'D/XXXX/2016 [Pending Chamber Verification]',
    barCouncilState: 'Bar Council of Delhi',
    practiceAreas: ['Criminal Law', 'Bail Matters', 'Cheque Bounce (Sec. 138)', 'Cyber Law'],
    courtsOfAppearance: ['High Court of Delhi', 'District & Sessions Courts (Patiala House, Saket, Tis Hazari)', 'NCDRC'],
    profileBio:
      'Handles criminal trial defence, bail applications, Section 138 Negotiable Instruments Act matters, and cyber-fraud related bank lien proceedings before Magistrate and Sessions Courts.',
    chamberEmail: 's.nair@vidhichambers.example',
    photoUrl: ADVOCATE_MALE_COUNSEL,
    verifiedForPublication: true,
    order: 3,
  },
];

export const INITIAL_JURISDICTIONS: Jurisdiction[] = [
  {
    id: 'jur-1',
    name: 'Supreme Court of India',
    tier: 'Apex Constitutional Court',
    location: 'Tilak Marg, New Delhi',
    scope: 'Special Leave Petitions (Art. 136), Writ Petitions (Art. 32), Transfer Petitions, and Statutory Appeals.',
  },
  {
    id: 'jur-2',
    name: 'High Courts (Delhi, Bombay & Regional)',
    tier: 'Appellate & Writ Jurisdiction',
    location: 'New Delhi · Mumbai · Regional Benches',
    scope: 'Writ Petitions (Art. 226/227), Commercial Suits, Bail, Quashing Petitions, and First Appeals.',
  },
  {
    id: 'jur-3',
    name: 'District, Sessions & Family Courts',
    tier: 'Original Trial Courts',
    location: 'Patiala House · Saket · Tis Hazari · City Civil Courts',
    scope: 'Civil Recovery, Injunctions, Criminal Trials, Bail, Section 138 NI Act, and Matrimonial Petitions.',
  },
  {
    id: 'jur-4',
    name: 'NCLT & NCLAT',
    tier: 'Corporate & Insolvency Tribunals',
    location: 'New Delhi & Mumbai Benches',
    scope: 'Corporate Insolvency (IBC), Oppression & Mismanagement, Mergers, and Company Law Appeals.',
  },
  {
    id: 'jur-5',
    name: 'DRT, DRAT & RERA Authorities',
    tier: 'Specialized Financial & Real Estate Tribunals',
    location: 'Delhi · Mumbai · Gurugram · Noida',
    scope: 'SARFAESI challenges, banking debt recovery, and homebuyer RERA enforcement.',
  },
  {
    id: 'jur-6',
    name: 'Consumer Commissions (NCDRC / SCDRC / District)',
    tier: 'Consumer Redressal Forums',
    location: 'National & State Benches',
    scope: 'Deficiency in service, unfair trade practices, insurance claims, and statutory appeals.',
  },
];

export const INITIAL_ARTICLES: LegalArticle[] = [
  {
    id: 'art-1',
    title: 'Statutory Timelines in Section 138 Cheque Dishonour Complaints: A Procedural Guide',
    slug: 'statutory-timelines-section-138-cheque-dishonour',
    category: 'Cheque Bounce Matters',
    authorId: 'adv-3',
    authorName: 'Adv. Siddharth Nair',
    publishedAt: '2026-11-18',
    readingTime: '6 min read',
    summary:
      'An overview of the mandatory 30-day demand notice window, 15-day drawer cure period, and limitation computation under the Negotiable Instruments Act, 1881.',
    content: [
      'Prosecution under Section 138 of the Negotiable Instruments Act, 1881 depends strictly on statutory compliance at three sequential milestones. Failure to observe even a single day of limitation can render a complaint non-maintainable unless condoned by the Magistrate on sufficient cause for the final filing stage.',
      'First, the cheque must be presented to the bank within three months from the date on which it is drawn or within the period of its validity, whichever is earlier. Upon dishonour for insufficiency of funds or exceeding arrangement, the payee receives a written Cheque Return Memo.',
      'Second, within 30 days of receiving information from the bank regarding the return of the cheque as unpaid, the payee must issue a written demand notice calling upon the drawer to make payment of the cheque amount.',
      'Third, if the drawer fails to make payment within 15 days of receipt of the demand notice, the cause of action arises on the 16th day, and a formal complaint must be instituted before the jurisdictional Magistrate within 30 days thereafter.',
    ],
    statutesReferenced: ['Section 138 & 142, Negotiable Instruments Act, 1881', 'Section 143A Interim Compensation'],
    featuredImage: ABOUT_LIBRARY_IMAGE,
    status: 'published',
  },
  {
    id: 'art-2',
    title: 'Pre-Institution Mediation Under Section 12A of the Commercial Courts Act, 2015',
    slug: 'pre-institution-mediation-section-12a-commercial-courts',
    category: 'Arbitration and Mediation',
    authorId: 'adv-1',
    authorName: 'Adv. Rajeshwar Kulkarni',
    publishedAt: '2026-11-04',
    readingTime: '5 min read',
    summary:
      'Understanding when commercial suits require mandatory pre-institution mediation and the narrow threshold for urgent interim relief exemptions.',
    content: [
      'Following the Supreme Court’s binding ruling in Patil Automation Pvt. Ltd. v. Rakheja Engineers Pvt. Ltd., compliance with Section 12A of the Commercial Courts Act, 2015 is mandatory and not merely directory.',
      'Any commercial dispute of specified value that does not contemplate urgent interim relief must first be referred to pre-institution mediation before the Legal Services Authority. Plaints filed in violation of this requirement risk rejection under Order VII Rule 11 of the Code of Civil Procedure.',
      'When urgent interim relief—such as an ex-parte ad-interim injunction against dissipation of assets or intellectual property infringement—is genuinely pleaded and supported by contemporaneous facts, courts examine the urgency threshold strictly on the pleadings.',
    ],
    statutesReferenced: ['Section 12A, Commercial Courts Act, 2015', 'Order VII Rule 11, CPC 1908'],
    featuredImage: COURTHOUSE_IMAGE,
    status: 'published',
  },
  {
    id: 'art-3',
    title: 'Essential Checks Before Purchasing Immovable Property: 30-Year Title Verification',
    slug: 'essential-checks-property-30-year-title-verification',
    category: 'Property and Real Estate Law',
    authorId: 'adv-2',
    authorName: 'Adv. Meenakshi Deshmukh',
    publishedAt: '2026-10-21',
    readingTime: '7 min read',
    summary:
      'A factual checklist covering chain of title deeds, encumbrance certificates, RERA registration, and revenue mutation verification.',
    content: [
      'Acquiring residential or commercial immovable property requires independent verification of the seller’s marketable title going back at least thirty years, matching the statutory period relevant to adverse possession and long-term claims.',
      'Key documents include the complete chain of registered sale deeds, conveyance or allotment letters, non-encumbrance certificates from the Sub-Registrar Office, updated municipal tax receipts, and sanctioned building plans.',
      'For under-construction projects, buyers should verify active RERA registration, project completion timelines, and whether any prior charge or mortgage exists in favour of a lending institution.',
    ],
    statutesReferenced: ['Transfer of Property Act, 1882', 'Registration Act, 1908', 'RERA Act, 2016'],
    featuredImage: HERO_IMAGE,
    status: 'published',
  },
  {
    id: 'art-4',
    title: 'Electronic Evidence Admissibility Under Section 63 of the Bharatiya Sakshya Adhiniyam, 2023',
    slug: 'electronic-evidence-section-63-bsa-2023',
    category: 'Cyber Law',
    authorId: 'adv-3',
    authorName: 'Adv. Siddharth Nair',
    publishedAt: '2026-10-02',
    readingTime: '5 min read',
    summary:
      'Key procedural changes introduced by Section 63 BSA (replacing Section 65B Evidence Act) for emails, WhatsApp records, and server logs.',
    content: [
      'Electronic records—including emails, messaging transcripts, CCTV footage, and banking logs—form the evidentiary backbone of modern civil and criminal litigation.',
      'Section 63 of the Bharatiya Sakshya Adhiniyam, 2023 (BSA) updates the earlier Section 65B certification framework, introducing a structured two-part certificate signed both by the person in control of the device and an expert where prescribed.',
      'Litigants should preserve original devices and metadata early, avoiding forwarded screenshots or edited exports that fail hash-value verification.',
    ],
    statutesReferenced: ['Section 63, Bharatiya Sakshya Adhiniyam, 2023', 'Information Technology Act, 2000'],
    featuredImage: ABOUT_LIBRARY_IMAGE,
    status: 'published',
  },
];

export const INITIAL_FAQS: FAQItem[] = [
  {
    id: 'faq-1',
    category: 'Consultation & Process',
    question: 'How do I schedule a legal consultation or submit a matter enquiry?',
    answer:
      'You may submit your matter particulars through the Contact / Enquiry form on this website or contact our chamber reception during office hours. Upon conflict check and review, our office schedules an in-person or video consultation appointment.',
    order: 1,
  },
  {
    id: 'faq-2',
    category: 'Consultation & Process',
    question: 'Does submitting an enquiry form create an advocate-client relationship?',
    answer:
      'No. In accordance with Bar Council of India rules, submitting an enquiry or reviewing informational material on this website does not constitute legal advice or establish an advocate-client relationship until formal engagement terms are confirmed.',
    order: 2,
  },
  {
    id: 'faq-3',
    category: 'Documentation',
    question: 'What documents should I prepare before an initial legal review?',
    answer:
      'Please keep a chronological summary of dates, copies of relevant contracts, legal notices, court summons, FIR/charge sheet copies, or title deeds ready. Do not send original documents through unencrypted public channels prior to formal intake.',
    order: 3,
  },
  {
    id: 'faq-4',
    category: 'Jurisdiction',
    question: 'Which courts and tribunals does Vidhi Chambers appear before?',
    answer:
      'Our advocates appear before the Supreme Court of India, the High Courts of Delhi and Bombay, District and Sessions Courts, Family Courts, NCLT/NCLAT, DRT, RERA Authorities, Consumer Commissions, and domestic arbitral tribunals.',
    order: 4,
  },
  {
    id: 'faq-5',
    category: 'Legal Services',
    question: 'Can legal notices or agreements be drafted remotely?',
    answer:
      'Yes. For documentation, legal notices, contract reviews, and title due diligence opinions, consultations and draft reviews are routinely conducted via scheduled video conferences and secure document exchange.',
    order: 5,
  },
  {
    id: 'faq-6',
    category: 'Compliance',
    question: 'Why does the website display a Bar Council of India disclaimer?',
    answer:
      'Rule 36 of the Bar Council of India Standards of Professional Conduct and Etiquette prohibits advocates from advertising or soliciting work. The disclaimer confirms that visitors access this portal voluntarily for factual chamber information.',
    order: 6,
  },
];

export const INITIAL_CASE_STUDIES: CaseStudy[] = [
  {
    id: 'cs-1',
    title: 'Interim Protection Against Bank Guarantee Invocation in Infrastructure Supply Dispute',
    slug: 'bank-guarantee-interim-protection-arbitration',
    category: 'Arbitration and Mediation',
    forum: 'High Court (Commercial Division)',
    year: '2026',
    summary:
      'Anonymized procedural overview of a Section 9 Arbitration Act petition seeking interim restraint on an unconditional performance bank guarantee pending arbitral constitution.',
    legalIssue:
      'An engineering contractor faced invocation of a performance bank guarantee despite documented site-handover delays attributable to the employer, prior to formal constitution of the arbitral tribunal.',
    proceduralApproach: [
      'Compiled contemporaneous site-inspection logs and correspondence demonstrating absence of contractor default.',
      'Issued Section 21 Notice invoking arbitration under the dispute resolution clause.',
      'Instituted an urgent Section 9 petition before the Commercial Division of the High Court seeking status quo until tribunal formation.',
    ],
    outcomeNote:
      'Court recorded employer undertaking and referred parties to a sole arbitrator under mutually agreed timelines; matter proceeded to arbitral adjudication.',
    statutesReferenced: [
      'Section 9 & Section 21, Arbitration and Conciliation Act, 1996',
      'Commercial Courts Act, 2015',
    ],
    featuredImage: COURTHOUSE_IMAGE,
    status: 'published',
  },
  {
    id: 'cs-2',
    title: 'RERA Refund & Interest Execution for Delayed Commercial Possession',
    slug: 'rera-refund-interest-execution-commercial',
    category: 'Property and Real Estate Law',
    forum: 'State Real Estate Regulatory Authority (RERA)',
    year: '2026',
    summary:
      'Procedural summary of a homebuyer group representation seeking statutory refund with prescribed interest following extended construction abandonment.',
    legalIssue:
      'Allottees experienced possession delays exceeding four years beyond the registered agreement timeline without valid occupancy certification.',
    proceduralApproach: [
      'Audited allotment letters, payment receipts, and builder RERA quarterly disclosures.',
      'Filed structured complaint under Section 18 read with Section 31 of the RERA Act, 2016.',
      'Pursued execution proceedings and recovery certificate issuance before the Adjudicating Officer.',
    ],
    outcomeNote:
      'Authority directed statutory refund with applicable interest per RERA Rules, followed by structured settlement compliance.',
    statutesReferenced: [
      'Sections 18, 31 & 40, Real Estate (Regulation and Development) Act, 2016',
    ],
    featuredImage: HERO_IMAGE,
    status: 'published',
  },
  {
    id: 'cs-3',
    title: 'Defreezing of Bona Fide Business Current Account Marked Under Cyber Lien',
    slug: 'defreezing-business-account-cyber-lien',
    category: 'Cyber Law',
    forum: 'Court of Chief Metropolitan Magistrate',
    year: '2025',
    summary:
      'Procedural steps undertaken for a B2B merchant whose operating account received a partial debit freeze due to a downstream UPI transaction.',
    legalIssue:
      'An entire corporate operating account was placed on hold under police notice after a routine retail sale receipt was flagged in an out-of-state cyber investigation chain.',
    proceduralApproach: [
      'Submitted GST invoices, e-way bills, and bank KYC trails to the Investigating Officer establishing bona fide consideration.',
      'Moved an application before the jurisdictional Magistrate seeking restriction of lien strictly to the disputed transaction amount rather than the full account balance.',
      'Furnished undertaking and Section 63 BSA electronic transaction records.',
    ],
    outcomeNote:
      'Magistrate directed release of operational banking access while confining security lien strictly to the disputed invoice sum pending investigation.',
    statutesReferenced: [
      'Section 106, Bharatiya Nagarik Suraksha Sanhita, 2023',
      'Section 63, Bharatiya Sakshya Adhiniyam, 2023',
    ],
    featuredImage: ABOUT_LIBRARY_IMAGE,
    status: 'published',
  },
  {
    id: 'cs-4',
    title: 'Quashing of Commercial Civil-Nature FIR Following Mediated Settlement',
    slug: 'quashing-commercial-fir-mediated-settlement',
    category: 'Criminal Law',
    forum: 'High Court (Criminal Writ / Inherent Jurisdiction)',
    year: '2025',
    summary:
      'Procedural brief covering High Court quashing of an FIR arising from a partnership accounting disagreement resolved through court-annexed mediation.',
    legalIssue:
      'A commercial accounting disagreement between former business partners escalated into parallel civil recovery and criminal breach-of-trust proceedings.',
    proceduralApproach: [
      'Facilitated comprehensive Deed of Settlement audited for mutual civil and criminal closure.',
      'Recorded joint statements before the High Court Mediation Centre.',
      'Filed joint quashing petition supported by settlement deed and complainant affidavit.',
    ],
    outcomeNote:
      'High Court accepted the mediated settlement and quashed the FIR to prevent abuse of criminal process in a resolved private commercial dispute.',
    statutesReferenced: [
      'Section 528, Bharatiya Nagarik Suraksha Sanhita, 2023 (Inherent Jurisdiction)',
      'Mediation Act, 2023',
    ],
    featuredImage: COURTHOUSE_IMAGE,
    status: 'published',
  },
];

