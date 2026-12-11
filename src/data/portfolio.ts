export interface NavItem {
  label: string;
  href: string;
}

export interface SocialLink {
  name: "GitHub" | "LinkedIn" | "Instagram";
  label: string;
  handle: string;
  url: string;
}

export interface StatItem {
  value: string;
  label: string;
  code: string;
}

export interface SkillCardItem {
  number: string;
  title: string;
  description: string;
  technologies: string[];
  tag: string;
}

export interface DevelopmentFocusItem {
  index: string;
  title: string;
  description: string;
  systemNote: string;
  previewImage: string;
  previewAlt: string;
}

export interface EducationItem {
  index: string;
  period: string;
  title: string;
  institution: string;
  description: string;
  meta: string;
}

export interface ExperienceItem {
  number: string;
  role: string;
  organization: string;
  category: string;
  description: string;
  period: string;
  isPeriodEditable?: boolean;
}

export interface ApproachPrinciple {
  number: string;
  title: string;
  description: string;
  tag: string;
}

export const personalIdentity = {
  fullName: "ALIF SALSABIL SALAM",
  displayName: "Alif Salsabil Salam",
  firstName: "ALIF",
  role: "WEB DEVELOPER",
  academicBackground: "Informatics Engineering",
  university: "Sriwijaya University",
  educationStartYear: 2025,
  status: "Informatics Engineering Student",
  tagline: "Turning Ideas Into Functional Digital Experiences.",
  altTagline:
    "Building Digital Solutions Through Code, Creativity, and Technology.",
  portraitPath: "/images/alif-cutout.png",
  email: "alifsalsabil2@gmail.com",
  heroShortIntro:
    "I build web applications by combining programming, modern web technologies, and user-focused interface design.",
  heroBottomIntro:
    "Hello, I'm Alif Salsabil Salam, an Informatics Engineering student at Sriwijaya University. I'm passionate about programming, web development, and building functional digital experiences.",
  developerProfilePanel: {
    command: "> developer.profile",
    entries: [
      { key: "name", value: '"Alif Salsabil Salam"' },
      { key: "field", value: '"Web Development"' },
      { key: "framework", value: '"Next.js"' },
      { key: "language", value: '"TypeScript"' },
      { key: "university", value: '"Sriwijaya University"' },
      { key: "since", value: "2025" },
    ],
  },
};

export const navigationLinks: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "About Me", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export const socialLinks: SocialLink[] = [
  {
    name: "GitHub",
    label: "GitHub",
    handle: "@AlepBe",
    url: "https://github.com/AlepBe",
  },
  {
    name: "LinkedIn",
    label: "LinkedIn",
    handle: "Alif Salsabil Salam",
    url: "https://www.linkedin.com/in/alif-salsabilsalam-223562349/",
  },
  {
    name: "Instagram",
    label: "Instagram",
    handle: "@alif.salsabil",
    url: "https://www.instagram.com/alif.salsabil/",
  },
];

export const aboutContent = {
  sectionIndex: "01 / PERSONAL PROFILE",
  label: "About Me",
  headingLine1: "Passionate About Technology,",
  headingLine2: "Focused on Building Solutions.",
  paragraphs: [
    "I'm an Informatics Engineering student at Sriwijaya University, starting my academic journey in 2025. My interests include programming, web application development, database management, and user interface design.",
    "I enjoy learning how different technologies work together to create functional digital products. Through projects such as TELLINTERN and SIGAP UMKM, I explore the practical application of modern web technologies and develop my ability to solve real-world problems through software.",
  ],
  ctaLabel: "Explore My Skills",
  ctaHref: "#skills",
};

export const statistics: StatItem[] = [
  { value: "02", label: "Featured Projects", code: "PROJ.SHIPPED" },
  { value: "05", label: "Programming Languages", code: "LANG.CORE" },
  { value: "2025", label: "Academic Journey Started", code: "UNSRI.EST" },
  { value: "∞", label: "Continuous Learning", code: "STATE.ACTIVE" },
];

export const technicalSkillsContent = {
  sectionIndex: "02 / TECHNICAL CAPABILITIES",
  label: "Technical Skills",
  headingLine1: "Technologies I Use",
  headingLine2: "to Build Digital Solutions.",
  supportingText:
    "My technical foundation includes programming languages, modern web development technologies, database platforms, and user interface design tools.",
};

