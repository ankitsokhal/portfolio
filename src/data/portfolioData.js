import scentsImg from '../assets/scents-with-benefits.jpg';
import operationsImg from '../assets/manufacturing-operations.jpg';

export const NAV_LINKS = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'Impact', href: '#impact', id: 'impact' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Education', href: '#education', id: 'education' },
  { label: 'Skills', href: '#skills', id: 'skills' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

export const HERO_DATA = {
  greeting: "Hi, I'm Ankit.",
  subheading: 'Operations & Supply Chain • Marketing & Brand Strategy',
  introduction:
    'Economics graduate pursuing an MBA at Lovely Professional University with a core focus on Operations Management and Marketing Strategy. I connect shop-floor process optimization, capacity planning, and lean execution with STP brand positioning, consumer insights, and revenue generation.',
  domainTags: [
    'Operations Management',
    'Brand & Marketing Strategy',
    'Lean & Process Optimization',
    'STP & Consumer Insights',
  ],
  location: 'Lovely Professional University, Punjab',
  status: 'Open for Operations & Marketing Roles • MBA Candidate',
};

export const IMPACT_METRICS = [
  {
    id: 'revenue',
    value: '₹21,073',
    label: 'Venture Revenue Generated',
    domain: 'Marketing & GTM',
    summary:
      '78 sales transactions exceeding the ₹20,000 target for Scents with Benefits through STP targeting and campus/social outreach.',
    storyTitle: 'STP Positioning & Go-to-Market Execution',
    storyPoints: [
      'Defined target persona ("The Home Curator" & hostel/Gen-Z students) with flame-free, 45+ day soy wax sachets.',
      'Generated ₹21,073 in total sales across 78 transactions via direct stall merchandising and Instagram engagement (354 likes, 74 comments, 48 shares).',
      'Delivered a 51.4% net profit margin (₹10,827 profit) on ₹10,246 total expenses.',
    ],
    accent: 'blue',
  },
  {
    id: 'margin',
    value: '43.48%',
    label: 'Unit Gross Profit Margin',
    domain: 'Pricing & Unit Economics',
    summary:
      'Structured masstige pricing (₹230–₹250) against ₹130 COGS per unit, delivering ₹100 gross profit per sachet.',
    storyTitle: 'Value-Based Masstige Pricing Strategy',
    storyPoints: [
      'Benchmarked commercial aerosols (₹99–₹180) vs. boutique candles (₹800–₹2,499) to capture an underserved dorm-safe masstige gap.',
      'Engineered unit COGS at ₹130 covering organic soy wax, concentrated fragrance oils, and ribbon-tied packaging.',
      'Enabled promotional bundling and profitable direct-to-consumer fulfillment.',
    ],
    accent: 'violet',
  },
  {
    id: 'capacity',
    value: '35% → 80%',
    label: 'Capacity Utilization Roadmap',
    domain: 'Operations & Lean',
    summary:
      'Diagnosed stitching-operator bottlenecks at Amritsarian Di Hatti (350 covers/day vs. 1,000 design capacity; 87.5% operator efficiency).',
    storyTitle: 'Shop-Floor Bottleneck & Capacity Diagnosis',
    storyPoints: [
      'Measured design capacity (1,000 covers/day), effective capacity (400/day), and actual output (350/day; 550 peak) across 7 machines.',
      'Proved the constraint was stitching staffing (3 machines idle + 1 defective) rather than cutting or packing speed.',
      'Mapped a 2-stage stitching workflow, 5S U-shaped layout, and Excel/Google Sheets WIP tracking to unlock 70–80% utilization.',
    ],
    accent: 'blue',
  },
  {
    id: 'throughput',
    value: '2× Output',
    label: 'Zero-Capex Growth Pathway',
    domain: 'Process Optimization',
    summary:
      'Identified how activating idle stitching capacity lifts output from 350 to 700–800 covers/day without buying new machinery.',
    storyTitle: 'Evidence-Based Operational Recommendations',
    storyPoints: [
      'Evaluated 5 bottleneck options and prioritized hiring 3–4 operators plus repairing machine M6 over purchasing new equipment.',
      'Modeled 3-month SMA vs. WMA demand forecasting (reducing MAPE from 42.4% to 34.8%) to curb off-season godown stock buildup (~29,000 covers).',
      'Scored Miller Ganj (7.35) vs. Focal Point (6.70) and Panipat (6.50) using factor-rating location analysis.',
    ],
    accent: 'violet',
  },
];

export const ABOUT_HIGHLIGHTS = [
  {
    id: 'operations',
    tag: '01 / Operations Domain',
    title: 'Operations & Supply Chain',
    subtitle: 'Process Flow, Capacity & Lean',
    description:
      'Hands-on experience mapping end-to-end transformation processes, diagnosing bottlenecks, evaluating capacity utilization, applying 5S/7-Wastes frameworks, and modeling demand forecasts.',
    accent: 'blue',
  },
  {
    id: 'marketing',
    tag: '02 / Marketing Domain',
    title: 'Marketing & Brand Strategy',
    subtitle: 'STP, Positioning & Revenue',
    description:
      'Practical execution in Segmentation, Targeting & Positioning (STP), brand identity storytelling, masstige pricing, consumer insight research, and social-first product launches.',
    accent: 'violet',
  },
  {
    id: 'foundation',
    tag: '03 / Quantitative Lens',
    title: 'Economics Graduate',
    subtitle: 'Punjabi University, Patiala',
    description:
      "Grounded in macroeconomic theory, statistical consumption analysis (MoSPI HCES), and market behaviour through a Bachelor's degree in Economics.",
    accent: 'blue',
  },
  {
    id: 'ambition',
    tag: '04 / MBA & Vision',
    title: 'MBA at LPU & Venture Building',
    subtitle: 'Execution & Entrepreneurship',
    description:
      'Combining operational discipline with customer-centric marketing at Lovely Professional University toward a long-term goal of building and scaling my own venture.',
    accent: 'violet',
  },
];

export const EDUCATION_TIMELINE = [
  {
    id: 'mba-lpu',
    degree: 'Master of Business Administration (MBA)',
    shortTitle: 'MBA • Ops & Marketing',
    institution: 'Lovely Professional University (LPU), Punjab',
    status: 'Currently Pursuing',
    isCurrent: true,
    focusAreas: [
      'Operations Management',
      'Supply Chain & Capacity Planning',
      'Marketing & Brand Strategy',
      'STP & Consumer Behaviour',
      'Business Analytics',
      'Entrepreneurship',
    ],
    summary:
      'Building specialized depth across Operations Management and Marketing Strategy through live industrial diagnostics, revenue-generating brand launches, and quantitative business modeling.',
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
      'Consumer Demand & Markets',
      'Social Sciences',
    ],
    summary:
      'Five Year Integrated Programme in Social Sciences (FYIP), with BA Economics Honours through the three-year exit option — building the analytical foundation behind market segmentation and demand forecasting.',
  },
];

