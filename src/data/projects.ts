export interface ProjectScreenshot {
  id: string;
  title: string;
  caption: string;
  src: string;
  alt: string;
  device: "desktop" | "mobile";
  width: number;
  height: number;
}

export interface ProjectTechLayer {
  layer: string;
  technology: string;
}

export interface ProjectModule {
  title: string;
  items: string[];
}

export interface PersonalContributionConfig {
  /**
   * Editable configuration: update `isCustomized` to true and replace the
   * `roleTitle`, `summary`, and `responsibilities` entries with Alif's
   * exact verified responsibilities for this project.
   */
  isCustomized: boolean;
  roleTitle: string;
  summary: string;
  responsibilities: string[];
  configHint: string;
}

export interface ProjectRecognition {
  badge: string;
  award: string;
  awardDisplay: string;
  competition: string;
  event: string;
  institution: string;
  year: string;
  sectionLabel: string;
  sectionHeadingLine1: string;
  sectionHeadingLine2: string;
  supportingDescription: string;
  storytellingNote: string;
  /**
   * Optional official award screenshot evidence.
   * Place image in /public/images/sigap/ and populate this field to display it.
   */
  evidenceImage?: {
    src: string;
    alt: string;
    caption: string;
    width: number;
    height: number;
  };
}

export interface FeaturedProjectData {
  slug: "tellintern" | "sigap-umkm";
  index: string;
  name: string;
  tagline?: string;
  category: string;
  recognition?: ProjectRecognition;
  shortDescription: string;
  overview: string;
  problemContext: string;
  objectives: string[];
  coreFeatures: string[];
  modules?: ProjectModule[];
  techBadges: string[];
  techStackTable: ProjectTechLayer[];
  developmentApproach: string[];
  personalContribution: PersonalContributionConfig;
  liveUrl: string;
  caseStudyPath: string;
  brand: {
    primary: string;
    secondary: string;
    surfaceDark: string;
    surfaceLight: string;
    accentSoft: string;
    muted: string;
    themeName: string;
  };
  featuredDesktopImage: ProjectScreenshot;
  featuredMobileImage: ProjectScreenshot;
  screenshots: ProjectScreenshot[];
}