export const technicalSkills: SkillCardItem[] = [
  {
    number: "01",
    tag: "CORE.SYNTAX",
    title: "Programming Languages",
    description:
      "Developing logical thinking, computational problem-solving, and programming fundamentals through different programming languages.",
    technologies: ["Python", "C", "C++", "Java", "JavaScript"],
  },
  {
    number: "02",
    tag: "WEB.STACK",
    title: "Web Development",
    description:
      "Building structured, responsive, and interactive web experiences using modern web development technologies.",
    technologies: ["HTML", "CSS", "JavaScript", "Next.js", "TypeScript"],
  },
  {
    number: "03",
    tag: "DATA.BACKEND",
    title: "Database & Backend",
    description:
      "Exploring relational databases, application data management, authentication, and backend integration.",
    technologies: [
      "Supabase",
      "PostgreSQL",
      "Prisma",
      "phpMyAdmin",
      "NextAuth.js",
    ],
  },
  {
    number: "04",
    tag: "INTERFACE.CRAFT",
    title: "UI/UX Design & Prototyping",
    description:
      "Creating user interface concepts, wireframes, and interactive prototypes with attention to usability and visual consistency.",
    technologies: ["Figma"],
  },
  {
    number: "05",
    tag: "PRODUCT.SYSTEMS",
    title: "Digital Product Understanding",
    description:
      "Understanding how user requirements, product functionality, interface design, and technical implementation work together.",
    technologies: [
      "Web Development",
      "Digital Product Understanding",
      "Software Problem Solving",
    ],
  },
];

export const developmentFocusContent = {
  sectionIndex: "03 / AREAS OF DEVELOPMENT",
  label: "Areas of Development",
  headingLine1: "Exploring Technology,",
  headingLine2: "Building Meaningful Solutions.",
};

export const developmentFocusCards: DevelopmentFocusItem[] = [
  {
    index: "A1",
    systemNote: "UI / RESPONSIVE ARCHITECTURE",
    title: "Frontend Development",
    description:
      "Building responsive web interfaces using HTML, CSS, JavaScript, Next.js, and TypeScript.",
    previewImage: "/images/sigap/landing-desktop.jpg",
    previewAlt: "SIGAP UMKM responsive web interface preview",
  },
  {
    index: "A2",
    systemNote: "RELATIONAL DATA / PRISMA + POSTGRES",
    title: "Backend & Database Integration",
    description:
      "Working with database platforms and backend technologies to support web application functionality.",
    previewImage: "/images/sigap/overview-dashboard.jpg",
    previewAlt: "SIGAP UMKM financial overview powered by database records",
  },
  {
    index: "A3",
    systemNote: "LOGIC / SIMULATION ENGINE",
    title: "Programming & Problem Solving",
    description:
      "Applying programming fundamentals and logical approaches to address technical challenges.",
    previewImage: "/images/sigap/credit-score-simulator.jpg",
    previewAlt: "Interactive scoring calculation and financial readiness logic",
  },
  {
    index: "A4",
    systemNote: "AUTH / BIOMETRIC ENROLLMENT",
    title: "Authentication & Application Validation",
    description:
      "Exploring user authentication and structured data validation in application development.",
    previewImage: "/images/tellintern/enroll-face.png",
    previewAlt: "TELLINTERN face enrollment and verification workflow",
  },
  {
    index: "A5",
    systemNote: "GPS + QR / PYTHON API BRIDGE",
    title: "API Integration",
    description:
      "Connecting applications with external services and implementing API-based functionality.",
    previewImage: "/images/tellintern/dashboard-desktop.png",
    previewAlt: "TELLINTERN GPS radius and QR attendance integration dashboard",
  },
  {
    index: "A6",
    systemNote: "PRODUCT UX / MARKETPLACE FLOW",
    title: "UI/UX & Digital Product Design",
    description:
      "Understanding user needs and translating them into practical, user-friendly digital experiences.",
    previewImage: "/images/sigap/financing-marketplace.jpg",
    previewAlt: "Structured user-focused interface design in SIGAP UMKM",
  },
];

export const educationContent = {
  sectionIndex: "04 / EDUCATION & JOURNEY",
  label: "Education & Journey",
  headingLine1: "My Academic Foundation",
  headingLine2: "and Development Journey.",
  rightDescription:
    "Building a strong technical foundation through academic learning, experimentation, and hands-on project development.",
};