export const SKILLS = [
  {
    name: 'Operations Management',
    category: 'Operations',
    note: 'End-to-end process mapping, batch production & shop-floor diagnostics',
  },
  {
    name: 'Bottleneck & Capacity Analysis',
    category: 'Operations',
    note: 'Design vs. effective capacity, utilization KPIs & throughput optimization',
  },
  {
    name: 'Lean Principles & 5S Layout',
    category: 'Operations',
    note: 'Seven wastes elimination, U-shaped workflow & WIP inventory control',
  },
  {
    name: 'Demand Forecasting & Supply Chain',
    category: 'Operations',
    note: 'Moving average models (SMA/WMA), MAPE error tracking & factor-rating',
  },
  {
    name: 'Marketing & Brand Strategy',
    category: 'Marketing',
    note: 'Brand identity, value proposition & customer-centric storytelling',
  },
  {
    name: 'STP & Market Segmentation',
    category: 'Marketing',
    note: 'Segmentation, targeting, positioning & retail consumer profiling',
  },
  {
    name: 'Pricing & Go-To-Market (GTM)',
    category: 'Marketing',
    note: 'Masstige pricing, competitor mapping, unit economics & launch execution',
  },
  {
    name: 'Digital & Social Engagement',
    category: 'Marketing',
    note: 'Instagram content strategy, copywriting & audience engagement tracking',
  },
  {
    name: 'Data Analysis & MS Excel',
    category: 'Analytics & Finance',
    note: 'MoSPI HCES datasets, operational dashboards, revenue & P&L modeling',
  },
  {
    name: 'Financial Ratio Analysis',
    category: 'Analytics & Finance',
    note: 'Liquidity, profitability, solvency & peer financial benchmarking',
  },
  {
    name: 'Business Communication & Presentations',
    category: 'Leadership',
    note: 'Executive case reports, stakeholder interviews & persuasive pitching',
  },
  {
    name: 'Problem Solving & Entrepreneurship',
    category: 'Leadership',
    note: 'Root-cause diagnosis, cross-functional teamwork & venture feasibility',
  },
];