export const tellinternProject: FeaturedProjectData = {
  slug: "tellintern",
  index: "01",
  name: "TELLINTERN",
  tagline: "Internship attendance that is on time & verified.",
  category: "Internship Attendance Management Platform",
  shortDescription:
    "TELLINTERN is a web-based internship attendance management platform designed to support accurate, timely, and verified attendance recording through GPS and QR Code integration.",
  overview:
    "TELLINTERN streamlines daily attendance recording and monitoring for internship programs. By combining office radius GPS validation, QR Code check-in flows, and face enrollment integration, the platform provides transparent attendance records for interns and streamlined visibility for mentors.",
  problemContext:
    "Manual or unverified internship attendance logs are prone to inaccuracies, delayed reporting, and difficulty confirming on-site presence. Both interns and mentors benefit from a single web application that verifies location proximity, records check-in timestamps reliably, and organizes attendance progress in one clear dashboard.",
  objectives: [
    "Support accurate, timely, and verified daily attendance recording through combined GPS radius and QR Code check-in.",
    "Integrate face enrollment and face recognition workflows to strengthen attendance verification.",
    "Provide interns with immediate visibility into attendance status, history filters, internship progress, and profile details.",
    "Deliver a responsive experience across both desktop dashboards and mobile check-in workflows.",
  ],
  coreFeatures: [
    "GPS-based attendance validation",
    "QR Code attendance check-in",
    "Office location and radius verification",
    "Face enrollment and face recognition integration",
    "Attendance status monitoring",
    "Attendance history and filtering",
    "Internship progress monitoring",
    "User profile and internship information",
    "Notifications and attendance dashboard",
  ],
  techBadges: ["Next.js", "TypeScript", "Supabase", "Python API", "Vercel"],
  techStackTable: [
    { layer: "Framework", technology: "Next.js" },
    { layer: "Programming Language", technology: "TypeScript" },
    { layer: "Database", technology: "Supabase" },
    {
      layer: "Face Recognition Integration",
      technology: "Python through API integration",
    },
    { layer: "Deployment", technology: "Vercel" },
  ],
  developmentApproach: [
    "Designed a dual-tone visual identity pairing a bold dark navy and red landing experience with a high-clarity light internal dashboard for daily attendance tasks.",
    "Structured end-to-end attendance flows covering account setup, face enrollment, live GPS radius feedback, QR check-in triggers, and monthly attendance history filtering.",
    "Connected the Next.js and TypeScript frontend with Supabase for attendance persistence and integrated a Python API service for face recognition verification.",
    "Optimized layouts for mobile-first check-ins alongside full desktop monitoring screens.",
  ],
  personalContribution: {
    isCustomized: false,
    roleTitle: "Project Contributor — Editable Field",
    summary:
      "This section is intentionally configured as an editable field in src/data/projects.ts so Alif can document his exact, verified responsibilities on TELLINTERN without overstating or guessing module ownership.",
    responsibilities: [
      "Specify your exact role (e.g., Frontend Developer, Full-Stack Contributor, or UI Implementation).",
      "List the specific TELLINTERN features, pages, or API integrations you directly built or collaborated on.",
      "Document key technical challenges you solved during development and testing.",
    ],
    configHint:
      "Editable in src/data/projects.ts → tellinternProject.personalContribution",
  },
  liveUrl: "https://absensi-magangbs.vercel.app/",
  caseStudyPath: "/projects/tellintern",
  brand: {
    primary: "#D60000",
    secondary: "#102B46",
    surfaceDark: "#071A2D",
    surfaceLight: "#F4F6F8",
    accentSoft: "rgba(214, 0, 0, 0.16)",
    muted: "#8A96A6",
    themeName: "Red & Dark Navy Identity",
  },
  featuredDesktopImage: {
    id: "tellintern-landing-desktop",
    title: "Landing Page — Desktop",
    caption:
      "Dark navy hero with red primary CTA and live intern dashboard preview highlighting GPS radius and QR Code check-in.",
    src: "/images/tellintern/landing-desktop.jpg",
    alt: "TELLINTERN desktop landing page showing internship attendance value proposition and live mobile preview",
    device: "desktop",
    width: 1024,
    height: 558,
  },
  featuredMobileImage: {
    id: "tellintern-dashboard-mobile",
    title: "Mobile Attendance Dashboard",
    caption:
      "Mobile home screen showing live office radius status, one-tap QR Check In action, attendance counters, and internship progress.",
    src: "/images/tellintern/dashboard-mobile.jpg",
    alt: "TELLINTERN mobile attendance dashboard with GPS location check and red Check In button",
    device: "mobile",
    width: 472,
    height: 1024,
  },
  screenshots: [
    {
      id: "tellintern-landing-desktop",
      title: "Landing Page — Desktop",
      caption:
        "Dark navy hero introducing TELLINTERN's GPS and QR Code verified attendance flow with crisp red call-to-action controls.",
      src: "/images/tellintern/landing-desktop.jpg",
      alt: "TELLINTERN desktop landing page",
      device: "desktop",
      width: 1024,
      height: 558,
    },
    {
      id: "tellintern-dashboard-desktop",
      title: "Attendance Monitoring Dashboard",
      caption:
        "Internal desktop dashboard displaying daily attendance state, office radius validation, QR check-in button, internship progress, mentor info, and task reminders.",
      src: "/images/tellintern/dashboard-desktop.png",
      alt: "TELLINTERN desktop home attendance monitoring dashboard",
      device: "desktop",
      width: 1024,
      height: 557,
    },
    {
      id: "tellintern-attendance-history",
      title: "Attendance History & Filtering",
      caption:
        "Monthly summary banner with Present, Late, Excused, and Absent filters alongside detailed daily check-in/check-out records.",
      src: "/images/tellintern/attendance-history.png",
      alt: "TELLINTERN attendance history interface with status filters",
      device: "desktop",
      width: 1024,
      height: 559,
    },
    {
      id: "tellintern-enroll-face",
      title: "Face Enrollment Workflow",
      caption:
        "Guided face capture step integrating with the Python face recognition API before activating verified attendance check-in.",
      src: "/images/tellintern/enroll-face.png",
      alt: "TELLINTERN face enrollment capture interface",
      device: "desktop",
      width: 1024,
      height: 556,
    },
    {
      id: "tellintern-landing-mobile",
      title: "Landing Page — Mobile",
      caption:
        "Responsive mobile landing view adapting the hero typography, action buttons, and intern dashboard card cleanly for handheld screens.",
      src: "/images/tellintern/landing-mobile.jpg",
      alt: "TELLINTERN mobile landing page",
      device: "mobile",
      width: 527,
      height: 1024,
    },
    {
      id: "tellintern-dashboard-mobile",
      title: "Mobile Attendance Dashboard",
      caption:
        "Compact mobile check-in dashboard featuring office location radius verification, red QR Check In card, and bottom quick-scan navigation.",
      src: "/images/tellintern/dashboard-mobile.jpg",
      alt: "TELLINTERN mobile attendance home screen",
      device: "mobile",
      width: 472,
      height: 1024,
    },
    {
      id: "tellintern-profile-mobile",
      title: "User Profile & Internship Info",
      caption:
        "Mobile profile view displaying intern ID, active status, internship duration progress bar, and assigned mentor details.",
      src: "/images/tellintern/profile-mobile.jpg",
      alt: "TELLINTERN mobile user profile page",
      device: "mobile",
      width: 472,
      height: 1024,
    },
  ],
};

