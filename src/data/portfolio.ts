export type HeroPresetKey = 'systems' | 'mlNlp';

export interface HeroPreset {
  headlinePrefix: string;
  headlineHighlight: string;
  headline: string;
  subheadline: string;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: 'github' | 'linkedin' | 'email';
}

export interface SkillGroup {
  category: string;
  accentTone: 'aqua' | 'teal' | 'slate';
  items: string[];
}

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectLinks {
  repo: string;
  isRepoPublic: boolean;
  demo?: string;
}

export interface ProjectRelatedResearch {
  statusBadge: string;
  title: string;
  venueShort: string;
  linkLabel: string;
  href: string;
}

export interface Project {
  slug: string;
  title: string;
  shortSummary: string;
  tagline: string;
  category: string;
  year: string;
  featured: boolean;
  tags: string[];
  problem: string;
  approach: string[];
  results: string[];
  metrics: ProjectMetric[];
  links: ProjectLinks;
  relatedResearch?: ProjectRelatedResearch;
}

export interface PublicationAuthor {
  name: string;
  isOwner?: boolean;
}

export interface PublicationItem {
  title: string;
  venue: string;
  locationAndDate: string;
  role: string;
  statusBadge: string;
  authors: PublicationAuthor[];
  summary: string;
  relatedProject?: {
    label: string;
    href: string;
  };
}

export interface ExperienceItem {
  role: string;
  organization: string;
  period: string;
  type: 'Research' | 'Engineering' | 'Security' | 'Education';
  summary: string;
  highlights: string[];
}

export interface PortfolioData {
  profile: {
    name: string;
    shortName: string;
    role: string;
    heroBadge: string;
    heroFloatingBadges: string[];
    aboutStage: {
      eyebrow: string;
      greeting: string;
      headlinePrefix: string;
      headlineHighlight: string;
      description: string;
      cvCtaLabel: string;
      projectsCtaLabel: string;
    };
    introStage: {
      eyebrow: string;
      headingLead: string;
      headingHighlight: string;
      lead: string;
      secondary: string;
      facts: { title: string; body: string }[];
      chips: string[];
      primaryCtaLabel: string;
      primaryCtaHref: string;
      secondaryCtaLabel: string;
      secondaryCtaHref: string;
    };
    location: string;
    availability: string;
    email: string;
    cvUrl: string;
    githubUrl: string;
    activeHeroPreset: HeroPresetKey;
    heroPresets: Record<HeroPresetKey, HeroPreset>;
    cta: {
      primaryLabel: string;
      primaryHref: string;
      secondaryLabel: string;
      secondaryHref: string;
    };
    about: string[];
    socials: SocialLink[];
  };
  skillGroups: SkillGroup[];
  projects: Project[];
  publications: PublicationItem[];
  experience: ExperienceItem[];
  seo: {
    siteTitle: string;
    siteName: string;
    description: string;
    locale: string;
    ogImage: string;
    ogImageAlt: string;
  };
}