export const PROJECTS = [
  {
    id: 'scents-with-benefits',
    title: 'Scents with Benefits',
    subtitle: 'Marketing & Revenue Generation Project – Scented Wax Sachets',
    category: 'Marketing & Brand Venture',
    image: scentsImg,
    imageAlt: 'Ankit and team presenting Scents with Benefits scented wax sachets at LPU',
    imagePosition: 'object-[50%_30%]',
    shortDescription:
      'Launched a scented wax sachet brand from concept to ₹21,073 revenue using STP analysis, masstige pricing (₹230–₹250), and social-first marketing.',
    highlights: [
      'Executed full Segmentation, Targeting & Positioning (STP) and competitor mapping for 100% organic, dorm-safe soy wax sachets.',
      'Structured masstige pricing (₹230–₹250) with ₹130 COGS (43.48% gross margin), generating ₹21,073 revenue across 78 sales and ₹10,827 net profit (51.4% net margin).',
      'Built digital brand identity and Instagram engagement (354 likes, 74 comments, 48 shares) alongside packaging and sustainability positioning.',
    ],
    tags: ['STP Analysis', 'Brand Positioning', 'Go-To-Market', 'Pricing Strategy'],
    report: {
      title: 'MKTM503 Continuous Assessment Report — Scents with Benefits',
      meta: 'PDF Document • 12 Pages • Marketing & Revenue Report',
      fileUrl: '/reports/scents-with-benefits-report.pdf',
      fileName: 'Scents-with-Benefits-Report.pdf',
    },
    accent: 'blue',
  },
  {
    id: 'manufacturing-operations',
    title: 'Manufacturing Operations Analysis',
    subtitle: 'Live Operations Management Project – Amritsarian Di Hatti',
    category: 'Operations Management',
    image: operationsImg,
    imageAlt: 'On-site manufacturing operations visit at Amritsarian Di Hatti blanket and woollen-cover unit',
    imagePosition: 'object-[50%_70%]',
    shortDescription:
      'On-site operations audit of a Ludhiana woollen-cover factory covering capacity utilization (35%), stitching bottlenecks, 5S layout, and SMA/WMA forecasting.',
    highlights: [
      'Mapped the complete transformation process, Product-Process Matrix fit, and facility layout at Amritsarian Di Hatti (Miller Ganj, Ludhiana).',
      'Quantified capacity utilization (35.0%), operator efficiency (87.5%), and stitching bottlenecks—identifying a zero-capex path from 350 to 700–800 covers/day.',
      'Applied 7-Wastes & 5S audits, SMA/WMA demand forecasting, factor-rating location analysis (7.35 score), and low-cost Excel/Google Sheets tracking.',
    ],
    tags: ['Bottleneck Analysis', 'Capacity Planning', 'Lean & 5S', 'Demand Forecasting'],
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
    subtitle: 'Market Analytics & Segmentation Project',
    category: 'Consumer & Market Analytics',
    shortDescription:
      'Analysed rural and urban household consumption expenditure using MoSPI HCES data and translated findings into retail market segmentation strategies.',
    highlights: [
      'Analysed rural and urban consumption expenditure patterns using official MoSPI HCES datasets.',
      'Identified structural spending disparities across categories and geographic segments.',
      'Connected empirical statistical findings directly with retail targeting and market segmentation strategies.',
    ],
    tags: ['Market Segmentation', 'Consumer Insights', 'MoSPI HCES', 'Demand Analytics'],
    accent: 'blue',
  },
  {
    id: 'financial-ratio-analysis',
    title: 'Financial Ratio Analysis',
    subtitle: 'Corporate Financial Performance Project',
    category: 'Financial & Business Evaluation',
    shortDescription:
      'Comparative financial ratio evaluation of pharmaceutical companies across liquidity, profitability, and long-term solvency metrics.',
    highlights: [
      'Conducted comparative financial ratio benchmarking across pharmaceutical companies.',
      'Evaluated operational efficiency, working-capital liquidity, profitability margins, and solvency ratios.',
      'Strengthened financial decision-making skills supporting marketing budgets and operations investments.',
    ],
    tags: ['Profitability', 'Liquidity & Solvency', 'Benchmarking', 'Unit Economics'],
    accent: 'violet',
  },
];

