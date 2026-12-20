import scentsImg from '../assets/scents-with-benefits.jpg';
import operationsImg from '../assets/manufacturing-operations.jpg';

export const NAV_LINKS = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Education', href: '#education', id: 'education' },
  { label: 'Skills', href: '#skills', id: 'skills' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

export const HERO_DATA = {
  greeting: "Hi, I'm Ankit.",
  subheading: 'MBA Student | Aspiring Entrepreneur | Business & Strategy Enthusiast',
  introduction:
    'An Economics graduate currently pursuing an MBA at Lovely Professional University. I enjoy exploring the intersection of business, finance, analytics, operations, and entrepreneurship. My goal is to transform ideas into practical business solutions and create meaningful impact.',
  location: 'Lovely Professional University, Punjab',
  status: 'MBA Candidate • Open to Opportunities',
};

export const ABOUT_HIGHLIGHTS = [
  {
    id: 'foundation',
    tag: '01 / Foundation',
    title: 'Economics Graduate',
    subtitle: 'Punjabi University, Patiala',
    description:
      "Grounded in macroeconomic theory, market dynamics, and quantitative reasoning through a Bachelor's degree in Economics.",
    accent: 'blue',
  },
  {
    id: 'mba',
    tag: '02 / Current Journey',
    title: 'MBA at Lovely Professional University',
    subtitle: 'Management & Strategy',
    description:
      'Building cross-functional fluency across business strategy, finance, marketing, operations, analytics, and entrepreneurship.',
    accent: 'violet',
  },
  {
    id: 'mindset',
    tag: '03 / Mindset',
    title: 'Analytical Problem Solver',
    subtitle: 'Practical Execution',
    description:
      'Passionate about continuous learning, dissecting real-world operational bottlenecks, and translating data into actionable business decisions.',
    accent: 'blue',
  },
  {
    id: 'ambition',
    tag: '04 / Long-Term Vision',
    title: 'Entrepreneurial Ambition',
    subtitle: 'Venture Building',
    description:
      'Driven by a long-term ambition to build, scale, and manage my own sustainable venture that creates lasting value.',
    accent: 'violet',
  },
];

export const EDUCATION_TIMELINE = [
  {
    id: 'mba-lpu',
    degree: 'Master of Business Administration (MBA)',
    shortTitle: 'MBA',
    institution: 'Lovely Professional University (LPU), Punjab',
    status: 'Currently Pursuing',
    isCurrent: true,
    focusAreas: [
      'Business Strategy',
      'Financial Management',
      'Marketing & Branding',
      'Operations & Analytics',
      'Entrepreneurship',
    ],
    summary:
      'Developing executive problem-solving capabilities, cross-functional management acumen, and applied entrepreneurial experience through live projects and industrial exposure.',
  },
  {
    id: 'ba-economics',
    degree: "Bachelor's Degree in Economics",
    shortTitle: 'BA Economics Honours',
    institution: 'Punjabi University, Patiala',
    status: 'Completed (Three-Year Exit Option)',
    isCurrent: false,
    focusAreas: [
      'Economic Theory',
      'Statistical Analysis',
      'Social Sciences',
      'Market Behaviour',
    ],
    summary:
      'Five Year Integrated Programme in Social Sciences (FYIP), with BA Economics Honours through the three-year exit option — building a strong analytical lens for business and economic decision-making.',
  },
];

export const SKILLS = [
  {
    name: 'Business Strategy',
    category: 'Strategy & Growth',
    note: 'Competitive positioning & decision frameworks',
  },
  {
    name: 'Financial Analysis',
    category: 'Finance',
    note: 'Ratio benchmarking, liquidity & solvency review',
  },
  {
    name: 'Business Communication',
    category: 'Communication',
    note: 'Structured writing & stakeholder clarity',
  },
  {
    name: 'Data Analysis',
    category: 'Analytics',
    note: 'Extracting insights from structured datasets',
  },
  {
    name: 'Microsoft Excel',
    category: 'Analytics',
    note: 'Financial modeling, tables & comparative analysis',
  },
  {
    name: 'Marketing Fundamentals',
    category: 'Marketing',
    note: 'Positioning, segmentation & customer focus',
  },
  {
    name: 'Operations Management',
    category: 'Operations',
    note: 'Process flow, bottleneck & efficiency diagnosis',
  },
  {
    name: 'Problem Solving',
    category: 'Core',
    note: 'Root-cause diagnosis & practical solutions',
  },
  {
    name: 'Leadership & Teamwork',
    category: 'Leadership',
    note: 'Collaborative execution & team coordination',
  },
  {
    name: 'Presentation Skills',
    category: 'Communication',
    note: 'Executive storytelling & clear delivery',
  },
  {
    name: 'Entrepreneurship',
    category: 'Venture',
    note: 'Concept ideation, pricing & feasibility testing',
  },
];

export const PROJECTS = [
  {
    id: 'scents-with-benefits',
    title: 'Scents with Benefits',
    subtitle: 'Revenue Generation Project – Scented Wax Sachets',
    category: 'Entrepreneurship & Product',
    image: scentsImg,
    imageAlt: 'Ankit and team presenting Scents with Benefits scented wax sachets at LPU',
    imagePosition: 'object-[50%_30%]',
    shortDescription:
      'Developed a scented wax sachet product concept exploring positioning, branding, pricing, revenue generation, and customer feasibility.',
    highlights: [
      'Developed a handcrafted, 100% organic soy wax sachet product concept from ideation to campus launch.',
      'Executed STP analysis, brand identity, pricing (₹230–₹250), and unit economics achieving ₹21,073 revenue and ₹10,827 profit.',
      'Built digital brand presence on Instagram and validated customer preferences and business feasibility.',
    ],
    tags: ['Product Concept', 'Branding', 'Pricing Strategy', 'Business Feasibility'],
    report: {
      title: 'MKTM503 Continuous Assessment Report — Scents with Benefits',
      meta: 'PDF Document • 12 Pages • Brand & Revenue Report',
      fileUrl: '/reports/scents-with-benefits-report.pdf',
      fileName: 'Scents-with-Benefits-Report.pdf',
    },
    accent: 'blue',
  },
  {
    id: 'manufacturing-operations',
    title: 'Manufacturing Operations Analysis',
    subtitle: 'Industrial Visit – Amritsarian Di Hatti',
    category: 'Operations Management',
    image: operationsImg,
    imageAlt: 'On-site manufacturing operations visit at Amritsarian Di Hatti blanket and woollen-cover unit',
    imagePosition: 'object-[50%_70%]',
    shortDescription:
      'On-site operational study of a blanket and woollen-cover manufacturing facility, diagnosing bottlenecks and improvement avenues.',
    highlights: [
      'Studied manufacturing operations at Amritsarian Di Hatti (Miller Ganj, Ludhiana) from raw fabric receipt to dispatch.',
      'Evaluated capacity utilization (35%), machine utilization, layout wastes, and stitching operator bottlenecks.',
      'Proposed actionable improvements across process splitting, 5S layout, safety, and Excel/Google Sheets inventory tracking.',
    ],
    tags: ['Industrial Visit', 'Bottleneck Analysis', 'Process Improvement', 'Manufacturing'],
    report: {
      title: 'OPRM639 Live Project Report — Amritsarian Di Hatti',
      meta: 'PDF Document • 30 Pages • Operations Management Report',
      fileUrl: '/reports/amritsarian-di-hatti-operations-report.pdf',
      fileName: 'Amritsarian-Di-Hatti-Operations-Report.pdf',
    },
    accent: 'violet',
  },
  {
    id: 'rural-urban-consumption',
    title: 'Rural vs. Urban Consumption Expenditure in India',
    subtitle: 'Statistical Analysis Project',
    category: 'Data & Economic Analysis',
    shortDescription:
      'Analysed rural and urban household consumption expenditure using MoSPI HCES data and linked findings to retail segmentation strategies.',
    highlights: [
      'Analysed rural and urban consumption expenditure using MoSPI HCES data.',
      'Explored structural consumption patterns and expenditure differences across segments.',
      'Connected statistical findings directly with retail market segmentation strategies.',
    ],
    tags: ['MoSPI HCES', 'Statistical Analysis', 'Market Segmentation', 'Economics'],
    accent: 'blue',
  },
  {
    id: 'financial-ratio-analysis',
    title: 'Financial Ratio Analysis',
    subtitle: 'Financial Management Project',
    category: 'Financial Management',
    shortDescription:
      'Comparative financial ratio evaluation of pharmaceutical companies across liquidity, profitability, and long-term solvency metrics.',
    highlights: [
      'Conducted comparative financial ratio analysis of pharmaceutical companies.',
      'Evaluated liquidity, profitability, and solvency benchmarks.',
      'Developed a structured understanding of corporate financial performance evaluation.',
    ],
    tags: ['Pharmaceutical Sector', 'Liquidity & Solvency', 'Profitability', 'Benchmarking'],
    accent: 'violet',
  },
];

export const INTERESTS = [
  {
    name: 'Entrepreneurship',
    summary:
      'Turning raw ideas into viable ventures through customer discovery, pricing discipline, and sustainable unit economics.',
    connection: 'Applied in Scents with Benefits',
  },
  {
    name: 'Business Development',
    summary:
      'Identifying growth levers, partnerships, and market expansion opportunities that bridge strategy and revenue.',
    connection: 'Core MBA & venture focus',
  },
  {
    name: 'Financial Management',
    summary:
      'Evaluating business health through liquidity, profitability, capital allocation, and comparative financial benchmarking.',
    connection: 'Applied in Pharmaceutical Ratio Analysis',
  },
  {
    name: 'Marketing & Branding',
    summary:
      'Crafting clear value propositions, differentiated positioning, and customer-centric brand narratives.',
    connection: 'Applied in Scented Wax Sachets concept',
  },
  {
    name: 'Business Analytics',
    summary:
      'Using empirical datasets and statistical reasoning to uncover demand patterns and sharpen strategic decisions.',
    connection: 'Applied in MoSPI HCES Study',
  },
  {
    name: 'Operations & Supply Chain',
    summary:
      'Diagnosing bottlenecks, downtime, and quality variance to improve throughput and operational reliability.',
    connection: 'Applied at Amritsarian Di Hatti',
  },
  {
    name: 'Innovation and Product Development',
    summary:
      'Designing practical products grounded in real user preferences, market viability, and thoughtful differentiation.',
    connection: 'Bridging Economics & MBA',
  },
];

export const CONTACT_INFO = {
  heading: "Have an idea, opportunity, or project in mind? Let's connect.",
  email: 'connectankit0001@gmail.com',
  linkedinDisplay: 'linkedin.com/in/ankit-sokhal',
  linkedinUrl: 'https://www.linkedin.com/in/ankit-sokhal',
  location: 'Lovely Professional University, Phagwara, Punjab, India',
};
