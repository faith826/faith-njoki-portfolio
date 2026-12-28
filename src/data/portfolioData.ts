export type PageId =
  | 'home'
  | 'about'
  | 'expertise'
  | 'projects'
  | 'experience'
  | 'contact';

export type ProjectFilterGroup =
  | 'all'
  | 'business'
  | 'ai-innovation'
  | 'impact'
  | 'creative';

export interface PlatformProject {
  id: string;
  index: string;
  title: string;
  website: string;
  displayUrl: string;
  category: string;
  filterGroup: Exclude<ProjectFilterGroup, 'all'>;
  relationship: string;
  isCompanyCore?: boolean;
  shortDescription: string;
  overview: string;
  purpose: string;
  targetUsers: string;
  highlights: string[];
  confirmedTechnologies: string[];
  implementationNotes: string;
  accentColor: string;
  surfaceTint: string;
  monogram: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  summary: string;
  tab: 'experience' | 'background';
}

export interface TimelineEntry {
  id: string;
  period: string;
  role: string;
  organization: string;
  responsibilities: string[];
}

export interface EditableProfileMeta {
  customPortraitDataUrl: string | null;
  email: string;
  whatsappNumber: string;
  linkedinUrl: string;
  githubUrl: string;
  locationNote: string;
}

export function buildWhatsAppUrl(phoneNumber: string, text?: string): string {
  const digits = phoneNumber.replace(/\D/g, '');
  const base = `https://wa.me/${digits || '254768342010'}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

export const DEFAULT_PORTRAIT_PATH =
  '/src/assets/images/faith_portrait_placeholder_1797475156156.jpg';

export const ABOUT_ENGINEERING_IMAGE =
  '/src/assets/images/about_engineering_desk_1797475156805.jpg';

export const ABOUT_INNOVATION_IMAGE =
  '/src/assets/images/about_digital_innovation_1797475157133.jpg';

export const TYPED_TITLES = [
  'Software Engineering',
  'AI Development',
  'Digital Product Development',
  'Digital Innovation',
];

export const DEFAULT_PROFILE_META: EditableProfileMeta = {
  customPortraitDataUrl: null,
  email: 'ngimafaith02@gmail.com',
  whatsappNumber: '+254 768 342 010',
  linkedinUrl: 'https://www.linkedin.com/in/faith-ngima-9a02b52b6/',
  githubUrl: 'https://github.com',
  locationNote: 'Available for software engineering, AI innovation, and platform collaborations',
};

export const DEFAULT_PROJECTS: PlatformProject[] = [
  {
    id: 'kaasmart',
    index: '01',
    title: 'KaaSmart',
    website: 'https://kaasmart.app',
    displayUrl: 'kaasmart.app',
    category: 'Digital Business Platform',
    filterGroup: 'business',
    relationship: 'Developed through Fradynex Solutions LTD',
    shortDescription:
      'A digital business platform developed through Fradynex Solutions LTD to support structured digital operations and practical business workflows.',
    overview:
      'KaaSmart is a digital business platform developed through Fradynex Solutions LTD. It reflects a practical engineering approach focused on delivering accessible, functional digital infrastructure tailored to everyday operational needs.',
    purpose:
      'Provide businesses and operators with a dependable digital platform that streamlines core day-to-day workflows and improves operational organisation. (Editable — expand with specific domain details as needed.)',
    targetUsers:
      'Growing businesses, operational teams, and organisations modernising manual processes.',
    highlights: [
      'Digital business workflow organisation',
      'Structured operational data handling',
      'Web-accessible platform architecture',
      'Built through Fradynex digital product initiative',
    ],
    confirmedTechnologies: [],
    implementationNotes:
      'Space reserved for confirmed architecture details, module breakdown, and deployment notes. Use Edit Project Details to refine this section.',
    accentColor: '#5A3EC8',
    surfaceTint: '#F4F1FD',
    monogram: 'KS',
  },
  {
    id: 'kazihr',
    index: '02',
    title: 'KaziHR',
    website: 'https://kazihr.com',
    displayUrl: 'kazihr.com',
    category: 'Human Resource Management System',
    filterGroup: 'business',
    relationship: 'Contributed to through Fradynex Solutions LTD',
    shortDescription:
      'A human resource management platform designed to support organisational workforce administration, employee records, and structured HR operations.',
    overview:
      'KaziHR is a dedicated human resource management platform built to bring clarity and consistency to organisational workforce administration. It centralises core HR workflows so teams can manage staff information and administrative processes efficiently.',
    purpose:
      'Support organisations in organising employee information, streamlining human resource administration, and maintaining structured workforce records in one system.',
    targetUsers:
      'HR administrators, organisational managers, and businesses coordinating workforce administration.',
    highlights: [
      'Employee management',
      'Human resource administration',
      'Organisational workforce management',
      'Administrative workflows',
      'Staff information management',
    ],
    confirmedTechnologies: [],
    implementationNotes:
      'Add verified module specifications and confirmed technical stack details via Edit Project Details.',
    accentColor: '#1D4ED8',
    surfaceTint: '#EFF4FF',
    monogram: 'KH',
  },
  {
    id: 'fumbu',
    index: '03',
    title: 'Fumbu',
    website: 'https://fumbu.org',
    displayUrl: 'fumbu.org',
    category: 'Digital Information and Resource Platform',
    filterGroup: 'impact',
    relationship: 'Associated with Fradynex Solutions LTD',
    shortDescription:
      'A digital platform developed to support clear information discovery and structured resource accessibility for communities and users.',
    overview:
      'Fumbu is a digital information and resource platform designed around clarity and accessibility. It focuses on organising useful content and resources so audiences can discover and engage with information without friction.',
    purpose:
      'Improve access to organised digital information and practical resources through a clean, accessible web platform. (Editable — add specific programme or community details.)',
    targetUsers:
      'Information seekers, community members, and partner organisations sharing structured resources.',
    highlights: [
      'Digital information organisation',
      'Accessible resource discovery',
      'Structured content presentation',
      'Expandable platform foundation',
    ],
    confirmedTechnologies: [],
    implementationNotes:
      'Room reserved for additional Fumbu project details, specific resource categories, and confirmed technical implementation notes.',
    accentColor: '#0F766E',
    surfaceTint: '#EEFBF9',
    monogram: 'FB',
  },
  {
    id: 'tunzahela',
    index: '04',
    title: 'TunzaHela',
    website: 'https://tunzahela.com',
    displayUrl: 'tunzahela.com',
    category: 'Accounting and Personal Financial Management Software',
    filterGroup: 'ai-innovation',
    relationship: 'Developed through Fradynex Solutions LTD',
    shortDescription:
      'A two-in-one financial management platform combining structured business accounting and Personal Financial Management (PFM) with AI-powered summaries.',
    overview:
      'TunzaHela brings business accounting and Personal Financial Management (PFM) together inside one unified digital solution. Rather than forcing entrepreneurs and individuals to split financial visibility across separate tools, TunzaHela connects structured income and expense tracking, financial reporting, and AI-powered financial summaries.',
    purpose:
      'Unify business financial administration and personal financial management within a single intuitive software experience backed by clear reporting and AI-assisted summaries.',
    targetUsers:
      'Small business owners, entrepreneurs, finance administrators, and individuals managing personal finances.',
    highlights: [
      'Business accounting',
      'Income and expense tracking',
      'Financial reporting',
      'Personal Financial Management (PFM)',
      'AI-powered financial summaries',
      'Business financial administration',
    ],
    confirmedTechnologies: ['AI-Powered Financial Summaries'],
    implementationNotes:
      'Combines dual-context accounting workflows (business and personal) with structured reporting and AI summary generation. Expand with confirmed backend/database technologies as needed.',
    accentColor: '#B45309',
    surfaceTint: '#FEF7EB',
    monogram: 'TH',
  },
  {
    id: 'm360',
    index: '05',
    title: 'M360',
    website: 'https://m360.ke',
    displayUrl: 'm360.ke',
    category: 'Environmental Technology and Restoration Monitoring',
    filterGroup: 'impact',
    relationship: 'Contributed to through Fradynex Solutions LTD',
    shortDescription:
      'A digital environmental restoration and monitoring platform supporting GPS-enabled field data collection, multimedia evidence, and transparent impact reporting.',
    overview:
      'M360 demonstrates how thoughtful software engineering can strengthen environmental restoration, transparency, and measurable impact. The platform supports teams working in the field by connecting GPS-enabled data collection with photo, video, and audio documentation for verifiable restoration tracking and reporting.',
    purpose:
      'Enable environmental restoration initiatives to capture verifiable field data, manage restoration projects effectively, and communicate measurable environmental outcomes with transparency.',
    targetUsers:
      'Environmental restoration teams, field data collectors, conservation organisations, and project monitors.',
    highlights: [
      'Digital restoration monitoring',
      'GPS-enabled field data collection',
      'Photo, video and audio documentation',
      'Environmental impact tracking',
      'Restoration project management',
      'Digital environmental reporting',
    ],
    confirmedTechnologies: ['GPS Field Data Capture', 'Multimedia Documentation'],
    implementationNotes:
      'Focuses on field-to-report data integrity across geospatial coordinates and multimedia restoration records. Add confirmed mobile/web stack details via Edit Project Details.',
    accentColor: '#15803D',
    surfaceTint: '#EFFAF3',
    monogram: 'M3',
  },
  {
    id: 'fradynex',
    index: '06',
    title: 'Fradynex Solutions LTD',
    website: 'https://fradynex.com',
    displayUrl: 'fradynex.com',
    category: 'Artificial Intelligence and Software Innovation',
    filterGroup: 'ai-innovation',
    relationship: 'Central Technology & Innovation Company',
    isCompanyCore: true,
    shortDescription:
      'The central technology company through which I participate in developing AI-powered solutions, custom software, websites, and practical digital platforms.',
    overview:
      'Fradynex Solutions LTD stands at the centre of my collaborative engineering work. As a technology company dedicated to Artificial Intelligence, software development, and digital innovation, Fradynex provides the corporate umbrella through which multiple digital platforms and organisational software solutions are designed, engineered, and deployed.',
    purpose:
      'Transform real-world business, organisational, and community challenges into functional software products, AI-enabled applications, and scalable digital platforms.',
    targetUsers:
      'Businesses, organisations, and institutions seeking practical software engineering, AI integration, and digital product innovation.',
    highlights: [
      'AI-powered solutions',
      'Software development',
      'Website and platform development',
      'Digital product development',
      'Technology consulting and innovation',
    ],
    confirmedTechnologies: ['Artificial Intelligence', 'Web & Platform Engineering'],
    implementationNotes:
      'Distinct corporate identity behind the broader ecosystem of platforms showcased in this portfolio. Personal engineering contributions are clearly differentiated from company ownership.',
    accentColor: '#5A3EC8',
    surfaceTint: '#12141D',
    monogram: 'FX',
  },
  {
    id: 'stalwart-graphics',
    index: '07',
    title: 'Stalwart Graphics',
    website: 'https://stalwartgraphics.com',
    displayUrl: 'stalwartgraphics.com',
    category: 'Graphic Design and Digital Services',
    filterGroup: 'creative',
    relationship: 'Creative & Digital Services Initiative',
    shortDescription:
      'A creative and digital services initiative spanning graphic design, visual branding, digital printing, web solutions, and digital skills development.',
    overview:
      'Stalwart Graphics highlights the creative foundation that complements my software engineering practice. By combining visual communication, branding, print design, and digital solutions, this initiative reinforces how clear visual craft strengthens both brand identity and software user experience.',
    purpose:
      'Deliver thoughtful graphic design, branding, promotional materials, digital solutions, and practical digital skills development for businesses and individuals.',
    targetUsers:
      'Businesses, brands, organisations, and learners building visual identity and digital literacy.',
    highlights: [
      'Graphic design',
      'Branding and visual communication',
      'Digital printing',
      'Promotional design',
      'Website and digital solutions',
      'Digital skills development',
    ],
    confirmedTechnologies: ['Visual Identity & Branding', 'Web & Digital Media'],
    implementationNotes:
      'Showcases creative and visual communication capabilities alongside software engineering and AI development.',
    accentColor: '#C2410C',
    surfaceTint: '#FFF4ED',
    monogram: 'SG',
  },
];

export const CORE_EXPERTISE = [
  {
    id: 'software-engineering',
    title: 'Software Engineering',
    subtitle: 'Primary Engineering Discipline',
    description:
      'Designing, architecting, developing, and deploying reliable software solutions engineered to address real-world operational challenges for businesses, organisations, and communities.',
    focusAreas: [
      'Software Architecture & Implementation',
      'End-to-End Solution Delivery',
      'Business Management Systems',
      'Maintainable Engineering Practices',
    ],
    icon: 'code',
  },
  {
    id: 'ai-development',
    title: 'AI Development',
    subtitle: 'Applied Intelligence Integration',
    description:
      'Developing and integrating practical Artificial Intelligence features—such as automated financial summaries and intelligent workflows—into software applications where intelligence creates clarity.',
    focusAreas: [
      'AI-Powered Application Features',
      'Automated Financial Summaries',
      'Intelligent Workflow Integration',
      'Practical AI Innovation',
    ],
    icon: 'cpu',
  },
  {
    id: 'web-application-development',
    title: 'Web Application Development',
    subtitle: 'Interactive Digital Platforms',
    description:
      'Building responsive, accessible web applications and organisational portals that deliver dependable performance across desktop and mobile environments.',
    focusAreas: [
      'Responsive Web Applications',
      'Organisational & Business Portals',
      'Interactive User Workflows',
      'Cross-Device Usability',
    ],
    icon: 'globe',
  },
  {
    id: 'database-systems-development',
    title: 'Database and Systems Development',
    subtitle: 'Structured Data & Workflows',
    description:
      'Engineering database-driven systems that organise employee records, business accounting ledgers, personal finances, environmental field records, and structured resources.',
    focusAreas: [
      'Database-Driven Applications',
      'HR & Workforce Data Systems',
      'Financial & Reporting Records',
      'GPS & Multimedia Field Data Systems',
    ],
    icon: 'database',
  },
  {
    id: 'digital-product-development',
    title: 'Digital Product Development',
    subtitle: 'Concept to Functional Platform',
    description:
      'Collaborating through Fradynex Solutions LTD to transform ideas into functional, scalable digital products tailored to practical business, environmental, and community needs.',
    focusAreas: [
      'Platform Ideation & Scoping',
      'Iterative Product Delivery',
      'Domain-Driven Digital Tools',
      'Technology Consulting & Innovation',
    ],
    icon: 'layers',
  },
  {
    id: 'graphic-design-digital-innovation',
    title: 'Graphic Design and Digital Innovation',
    subtitle: 'Creative Engineering Complement',
    description:
      'Combining visual branding, promotional design, and digital skills development from Stalwart Graphics with engineering to create clear, cohesive, and engaging digital experiences.',
    focusAreas: [
      'Branding & Visual Communication',
      'Interface Visual Clarity',
      'Digital Printing & Promotional Design',
      'Digital Skills Development',
    ],
    icon: 'pen',
  },
] as const;

export const DEFAULT_EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: 'exp-fradynex',
    role: 'Software Engineering & AI Development',
    organization: 'Fradynex Solutions LTD',
    period: 'Ongoing Initiative',
    summary:
      'Participating in designing, developing, and deploying digital platforms, AI-powered applications, websites, and practical technology solutions.',
    tab: 'experience',
  },
  {
    id: 'exp-business-systems',
    role: 'Business & Financial Platform Contributions',
    organization: 'KaaSmart · KaziHR · TunzaHela',
    period: 'Platform Development',
    summary:
      'Involved in building practical software spanning digital business operations, HR workforce administration, accounting, and AI-assisted personal financial management.',
    tab: 'experience',
  },
  {
    id: 'exp-impact-tech',
    role: 'Environmental & Resource Platform Contributions',
    organization: 'M360 · Fumbu',
    period: 'Impact Technology',
    summary:
      'Contributing to GPS-enabled restoration monitoring with multimedia documentation and accessible digital information platforms.',
    tab: 'experience',
  },
  {
    id: 'exp-stalwart',
    role: 'Graphic Design & Digital Services',
    organization: 'Stalwart Graphics',
    period: 'Creative Practice',
    summary:
      'Delivering branding, visual communication, promotional design, digital printing, web solutions, and digital skills development.',
    tab: 'experience',
  },
  {
    id: 'bg-education-placeholder',
    role: 'Academic Qualifications',
    organization: 'Add Verified Institution',
    period: 'Editable Entry',
    summary:
      'Reserved space for your confirmed academic background. No qualifications have been fabricated—click Edit to add your verified credentials.',
    tab: 'background',
  },
  {
    id: 'bg-certifications-placeholder',
    role: 'Technical Certifications & Training',
    organization: 'Add Verified Certifications',
    period: 'Editable Entry',
    summary:
      'Reserved space for confirmed software engineering, cloud, or AI certifications when you are ready to display them.',
    tab: 'background',
  },
  {
    id: 'bg-milestones-placeholder',
    role: 'Community & Innovation Involvement',
    organization: 'Add Verified Milestones',
    period: 'Editable Entry',
    summary:
      'Reserved space for talks, digital skills workshops, open-source contributions, or community technology initiatives.',
    tab: 'background',
  },
  {
    id: 'bg-stack-placeholder',
    role: 'Verified Technical Stack',
    organization: 'Personal Engineering Toolkit',
    period: 'Editable Entry',
    summary:
      'Reserved space to list your confirmed programming languages, frameworks, databases, and AI libraries without unverified assumptions.',
    tab: 'background',
  },
];

export const DEFAULT_TIMELINE_ITEMS: TimelineEntry[] = [
  {
    id: 'work-fradynex',
    period: '2025 – Present',
    role: 'Software Engineer',
    organization: 'Fradynex Solutions LTD',
    responsibilities: [
      'Contribute to the design, development and deployment of software applications and digital platforms.',
      'Participate in developing AI-powered solutions and technology-driven products.',
      'Develop and maintain web applications and digital systems for businesses and organisations.',
      'Contribute to the development of platforms including KaaSmart, KaziHR, Fumbu, TunzaHela and M360.',
      'Participate in software development, testing, maintenance and continuous improvement.',
    ],
  },
  {
    id: 'work-youth-future-lab',
    period: 'Add employment dates',
    role: 'Youth Future Lab Officer',
    organization: 'Youth Future Lab',
    responsibilities: [
      'Contribute to digital initiatives and technology-driven projects.',
      'Participate in developing and maintaining organisational websites and digital platforms.',
      'Support digital innovation and technology-related initiatives.',
      'Collaborate with teams on projects that promote youth development and community impact.',
    ],
  },
];