export const portfolioData: PortfolioData = {
  profile: {
    name: 'Phạm Minh Phúc',
    shortName: 'Minh Phúc',
    role: 'Applied NLP · Python Backends · Information Security',
    heroBadge: 'AI · Security · Backend',
    heroFloatingBadges: [
      'ICIIT 2027 · Under Review',
      'AuditBERT-VN · 3,203 samples',
      'CEHv13 · 11 Recon Modules',
    ],
    aboutStage: {
      eyebrow: 'Profile',
      greeting: "Hi, I'm Minh Phúc",
      headlinePrefix: 'Research. Secure.',
      headlineHighlight: 'Ship.',
      description:
        'I build applied NLP models, secure Python backends, reproducible tools — turning research questions into systems you can run.',
      cvCtaLabel: 'Download CV (PDF)',
      projectsCtaLabel: 'View Projects',
    },
    introStage: {
      eyebrow: 'Nice to meet you',
      headingLead: "Hello, I'm",
      headingHighlight: 'Minh Phúc',
      lead:
        "A curious builder from Vietnam who loves the spot where language, code, and security overlap. Most days I'm teaching models to read Vietnamese financial documents more carefully, shaping calm Python backends, or taking things apart (safely) to see how they tick.",
      secondary:
        "When I'm not debugging or writing one more evaluation script, you'll usually find me chasing sunsets by the lake, sketching clean interfaces, or trading playlists and side-project ideas with friends.",
      facts: [
        {
          title: 'Curious by default',
          body: 'I ask “why” first — then rebuild the idea in code to make sure I truly understand it.',
        },
        {
          title: 'Calm under pressure',
          body: 'Messy data, tight deadlines, late-night bugs: I stay methodical, document as I go, and keep every step reproducible.',
        },
        {
          title: 'Off the clock',
          body: 'Sunset walks by the lake, sketching interfaces, and collecting far too many side-project ideas.',
        },
      ],
      chips: ['Based in Vietnam', 'Coffee-powered', 'Sunset chaser', 'Lifelong learner'],
      primaryCtaLabel: 'More about me',
      primaryCtaHref: '#about',
      secondaryCtaLabel: "Let's talk",
      secondaryCtaHref: '#contact',
    },
    location: 'Vietnam',
    availability: 'Open to internships & research collaborations',
    email: 'phucphamk6@gmail.com',
    // NOTE: public/cv.pdf is currently a minimal placeholder PDF awaiting replacement with the real CV file.
    cvUrl: '/cv.pdf',
    githubUrl: 'https://github.com/PmPhuc-06',
    activeHeroPreset: 'systems',
    heroPresets: {
      systems: {
        headlinePrefix: 'Research. Secure.',
        headlineHighlight: 'Ship.',
        headline: 'Research. Secure. Ship.',
        subheadline:
          "I'm Minh Phúc — building applied NLP models, secure Python backends, and reproducible tools.",
      },
      mlNlp: {
        headlinePrefix: 'Model. Verify.',
        headlineHighlight: 'Ship.',
        headline: 'Model. Verify. Ship.',
        subheadline:
          "I'm Minh Phúc — building applied Vietnamese NLP pipelines and reproducible evaluation workflows.",
      },
    },
    cta: {
      primaryLabel: 'View Projects',
      primaryHref: '#projects',
      secondaryLabel: 'Download CV',
      secondaryHref: '/cv.pdf',
    },
    about: [
      'I build applied Vietnamese NLP pipelines, FastAPI backends, and scope-guarded security utilities designed for clear evaluation.',
      'Recent milestones include AuditBERT-VN (3,203 financial statements), an ICIIT 2027 co-authored audit diagnostic study, and recon-demo.',
      'Every project prioritizes leak-safe data splits, defensive defaults, and reproducible commands another engineer can verify.',
    ],
    socials: [
      {
        label: 'GitHub',
        href: 'https://github.com/PmPhuc-06',
        icon: 'github',
      },
      {
        label: 'Email',
        href: 'mailto:phucphamk6@gmail.com',
        icon: 'email',
      },
    ],
  },
  skillGroups: [
    {
      category: 'Applied AI & NLP',
      accentTone: 'aqua',
      items: ['Python', 'PyTorch', 'PhoBERT / Transformers', 'Vietnamese NLP', 'Scikit-learn', 'Explainability & Eval'],
    },
    {
      category: 'Backend & Security',
      accentTone: 'teal',
      items: ['FastAPI', 'SQLAlchemy & Alembic', 'Redis', 'CEHv13 Recon & OSINT', 'JWT & Auth Controls', 'Pytest'],
    },
    {
      category: 'Data & Tooling',
      accentTone: 'slate',
      items: ['Pandas & NumPy', 'MySQL / SQL', 'Docker', 'Git & CLI Workflows', 'TypeScript', 'Astro & Tailwind CSS'],
    },
  ],
  projects: [
    {
      slug: 'auditbert-vn',
      title: 'AuditBERT-VN',
      shortSummary:
        'Hybrid PhoBERT + 20-feature fusion pipeline screening misstatement risk across 3,203 Vietnamese financial statements.',
      tagline:
        'Hybrid PhoBERT and 20-feature metadata late-fusion pipeline for screening material misstatement risk in Vietnamese financial statements.',
      category: 'Applied NLP · Research',
      year: '2026',
      featured: true,
      tags: ['Python', 'PhoBERT', 'FastAPI', 'PyTorch', 'Vietnamese NLP'],
      problem:
        'Vietnamese financial statements mix specialized accounting terminology (VAS account codes), structural numerical patterns, and long narratives. Pure lexical baselines miss semantic context, while standalone transformers overlook quantitative red-flag signals and require careful framing as risk warnings rather than legal fraud conclusions.',
      approach: [
        'Combined a vinai/phobert-base backbone (Focal Loss, recursive 768-character chunking with 120-character overlap, and 0.6 max + 0.4 weighted-mean document aggregation) with a Z-score normalized Logistic Regression head over 20 domain metadata features.',
        'Built a deterministic per-model dataset pipeline (seed=42, 80/10/10 split across 3,203 samples) enforcing shared test sets and train-only TF-IDF fitting across the proposed model and five baselines.',
        'Exposed both CLI training/evaluation workflows and a FastAPI inference service with Integrated Gradients text highlighting framed strictly around material misstatement risk screening.',
      ],
      results: [
        'Evaluated on a shared 318-sample held-out test split (from the 3,203-sample v5 corpus), recording 207 TN, 3 FP, 2 FN, and 106 TP while balancing F1, AUPRC, AUC-ROC, and MCC against standalone PhoBERT and lexical baselines.',
        'Published full training, evaluation, and FastAPI inference code openly on GitHub with reproducible dataset-split policies.',
      ],
      metrics: [
        { label: 'Architecture', value: 'PhoBERT + 20-feat' },
        { label: 'Corpus (v5)', value: '3,203 samples' },
        { label: 'Repo status', value: 'Public' },
      ],
      links: {
        repo: 'https://github.com/PmPhuc-06/Auditbert',
        isRepoPublic: true,
      },
      relatedResearch: {
        statusBadge: 'Under Review · ICIIT 2027',
        title:
          'The Limits of Role-Only Evidence Acceptance in Vietnamese Modified Audit Opinions: A Source-Bounded Diagnostic Study',
        venueShort: 'Companion diagnostic study submitted to ICIIT 2027 (Ho Chi Minh City, Mar 2027)',
        linkLabel: 'View ICIIT 2027 research card',
        href: '/#research',
      },
    },
    {
      slug: 'recon-demo',
      title: 'recon-demo',
      shortSummary:
        'Scope-guarded Python CLI implementing 11 CEHv13 reconnaissance workflows with two-factor lab authorization.',
      tagline:
        'Scope-guarded Python 3.10+ CLI toolkit implementing 11 CEHv13 Module 02 footprinting and reconnaissance workflows for authorized labs.',
      category: 'Information Security',
      year: '2026',
      featured: true,
      tags: ['Python 3.10+', 'CEHv13 M02', 'Pytest', 'CLI Security', 'OSINT'],
      problem:
        'Practicing network reconnaissance often relies on ad-hoc commands without explicit scope enforcement, evidence integrity, or offline reproducibility—creating safety and reliability gaps in lab demonstrations.',
      approach: [
        'Mapped 11 CEHv13 Module 02 references into modular passive OSINT commands (Google Dork validation, Wayback/CDX URLs, WHOIS, DNS with SPF/DMARC checks, Reverse DNS, GeoIP, theHarvester), offline .eml header analysis, and defensive social-engineering tabletop plans.',
        'Enforced ScopeGuard domain/CIDR allowlists (config/scopes.yaml), two-factor active-lab authorization (--authorized plus constant-time hmac.compare_digest token check and DNS IP verification), bounded TCP connect scans (<= 20 ports), and shell=False subprocess execution.',
        'Added SHA-256-prefixed evidence logging, rule-based CEHv13 countermeasure analysis, deterministic --offline sample mode, and multi-format reporting (JSON schema v1, dynamic-fenced Markdown, and zero-JS escaped HTML dashboards).',
      ],
      results: [
        'Verified core guardrails, parsers, loopback port scanning, path-traversal protection, and XSS-safe report rendering across 12 offline pytest test modules.',
        'Delivered cross-platform Windows PowerShell and POSIX demo scripts capable of running 100% offline without external network dependencies.',
      ],
      metrics: [
        { label: 'CEHv13 scope', value: '11 M02 modules' },
        { label: 'Verification', value: '12 pytest files' },
        { label: 'Repo status', value: 'Public' },
      ],
      links: {
        repo: 'https://github.com/PmPhuc-06/recon-demo',
        isRepoPublic: true,
      },
    },
    {
      slug: 'careermate',
      title: 'CareerMate',
      shortSummary:
        'FastAPI & Redis platform pairing CV document parsing with ML job-matching for early-career candidates.',
      tagline:
        'Career preparation and job-matching web platform pairing CV document parsing with FastAPI backend services for early-career candidates.',
      category: 'Backend & Applied AI',
      year: '2026',
      featured: true,
      tags: ['FastAPI', 'SQLAlchemy', 'Redis', 'Python', 'Scikit-learn'],
      problem:
        'Final-year students and fresh graduates often struggle to evaluate whether their CVs meet ATS expectations, identify concrete skill gaps against job descriptions, and receive structured interview preparation feedback.',
      approach: [
        'Built a FastAPI REST backend with SQLAlchemy 2, Alembic migrations, MySQL persistence, Redis caching, and JWT/bcrypt authentication supporting separate student, mentor, recruiter, and admin views.',
        'Integrated PDF and DOCX resume ingestion (PyPDF2, python-docx) alongside Gemini-assisted career feedback and scikit-learn job-recommendation scoring.',
        'Containerized backend services with Docker and documented environment/API workflows via OpenAPI Swagger and Postman collections.',
      ],
      results: [
        'Delivered an end-to-end multi-role prototype unifying CV analysis, job matching, and guided career preparation workflows.',
        'Maintained modular service boundaries between document parsing, ML recommendation logic, and authenticated API endpoints.',
      ],
      metrics: [
        { label: 'Backend', value: 'FastAPI · Redis' },
        { label: 'AI / Data', value: 'Gemini · Sklearn' },
        { label: 'Repo status', value: 'Private repo' },
      ],
      links: {
        repo: 'https://github.com/PmPhuc-06/CareerMate',
        isRepoPublic: false,
      },
    },
    {
      slug: 'container-loading-data-report',
      title: 'ContainerLoadingDataReport',
      shortSummary:
        'Automated Python & Pandas pipeline turning raw container logs into audit-ready space-utilization KPIs.',
      tagline:
        'Automated data cleaning and KPI reporting workflow for analyzing container loading utilization and operational bottlenecks.',
      category: 'Data Engineering & Reporting',
      year: '2026',
      featured: true,
      tags: ['Python', 'Pandas', 'KPI Reporting', 'Data Analysis', 'Logistics'],
      problem:
        'Operational container loading records fragmented across raw spreadsheets make recurring utilization checks slow, error-prone, and difficult to compare across runs.',
      approach: [
        'Implemented a scriptable Python data normalization and aggregation pipeline to validate raw loading logs into consistent tabular schemas.',
        'Structured repeatable KPI summary views tracking space utilization, load constraints, and recurring operational bottlenecks.',
        'Formatted outputs into concise, audit-ready tables readable by both engineering teams and non-technical stakeholders.',
      ],
      results: [
        'Replaced manual spreadsheet consolidation with a repeatable scriptable reporting workflow.',
        'Standardized input validation rules and summary templates so utilization reviews remain consistent across dataset updates.',
      ],
      metrics: [
        { label: 'Focus', value: 'KPI Pipeline' },
        { label: 'Domain', value: 'Logistics Data' },
        { label: 'Repo status', value: 'Private repo' },
      ],
      links: {
        repo: 'https://github.com/PmPhuc-06/ContainerLoadingDataReport',
        isRepoPublic: false,
      },
    },
  ],
  publications: [
    {
      title:
        'The Limits of Role-Only Evidence Acceptance in Vietnamese Modified Audit Opinions: A Source-Bounded Diagnostic Study',
      venue: '12th International Conference on Intelligent Information Technology (ICIIT 2027)',
      locationAndDate: 'Ho Chi Minh City, Vietnam (Mar 2027)',
      role: 'Co-author',
      statusBadge: 'Under Review · ICIIT 2027',
      authors: [
        { name: 'Chi Thao Nguyen' },
        { name: 'Tran Anh Huy Nguyen' },
        { name: 'Minh Phuc Pham', isOwner: true },
        { name: 'Viet Quang Hoang' },
        { name: 'Thanh Tien Nguyen' },
      ],
      summary:
        'Examines methodological limits of role-only evidence acceptance in Vietnamese modified audit opinions under source-bounded constraints, complementing the Vietnamese financial-reporting NLP direction in AuditBERT-VN.',
      relatedProject: {
        label: 'Explore AuditBERT-VN case study',
        href: '/projects/auditbert-vn',
      },
    },
  ],
  experience: [
    {
      role: 'Applied NLP & Audit Domain Researcher',
      organization: 'Collaborative Academic Research',
      period: '2026 — Present',
      type: 'Research',
      summary:
        'Hybrid PhoBERT + domain metadata architectures and source-bounded evaluation on Vietnamese financial statements and audit opinions.',
      highlights: [
        'Co-authored ICIIT 2027 diagnostic study on Vietnamese modified audit opinions (Under Review, Ho Chi Minh City).',
        'Built AuditBERT-VN with leak-safe 80/10/10 splits across 3,203 Vietnamese financial statements.',
      ],
    },
    {
      role: 'Python Backend & Security Tooling Developer',
      organization: 'Academic & Independent Software Projects',
      period: '2025 — 2026',
      type: 'Security',
      summary:
        'Scope-guarded CEHv13 reconnaissance CLI workflows, FastAPI + Redis services, and automated data-reporting scripts.',
      highlights: [
        'Engineered recon-demo (11 CEHv13 M02 modules, two-factor ScopeGuard, SHA-256 logs, 12 offline pytest files).',
        'Developed FastAPI backend & data pipelines across CareerMate and ContainerLoadingDataReport.',
      ],
    },
    {
      role: 'Undergraduate in Information Security & Software Engineering',
      organization: 'University Coursework & Applied Labs · Vietnam',
      period: 'Current',
      type: 'Education',
      summary:
        'Focused on network security labs, Python systems programming, relational databases, and applied machine learning.',
      highlights: [],
    },
  ],
  seo: {
    siteTitle: 'Phạm Minh Phúc — Applied NLP, Python Backend & Security',
    siteName: 'Phạm Minh Phúc — Portfolio',
    description:
      'Portfolio of Phạm Minh Phúc (PmPhuc-06): Vietnamese audit NLP research (AuditBERT-VN, ICIIT 2027 submission), FastAPI backends, and Python security tooling.',
    locale: 'en_US',
    ogImage: '/images/og-preview.png',
    ogImageAlt: 'Phạm Minh Phúc — Applied NLP, Python Backends, and Information Security',
  },
};

export function getActiveHero(): HeroPreset {
  return portfolioData.profile.heroPresets[portfolioData.profile.activeHeroPreset];
}

export function getProjectBySlug(slug: string): Project | undefined {
  return portfolioData.projects.find((project) => project.slug === slug);
}