export const sigapProject: FeaturedProjectData = {
  slug: "sigap-umkm",
  index: "02",
  name: "SIGAP UMKM",
  tagline: "Satu Ekosistem untuk Seluruh Kebutuhan Finansial.",
  category: "UMKM Financial Management & Alternative Credit Ecosystem",
  recognition: {
    badge: "2ND PLACE · NATIONAL ESSAY COMPETITION · 2026",
    award: "2nd Place",
    awardDisplay: "2ND PLACE",
    competition: "National Essay Competition",
    event: "The 10th National Economics and Management Olympiad",
    institution: "IPB University",
    year: "2026",
    sectionLabel: "Competition Recognition",
    sectionHeadingLine1: "Recognized Beyond",
    sectionHeadingLine2: "Development.",
    supportingDescription:
      "SIGAP UMKM was presented as an innovative digital financial ecosystem concept in the National Essay Competition at The 10th National Economics and Management Olympiad, organized by IPB University in 2026.",
    storytellingNote:
      "Beyond its technical web implementation, the SIGAP UMKM concept was explored and communicated as a structured financial innovation addressing real bookkeeping, alternative credit readiness, financial literacy, and financing access challenges faced by UMKM.",
  },
  shortDescription:
    "SIGAP UMKM is a digital ecosystem concept designed to support UMKM financial management, transaction data transformation, alternative credit assessment, financial literacy, and access to financing.",
  overview:
    "SIGAP UMKM brings together digital bookkeeping, cash-flow analytics, alternative credit readiness scoring, financial literacy modules, legal protection information, and a curated financing marketplace in one unified web platform tailored for Indonesian MSMEs (UMKM).",
  problemContext:
    "Many UMKM businesses operate with fragmented manual bookkeeping, making it difficult to track net cash flow accurately or prove financial health when applying for formal productive financing. SIGAP UMKM addresses this gap by organizing everyday transaction records into transparent financial dashboards and alternative credit readiness indicators.",
  objectives: [
    "Provide an integrated digital bookkeeping experience tracking daily cash flow, BCA and QRIS balances, and profit-and-loss summaries.",
    "Transform cash-flow and operational consistency into an understandable alternative credit readiness score with interactive simulation.",
    "Connect business owners to curated financing products with comparison tools, filters, and suitability indicators.",
    "Strengthen financial literacy and awareness of legal financing and business protection.",
  ],
  coreFeatures: [
    "Integrated digital bookkeeping with BCA & QRIS cash balance tracking",
    "Business overview dashboard with revenue, expense, net profit & cash-flow charts",
    "Alternative credit readiness scoring & interactive score simulator",
    "Financing marketplace with search, filters, comparisons & installment calculator",
    "Financial literacy modules with completion progress & certification status",
    "Financial protection & legal lender verification awareness",
    "Business entity & owner profile management",
  ],
  modules: [
    {
      title: "Digital Bookkeeping",
      items: [
        "Integrated cashbook interface",
        "Daily cash flow recording & transaction logging",
        "Cash balance monitoring with BCA and QRIS balance presentation",
        "Profit and loss reporting",
      ],
    },
    {
      title: "Business Overview Dashboard",
      items: [
        "Total cash and bank balances",
        "Monthly revenue, operating expenses, and net profit metrics",
        "Cash flow visualization across selectable periods",
        "Alternative credit score overview panel",
      ],
    },
    {
      title: "Alternative Credit Scoring",
      items: [
        "Alternative financial readiness score visualization",
        "Cash-flow-related readiness indicators",
        "Interactive scoring simulator with adjustable business parameters",
        "Business readiness status & improvement opportunities",
      ],
    },
    {
      title: "Financing Marketplace",
      items: [
        "Financing product listings (KUR Mikro, Invoice Financing, KUR Kecil)",
        "Search and category filters",
        "Financing comparisons & installment calculator",
        "Application status tracking & profile suitability indicators",
      ],
    },
    {
      title: "Financial Literacy",
      items: [
        "Structured financial literacy learning modules",
        "Certification and learning progress indicators",
        "Module completion tracking",
        "Financial management education",
      ],
    },
    {
      title: "Financial Protection & Business Profile",
      items: [
        "Financial and lender verification information",
        "Legal financing awareness & business protection content",
        "Business identity & sector management",
        "Owner profile & registered entity contact details",
      ],
    },
  ],
  techBadges: [
    "Next.js 14.1",
    "React 18",
    "TypeScript 5",
    "PostgreSQL",
    "Prisma 5",
    "NextAuth.js 4",
    "Zod",
    "Tailwind CSS 3",
    "Recharts",
  ],
  techStackTable: [
    { layer: "Framework", technology: "Next.js 14.1" },
    { layer: "UI Library", technology: "React 18" },
    { layer: "Programming Language", technology: "TypeScript 5" },
    { layer: "Database", technology: "PostgreSQL" },
    { layer: "ORM", technology: "Prisma 5" },
    { layer: "Authentication", technology: "NextAuth.js 4" },
    { layer: "Validation", technology: "Zod" },
    { layer: "Styling", technology: "Tailwind CSS 3" },
    { layer: "UI Components", technology: "Radix UI (Slot)" },
    { layer: "Styling Utilities", technology: "class-variance-authority" },
    { layer: "Icons", technology: "lucide-react" },
    { layer: "Charts", technology: "Recharts" },
    { layer: "Linting", technology: "ESLint (eslint-config-next)" },
  ],
  developmentApproach: [
    "Built a full-stack Next.js 14.1 and TypeScript architecture backed by PostgreSQL and Prisma 5 for structured business, transaction, and financing data.",
    "Implemented NextAuth.js 4 authentication alongside Zod schema validation to maintain reliable application state and input integrity.",
    "Designed a trustworthy financial interface pairing clean light surfaces, white cards, and deep navy analytic panels with blue accent controls and Recharts visualizations.",
    "Delivered cohesive desktop portal views and mobile-ready bookkeeping and financial literacy workflows.",
  ],
  personalContribution: {
    isCustomized: false,
    roleTitle: "Project Contributor — Editable Field",
    summary:
      "This section is intentionally configured as an editable field in src/data/projects.ts so Alif can document his exact, verified responsibilities on SIGAP UMKM without fabricating unverified authorship.",
    responsibilities: [
      "Specify your exact role on SIGAP UMKM (e.g., Frontend, Backend, Database Schema, or Full-Stack Contributor).",
      "List the specific modules you implemented (e.g., Overview Dashboard, Bookkeeping UI, Credit Simulator, Prisma Models, or Auth).",
      "Highlight key technical decisions, validations, or UI refinements you contributed.",
    ],
    configHint:
      "Editable in src/data/projects.ts → sigapProject.personalContribution",
  },
  liveUrl: "https://sigap-umkm.vercel.app/",
  caseStudyPath: "/projects/sigap-umkm",
  brand: {
    primary: "#416B9D",
    secondary: "#6D9BCA",
    surfaceDark: "#08172B",
    surfaceLight: "#EAF3FC",
    accentSoft: "rgba(65, 107, 157, 0.18)",
    muted: "#8A98AA",
    themeName: "Blue & Deep Navy Identity",
  },
  featuredDesktopImage: {
    id: "sigap-overview-dashboard",
    title: "Business Overview Dashboard",
    caption:
      "Financial health summary with total cash & bank balances, monthly revenue, operating expenses, net profit, Recharts cash flow monitor, and alternative SIGAP score.",
    src: "/images/sigap/overview-dashboard.jpg",
    alt: "SIGAP UMKM Ringkasan Usaha business overview dashboard",
    device: "desktop",
    width: 1024,
    height: 558,
  },
  featuredMobileImage: {
    id: "sigap-mobile-bookkeeping",
    title: "Mobile Digital Bookkeeping",
    caption:
      "Mobile cashbook interface for logging daily transactions, exporting profit & loss reports, and monitoring BCA and QRIS balances.",
    src: "/images/sigap/mobile-bookkeeping.jpg",
    alt: "SIGAP UMKM mobile digital bookkeeping screen",
    device: "mobile",
    width: 472,
    height: 1024,
  },
  screenshots: [
    {
      id: "sigap-landing-desktop",
      title: "SIGAP UMKM Landing Page",
      caption:
        "Public landing interface highlighting financial digitalization, QRIS & e-wallet synchronization, and multi-channel bank integrations.",
      src: "/images/sigap/landing-desktop.jpg",
      alt: "SIGAP UMKM desktop landing page",
      device: "desktop",
      width: 1024,
      height: 558,
    },
    {
      id: "sigap-overview-dashboard",
      title: "Business Overview Dashboard",
      caption:
        "Executive UMKM summary displaying cash & bank liquidity, monthly income, expenses, net profit, area cash-flow chart, and SIGAP Alternative Score card.",
      src: "/images/sigap/overview-dashboard.jpg",
      alt: "SIGAP UMKM business overview dashboard",
      device: "desktop",
      width: 1024,
      height: 558,
    },
    {
      id: "sigap-credit-score-simulator",
      title: "Alternative Credit Score Simulator",
      caption:
        "Cash-flow-based credit readiness gauge (782 / 850) paired with interactive sliders testing how monthly transactions, literacy modules, and profit margins affect score readiness.",
      src: "/images/sigap/credit-score-simulator.jpg",
      alt: "SIGAP UMKM alternative credit score and interactive simulator",
      device: "desktop",
      width: 1024,
      height: 557,
    },
    {
      id: "sigap-financing-marketplace",
      title: "Financing Marketplace",
      caption:
        "Curated financing catalog with search, category filtering, profile suitability bars, installment calculator tab, and product comparison views.",
      src: "/images/sigap/financing-marketplace.jpg",
      alt: "SIGAP UMKM financing marketplace interface",
      device: "desktop",
      width: 1024,
      height: 558,
    },
    {
      id: "sigap-business-profile",
      title: "Business & Owner Profile",
      caption:
        "Registered business identity screen organizing entity type, business sector, domicile, and owner verification contact records.",
      src: "/images/sigap/business-profile.jpg",
      alt: "SIGAP UMKM business profile management screen",
      device: "desktop",
      width: 1024,
      height: 559,
    },
    {
      id: "sigap-mobile-bookkeeping",
      title: "Mobile Digital Bookkeeping",
      caption:
        "Handheld digital cashbook supporting transaction entry, profit & loss export, and segmented BCA and QRIS balance visibility.",
      src: "/images/sigap/mobile-bookkeeping.jpg",
      alt: "SIGAP UMKM mobile Pembukuan Kas Digital interface",
      device: "mobile",
      width: 472,
      height: 1024,
    },
    {
      id: "sigap-mobile-financial-literacy",
      title: "Mobile Financial Literacy Module",
      caption:
        "UMKM financial academy tracking certification progress, beginner readiness status, and structured cash management learning modules.",
      src: "/images/sigap/mobile-financial-literacy.jpg",
      alt: "SIGAP UMKM mobile Literasi Finansial & Sertifikasi screen",
      device: "mobile",
      width: 472,
      height: 1024,
    },
  ],
};

export const featuredProjects: FeaturedProjectData[] = [
  tellinternProject,
  sigapProject,
];