export const educationTimeline: EducationItem[] = [
  {
    index: "01",
    period: "2025 – PRESENT",
    title: "Informatics Engineering",
    institution: "Sriwijaya University",
    description:
      "Studying informatics and developing knowledge in programming, software development, database systems, and digital technology.",
    meta: "ACADEMIC.FOUNDATION",
  },
  {
    index: "02",
    period: "ONGOING",
    title: "Project-Based Development",
    institution: "Academic & Personal Projects",
    description:
      "Applying technical knowledge through real project development, technology exploration, system implementation, and continuous improvement.",
    meta: "DEVELOPMENT.LOG / 2026",
  },
];

export const experienceContent = {
  sectionIndex: "05 / EXPERIENCE & LEADERSHIP",
  label: "Experience & Leadership",
  sectionTitle: "Professional & Development Experience",
  headingLine1: "Growing Through",
  headingLine2: "Experience and Collaboration.",
  supportingDescription:
    "Beyond academic learning and project development, I actively explore opportunities to contribute, share knowledge, collaborate, and grow through professional and community experiences.",
};

/**
 * Editable experience data structure.
 * Update period placeholders ([ADD INTERNSHIP PERIOD], [ADD EVENT PERIOD])
 * directly here when exact dates are finalized.
 */
export const experienceEntries: ExperienceItem[] = [
  {
    number: "01",
    role: "Internship",
    organization: "PT Telkom Indonesia",
    category: "Professional Experience",
    description:
      "An internship experience at PT Telkom Indonesia, providing an opportunity to gain professional exposure and understand real-world working environments.",
    period: "[ADD INTERNSHIP PERIOD]",
    isPeriodEditable: true,
  },
  {
    number: "02",
    role: "Mentor Pelatihan Pemrograman",
    organization: "HMIF 2026",
    category: "Mentoring & Knowledge Sharing",
    description:
      "Participated as a programming training mentor in HMIF 2026, contributing to programming education and knowledge sharing.",
    period: "2026",
    isPeriodEditable: false,
  },
  {
    number: "03",
    role: "Project Officer — Network Talk",
    organization: "GDGoc UNSRI",
    category: "Event Management & Technology Community",
    description:
      "Contributed as a Project Officer in Network Talk, a technology community event organized within GDGoc UNSRI.",
    period: "[ADD EVENT PERIOD]",
    isPeriodEditable: true,
  },
];

export const developmentApproachContent = {
  sectionIndex: "07 / DEVELOPMENT APPROACH",
  label: "Development Approach",
  headingLine1: "Thinking Beyond Code,",
  headingLine2: "Building with Purpose.",
  description:
    "I believe useful digital products are built through a combination of logical problem-solving, thoughtful interface design, and reliable technical implementation.",
  principles: [
    {
      number: "01",
      tag: "DISCOVERY",
      title: "Understand the Problem",
      description:
        "Identify the core problem, understand user needs, and define the right digital solution.",
    },
    {
      number: "02",
      tag: "ARCHITECTURE",
      title: "Design & Structure",
      description:
        "Plan the application structure, interface, database, and technical approach before implementation.",
    },
    {
      number: "03",
      tag: "ITERATION",
      title: "Build & Improve",
      description:
        "Implement the solution, evaluate functionality, and continuously refine the user experience.",
    },
  ] as ApproachPrinciple[],
};

export const contactCtaContent = {
  sectionIndex: "08 / COLLABORATION",
  headingLine1: "Let's Build Something",
  headingLine2: "Meaningful Together.",
  supportingText:
    "I'm open to web development opportunities, internships, collaborations, and opportunities to build practical digital solutions.",
  ctaLabel: "Get In Touch",
  ctaHref: "#contact",
};

export const footerColumns = {
  navigation: [
    { label: "Home", href: "/#home" },
    { label: "About Me", href: "/#about" },
    { label: "Skills", href: "/#skills" },
    { label: "Education", href: "/#education" },
    { label: "Experience", href: "/#experience" },
    { label: "Projects", href: "/#projects" },
  ],
  technologies: [
    { label: "Programming", href: "/#skills" },
    { label: "Web Development", href: "/#skills" },
    { label: "Database", href: "/#skills" },
    { label: "UI/UX", href: "/#skills" },
  ],
  projects: [
    { label: "TELLINTERN", href: "/projects/tellintern" },
    { label: "SIGAP UMKM", href: "/projects/sigap-umkm" },
    { label: "Contact", href: "/#contact" },
  ],
};