export const INTERESTS = [
  {
    name: 'Operations & Supply Chain Management',
    summary:
      'Designing resilient workflows, eliminating bottlenecks, balancing capacity utilization, and applying lean 5S principles to improve shop-floor throughput.',
    connection: 'Applied at Amritsarian Di Hatti (OPRM639)',
  },
  {
    name: 'Marketing & Brand Strategy',
    summary:
      'Building memorable brand identities, executing STP analysis, and crafting value propositions that convert target audiences into loyal customers.',
    connection: 'Applied in Scents with Benefits (MKTM503)',
  },
  {
    name: 'Process Optimization & Lean Systems',
    summary:
      'Identifying the seven wastes, streamlining facility layouts, and implementing lightweight Excel/Google Sheets KPI tracking for operational visibility.',
    connection: '35% → 80% utilization roadmap',
  },
  {
    name: 'Consumer Insights & Market Segmentation',
    summary:
      'Using MoSPI HCES datasets, demand forecasting, and customer discovery to uncover demand trends and guide retail targeting.',
    connection: 'Applied in MoSPI HCES & STP studies',
  },
  {
    name: 'Product Development & Go-To-Market',
    summary:
      'Taking differentiated products from concept and packaging to masstige pricing, digital outreach, and profitable revenue generation.',
    connection: '₹21,073 revenue • 78 transactions',
  },
  {
    name: 'Business Development & Entrepreneurship',
    summary:
      'Bridging operational feasibility with commercial growth levers to build, manage, and scale sustainable ventures.',
    connection: 'Core MBA & venture ambition',
  },
  {
    name: 'Financial & Unit Economics',
    summary:
      'Evaluating COGS, gross/net margins, liquidity, and solvency benchmarks so marketing and operations decisions drive profitable growth.',
    connection: '43.48% gross margin & Ratio Analysis',
  },
];

export const CONTACT_INFO = {
  heading: "Have an Operations, Marketing, or business opportunity in mind? Let's connect.",
  email: 'connectankit0001@gmail.com',
  linkedinDisplay: 'linkedin.com/in/ankit-sokhal',
  linkedinUrl: 'https://www.linkedin.com/in/ankit-sokhal',
  location: 'Lovely Professional University, Phagwara, Punjab, India',
};
